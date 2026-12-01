var B={"hero.webp":[{x:211,y:632,rx:28,h:29},{x:337,y:655,rx:36,h:34},{x:487,y:582,rx:27,h:27}],"hero-mobile.webp":[{x:84,y:656,rx:25,h:30},{x:241,y:581,rx:24,h:28}]},C=`
attribute vec2 aPosition;
varying vec2 vUV;
void main() {
 vUV = aPosition * .5 + .5;
 gl_Position = vec4(aPosition, 0., 1.);
}`,D=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUV;
uniform sampler2D uPoster;
uniform vec2 uImage;
uniform vec4 uPatch;
uniform vec4 uBurner;
uniform float uTime;
uniform float uSeed;
uniform float uQuality;

float hash(vec2 p) {
 vec3 q = fract(vec3(p.xyx) * .1031);
 q += dot(q, q.yzx + 33.33);
 return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
 vec2 cell = floor(p);
 vec2 f = fract(p);
 f = f * f * (3. - 2. * f);
 return mix(mix(hash(cell), hash(cell + vec2(1.,0.)), f.x),
            mix(hash(cell + vec2(0.,1.)), hash(cell + 1.), f.x), f.y);
}
float oval(vec2 p, vec2 radius) {
 return dot(p / radius, p / radius);
}
vec3 poster(vec2 p) {
 return texture2D(uPoster, (p + .5) / uImage).rgb;
}

