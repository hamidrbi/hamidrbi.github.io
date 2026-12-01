const posters = {
 'hero.webp': [
  {x:211, y:632, rx:28, h:29},
  {x:337, y:655, rx:36, h:34},
  {x:487, y:582, rx:27, h:27}
 ],
 'hero-mobile.webp': [
  {x:84, y:656, rx:25, h:30},
  {x:241, y:581, rx:24, h:28}
 ]
};

const vertex = `
attribute vec2 aPosition;
varying vec2 vUV;
void main() {
 vUV = aPosition * .5 + .5;
 gl_Position = vec4(aPosition, 0., 1.);
}`;

const fragment = `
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
}`;

function compile(gl, kind, source) {
 const shader = gl.createShader(kind);
 gl.shaderSource(shader, source);
 gl.compileShader(shader);
 if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error('Fire shader unavailable');
 return shader;
}

function renderer(canvas) {
 const gl = canvas.getContext('webgl', {
  alpha:true, antialias:false, depth:false, stencil:false,
  premultipliedAlpha:false, powerPreference:'low-power'
 });
 if (!gl) return null;
 const program = gl.createProgram();
 const shaders = [compile(gl,gl.VERTEX_SHADER,vertex), compile(gl,gl.FRAGMENT_SHADER,fragment)];
 for (const shader of shaders) gl.attachShader(program,shader);
 gl.linkProgram(program);
 for (const shader of shaders) gl.deleteShader(shader);
 if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
 gl.useProgram(program);
 const position = gl.getAttribLocation(program,'aPosition');
 const vertices = gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1, 1,-1, -1,1, 1,1]),gl.STATIC_DRAW);
 gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 gl.enableVertexAttribArray(position);
 const texture = gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,texture);
 for (const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
 for (const filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,filter,gl.LINEAR);
 const uniforms = Object.fromEntries(['uImage','uPatch','uBurner','uTime','uSeed','uQuality'].map(name=>[name,gl.getUniformLocation(program,name)]));
 return {gl,uniforms};
}

function patchFor(burner) {
 const {x,y,rx,h} = burner;
 const left = Math.round(x-rx*1.58);
 const top = Math.round(y-h*1.64);
 return {left,top,width:Math.round(rx*3.16),height:Math.round(h*2.44),burner};
}

function offset(keyword, free) {
 if (keyword.endsWith('%')) return parseFloat(keyword) * free / 100;
 if (keyword.endsWith('px')) return parseFloat(keyword);
 if (keyword === 'left' || keyword === 'top') return 0;
 if (keyword === 'right' || keyword === 'bottom') return free;
 return free * .5;
}

export function setupLiveFire() {
 const layer = document.querySelector('[data-live-fire-layer]');
 const photo = layer?.parentElement;
 const image = photo?.querySelector('img');
 if (!image || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 const mobile = matchMedia('(max-width:760px)');
 const canvas = document.createElement('canvas');
 const lowPower = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4;
 const isLight = () => mobile.matches || lowPower;
 let render, source, patches, bounds, visible = false, lost = false;
 let frame = 0, last = -Infinity;

 function align() {
  const scale = Math.max(image.clientWidth/image.naturalWidth,image.clientHeight/image.naturalHeight);
  const [x,y='50%'] = getComputedStyle(image).objectPosition.split(' ');
  const left = offset(x,image.clientWidth-image.naturalWidth*scale);
  const top = offset(y,image.clientHeight-image.naturalHeight*scale);
  const rate = Math.min(isLight() ? .9 : 1.25,scale * Math.min(devicePixelRatio,1.35));
  const width = Math.max(1,Math.round(bounds.width*rate));
  const height = Math.max(1,Math.round(bounds.height*rate));
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  Object.assign(canvas.style,{
   left:left+bounds.left*scale+'px', top:top+bounds.top*scale+'px',
   width:bounds.width*scale+'px', height:bounds.height*scale+'px'
  });
 }

 function draw(now) {
  const {gl,uniforms} = render;
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform1f(uniforms.uTime,(now % 1200000)/1000);
  gl.uniform1f(uniforms.uQuality,isLight()?0:1);
  const sx = canvas.width/bounds.width, sy = canvas.height/bounds.height;
  patches.forEach(({left,top,width,height,burner},index)=>{
   gl.viewport(Math.round((left-bounds.left)*sx),Math.round((bounds.bottom-top-height)*sy),
               Math.round(width*sx),Math.round(height*sy));
   gl.uniform4f(uniforms.uPatch,left,top,width,height);
   gl.uniform4f(uniforms.uBurner,burner.x,burner.y,burner.rx,burner.h);
   gl.uniform1f(uniforms.uSeed,7.3+index*11.37);
   gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  });
 }

 function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  canvas.hidden = true;
 }

 function tick(now) {
  frame = 0;
  if (!visible || motion.matches || document.hidden || lost) { stop(); return; }
  if (now-last >= (lowPower ? 40 : mobile.matches ? 33 : 28)) {
   draw(now);
   last = now;
   canvas.hidden = false;
  }
  frame = requestAnimationFrame(tick);
 }

 function sync() {
  if (!visible || motion.matches || document.hidden || lost || !image.naturalWidth) {
   stop();
   return;
  }
  const url = image.currentSrc;
  const burners = posters[url.split('/').pop()?.split('?')[0]];
  if (!burners) { stop(); return; }
  try {
   if (!render) {
    render = renderer(canvas);
    if (!render) { lost = true; return; }
    layer.append(canvas);
   }
   if (url !== source) {
    const {gl,uniforms} = render;
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.uniform2f(uniforms.uImage,image.naturalWidth,image.naturalHeight);
    patches = burners.map(patchFor);
    const left = Math.min(...patches.map(p=>p.left));
    const top = Math.min(...patches.map(p=>p.top));
    const right = Math.max(...patches.map(p=>p.left+p.width));
    const bottom = Math.max(...patches.map(p=>p.top+p.height));
    bounds = {left,top,bottom,width:right-left,height:bottom-top};
    source = url;
   }
   align();
   draw(performance.now());
   canvas.hidden = false;
   if (!frame) frame = requestAnimationFrame(tick);
  } catch {
   lost = true;
   stop();
  }
 }

 canvas.addEventListener('webglcontextlost',()=>{lost=true;stop();});
 const visibility = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
 visibility.observe(photo);
 const resize = new ResizeObserver(sync);
 resize.observe(photo);
 for (const preference of [motion,mobile]) preference.addEventListener('change',sync);
 image.addEventListener('load',sync);
 document.addEventListener('visibilitychange',sync);
}