void main() {
 vec2 px = uPatch.xy + vec2(vUV.x, 1. - vUV.y) * uPatch.zw;
 vec2 p = (px - uBurner.xy) / uBurner.zw * vec2(1., -1.);
 float t = uTime;
 float seed = uSeed;
 float pulse = noise(vec2(t * 3.2, seed));
 float plume = exp(-oval(p - vec2(.02,.84), vec2(.59,.53)));
 vec2 shimmer = vec2(noise(vec2(p.y*18.-t*8., p.x*5.+seed))-.5,
                     noise(vec2(p.x*11.+seed, p.y*15.-t*7.))-.5);
 vec3 original = poster(px + shimmer * plume * (0.95 + .75 * uQuality));

 // Remove the photographed glow while preserving the photographed metal texture.
 float warm = smoothstep(.015,.23, original.r - original.b);
 float bright = smoothstep(.22,.64, max(original.r,original.g));
 float baked = 1. - smoothstep(.48,1.22,oval(p-vec2(0.,.39),vec2(1.04,.74)));
 float ring = 1. - smoothstep(.45,1.15,oval(p+vec2(0.,.27),vec2(1.14,.37)));
 float mask = max(baked, ring);
 float luma = dot(original,vec3(.30,.58,.12));
 vec3 clean = vec3(.79,.87,1.) * luma * mix(.83,.22,bright * warm);
 vec3 scene = mix(original, clean, mask * max(warm,.35*bright) * .98);

 // Integrate several depth slices of the burner along a shallow perspective ray.
 // Each slice presents a different root, updraft and phase.
 vec3 emission = vec3(0.);
 float transmittance = 1.;
 for (int i=0; i<7; ++i) {
  float k = float(i);
  if (uQuality < .5 && i == 6) break;
  float angle = k * 2.399963;
  float depth = sin(angle);
  float xRoot = cos(angle) * .61;
  float y = p.y - depth * .13 + .065;
  float flow = t * (2.6+.34*sin(angle));
  float turbulence = noise(vec2(y*4.8-flow, seed+k*2.7));
  float detail = noise(vec2(y*12.2-flow*1.65, p.x*7.+seed+k));
  float length = (.48 + noise(vec2(flow*.68,seed+k*3.1))*.57) * (1.-.21*abs(xRoot));
  float height = clamp(y/length,0.,1.);
  float bend = (turbulence-.43) * height * .38 + .07 * height;
  float width = mix(.195,.015,height);
  float channel = (p.x-xRoot-bend) / max(width,.018);
  float body = exp(-channel*channel*1.5) * smoothstep(-.105,.04,y) *
               (1.-smoothstep(.59,1.,height)) * (.68+.32*detail);
  float blue = (1.-smoothstep(.075,.24,y)) * smoothstep(-.06,.02,y);
  vec3 warmCore = mix(vec3(1.,.29,.032),vec3(1.,.83,.39),
                      (1.-smoothstep(0.,1.1,abs(channel)))*(.52+.3*detail));
  vec3 color = mix(warmCore,vec3(.11,.38,1.),blue*.93);
  float alpha = body * (.57+.14*pulse);
  emission += color * alpha * transmittance;
  transmittance *= 1.-alpha*.83;
 }

 // The spill is strongest along the lip and stretched along the steel grain.
 float steel = exp(-oval(p+vec2(-.08,.51),vec2(1.22,.18)));
 float grate = exp(-oval(p+vec2(0.,.18),vec2(1.07,.26)));
 float halo = exp(-oval(p-vec2(.02,.15),vec2(.99,.48)));
 scene += vec3(.19,.084,.025) * (steel*.58+grate*.56+halo*.25) *
          (.48+.52*pulse) * (.23+.77*smoothstep(.03,.61,luma));
 scene = scene * transmittance + emission;
 float edge = smoothstep(0.,.13,vUV.x) * smoothstep(0.,.13,1.-vUV.x) *
              smoothstep(0.,.15,vUV.y) * smoothstep(0.,.15,1.-vUV.y);
 gl_FragColor = vec4(scene,edge);
}`;function U(o,e,t){let l=o.createShader(e);return o.shaderSource(l,t),o.compileShader(l),l}async function O(o){let e=o.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:"low-power"});if(!e)return null;let t=e.createProgram(),l=[U(e,e.VERTEX_SHADER,C),U(e,e.FRAGMENT_SHADER,D)];for(let n of l)e.attachShader(t,n);e.linkProgram(t);let u=e.getExtension("KHR_parallel_shader_compile");if(u)for(;!e.getProgramParameter(t,u.COMPLETION_STATUS_KHR)&&!e.isContextLost();)await new Promise(n=>requestAnimationFrame(n));for(let n of l)e.deleteShader(n);if(!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);let i=e.getAttribLocation(t,"aPosition"),g=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0),e.enableVertexAttribArray(i);let R=e.createTexture();e.bindTexture(e.TEXTURE_2D,R);for(let n of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,n,e.CLAMP_TO_EDGE);for(let n of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,n,e.LINEAR);let p=Object.fromEntries(["uImage","uPatch","uBurner","uTime","uSeed","uQuality"].map(n=>[n,e.getUniformLocation(t,n)]));return{gl:e,uniforms:p}}function H(o){let{x:e,y:t,rx:l,h:u}=o,i=Math.round(e-l*1.58),g=Math.round(t-u*1.64);return{left:i,top:g,width:Math.round(l*3.16),height:Math.round(u*2.44),burner:o}}function F(o,e){return o.endsWith("%")?parseFloat(o)*e/100:o.endsWith("px")?parseFloat(o):o==="left"||o==="top"?0:o==="right"||o==="bottom"?e:e*.5}function G(){let o=document.querySelector("[data-live-fire-layer]"),e=o?.parentElement,t=e?.querySelector("img");if(!t||!("IntersectionObserver"in window)||!("ResizeObserver"in window))return;let l=matchMedia("(prefers-reduced-motion: reduce)"),u=matchMedia("(max-width:760px)"),i=document.createElement("canvas"),g=navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4,R=()=>u.matches||g,p,n,x,h,_=!1,y=!1,P=!1,b=0,M=-1/0;function L(){let a=Math.max(t.clientWidth/t.naturalWidth,t.clientHeight/t.naturalHeight),[s,r="50%"]=getComputedStyle(t).objectPosition.split(" "),T=F(s,t.clientWidth-t.naturalWidth*a),d=F(r,t.clientHeight-t.naturalHeight*a),f=Math.min(R()?.9:1.25,a*Math.min(devicePixelRatio,1.35)),v=Math.max(1,Math.round(h.width*f)),m=Math.max(1,Math.round(h.height*f));i.width!==v&&(i.width=v),i.height!==m&&(i.height=m),Object.assign(i.style,{left:T+h.left*a+"px",top:d+h.top*a+"px",width:h.width*a+"px",height:h.height*a+"px"})}function I(a){let{gl:s,uniforms:r}=p;s.clear(s.COLOR_BUFFER_BIT),s.uniform1f(r.uTime,a%12e5/1e3),s.uniform1f(r.uQuality,R()?0:1);let T=i.width/h.width,d=i.height/h.height;x.forEach(({left:f,top:v,width:m,height:c,burner:A},q)=>{s.viewport(Math.round((f-h.left)*T),Math.round((h.bottom-v-c)*d),Math.round(m*T),Math.round(c*d)),s.uniform4f(r.uPatch,f,v,m,c),s.uniform4f(r.uBurner,A.x,A.y,A.rx,A.h),s.uniform1f(r.uSeed,7.3+q*11.37),s.drawArrays(s.TRIANGLE_STRIP,0,4)})}function w(){cancelAnimationFrame(b),b=0,i.hidden=!0}function S(a){if(b=0,!_||l.matches||document.hidden||y){w();return}a-M>=(g?40:u.matches?33:28)&&(I(a),M=a,i.hidden=!1),b=requestAnimationFrame(S)}function E(){if(!_||l.matches||document.hidden||y||!t.naturalWidth){w();return}let a=t.currentSrc,s=B[a.split("/").pop()?.split("?")[0]];if(!s){w();return}try{if(!p){if(!P){P=!0;let r=async()=>{try{if(await t.decode().catch(()=>{}),p=await O(i),!p){y=!0;return}o.append(i),E()}catch{y=!0,w()}};requestAnimationFrame(()=>requestAnimationFrame(()=>{"requestIdleCallback"in window?requestIdleCallback(r,{timeout:250}):r()}))}return}if(a!==n){let{gl:r,uniforms:T}=p;r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.uniform2f(T.uImage,t.naturalWidth,t.naturalHeight),x=s.map(H);let d=Math.min(...x.map(c=>c.left)),f=Math.min(...x.map(c=>c.top)),v=Math.max(...x.map(c=>c.left+c.width)),m=Math.max(...x.map(c=>c.top+c.height));h={left:d,top:f,bottom:m,width:v-d,height:m-f},n=a}L(),I(performance.now()),i.hidden=!1,b||(b=requestAnimationFrame(S))}catch{y=!0,w()}}i.addEventListener("webglcontextlost",()=>{y=!0,w()}),new IntersectionObserver(([a])=>{_=a.isIntersecting,E()}).observe(e),new ResizeObserver(E).observe(e);for(let a of[l,u])a.addEventListener("change",E);t.addEventListener("load",E),document.addEventListener("visibilitychange",E)}export{G as setupLiveFire};
