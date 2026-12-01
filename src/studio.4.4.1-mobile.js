import {fa,money,recommend,categories} from './catalog.4.4.1-mobile.js';
import {esc,get,save,notify,requestProject,products} from './app.4.4.1-mobile.js';

const types = [['restaurant','رستوران'],['cafe','کافی‌شاپ'],['fast','فست‌فود'],['catering','کترینگ']];
const base = {kind:'restaurant',area:48,budget:650,meals:180};
const movement={left:[-2,0],right:[2,0],up:[0,-2],down:[0,2]};
const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
const option = (id,title,on) => `<option value="${esc(id)}" ${on?'selected':''}>${esc(title)}</option>`;
export function studio(list){
 const state=get('studio',null);
 const params=state?.params||base;
 return `<section class="pagehead studio-head"><div class="wrap"><div class="eyebrow" dir="ltr">KITCHEN STUDIO</div><h1>آشپزخانه را روی پلان بچینید.</h1><p>پلان و هزینه‌ها برآورد اولیه‌اند و برای اجرای مهندسی به بازبینی نیاز دارند.</p></div></section>
 <section class="wrap section studio-section" id="studio"><form class="filters studio-form" id="studio-params"><label>نوع کسب‌وکار<select name="kind">${types.map(([id,t])=>option(id,t,id===params.kind)).join('')}</select></label><label>زیربنا (متر مربع)<input type="number" name="area" min="10" max="1500" value="${params.area}" required></label><label>بودجه (میلیون تومان)<input type="number" name="budget" min="1" max="100000" value="${params.budget}" required></label><label>وعده در روز<input type="number" name="meals" min="1" max="50000" value="${params.meals}" required></label><button class="btn primary">پیشنهاد تجهیزات</button></form>
 <div class="studio-grid"><div class="plan-panel"><div class="plan-title"><div><div class="eyebrow" dir="ltr">FLOOR PLAN</div><h2>پلان اولیه</h2></div><span id="room-size"></span></div><div id="plan" class="plan" dir="ltr" aria-label="پلان چیدمان تجهیزات"></div><div class="plan-touch-tools">
 <label>جابجایی تجهیزات<select id="plan-equipment" aria-label="انتخاب تجهیز روی پلان"></select></label>
 <div class="plan-direction" role="group" aria-label="جهت حرکت تجهیز"><button type="button" class="btn glass" data-plan-move="left" aria-label="حرکت به چپ">←</button><button type="button" class="btn glass" data-plan-move="up" aria-label="حرکت به بالا">↑</button><button type="button" class="btn glass" data-plan-move="down" aria-label="حرکت به پایین">↓</button><button type="button" class="btn glass" data-plan-move="right" aria-label="حرکت به راست">→</button></div></div><p id="plan-tip">تجهیزات را بکشید یا بعد از انتخاب از کلیدهای جهت‌دار استفاده کنید. اندازهٔ بعضی بلوک‌ها برای خوانایی بزرگ‌تر نمایش داده می‌شود.</p></div>
 <aside class="summary studio-side"><h2>تجهیزات پروژه</h2><form id="add-studio"><label>افزودن تجهیزات<select aria-label="انتخاب تجهیزات" name="item" required><option value="">انتخاب مدل</option>${list.map(p=>option(p.id,p.name,false)).join('')}</select></label><button class="btn outline" type="submit">افزودن</button></form><div id="selection"></div><div class="studio-total"><span>برآورد تجهیزات</span><strong id="project-total"></strong><small id="budget-message"></small></div><button class="btn primary" id="studio-quote" type="button">درخواست پیش‌فاکتور پروژه</button></aside></div></section>`;
}
export function setupStudio(){
 const area = document.querySelector('#studio');
 const form = area.querySelector('#studio-params');
 const plan = area.querySelector('#plan');
 const selection = area.querySelector('#selection');
 const planEquipment = area.querySelector('#plan-equipment');
 const planButtons = [...area.querySelectorAll('[data-plan-move]')];
 function selectForMovement(id){
  planEquipment.value=id;
  plan.querySelectorAll('[data-item]').forEach(node=>node.classList.toggle('equipment-selected',node.dataset.item===id));
 }
 const list = products();
 const find = id => list.find(p=>p.id===id);
 const create = params => ({params,ids:recommend(list,params.kind,params.area,params.budget*1e6,params.meals),positions:{}});
 let state=get('studio',null)||create(base);
 state.ids=state.ids.filter(id=>find(id));
 const persist = () => save('studio',state);
 const size = () => [Math.sqrt(state.params.area*1.45),Math.sqrt(state.params.area/1.45)];
 const box = p => {
  const [length,depth]=size();
  return [clamp(p.w/length,13,68),clamp(p.d/depth,13,68)];
 };
 const position = (p,i) => state.positions[p.id] || [5+i%3*31,7+Math.floor(i/3)%3*30];
 function place(node,x,y){
  const p=find(node.dataset.item);
  const [w,h]=box(p);
  const pair=[clamp(x,0,100-w),clamp(y,0,100-h)];
  state.positions[p.id]=pair;
  node.style.left=pair[0]+'%';
  node.style.top=pair[1]+'%';
 }
 function render(){
  const [length,depth]=size();
  area.querySelector('#room-size').textContent=`${fa(length.toFixed(1))} × ${fa(depth.toFixed(1))} متر`;
  plan.innerHTML=state.ids.map((id,i)=>{
   const p=find(id),[w,h]=box(p),[x,y]=position(p,i);
   return `<button type="button" class="equipment tone-${p.cat%4}" data-item="${p.id}" style="width:${w}%;height:${h}%;left:${clamp(x,0,100-w)}%;top:${clamp(y,0,100-h)}%" aria-describedby="plan-tip" aria-label="${esc(p.name)}">${esc(p.model)}</button>`;
  }).join('');
  if(!state.ids.length)plan.innerHTML='<p dir="rtl">برای نمایش در پلان، تجهیزات اضافه کنید.</p>';
  const selected=state.ids.includes(planEquipment.value)?planEquipment.value:state.ids[0]||'';
  planEquipment.innerHTML=state.ids.map(id=>option(id,find(id).name,id===selected)).join('')||'<option value="">تجهیزی در پلان نیست</option>';
  planEquipment.disabled=!selected;
  planButtons.forEach(button=>button.disabled=!selected);
  selectForMovement(selected);
  selection.innerHTML=state.ids.map(id=>{
   const p=find(id);
   return `<div class="selection-row"><div><b>${esc(p.name)}</b><small>${categories[p.cat][1]} · ${money(p.price)}</small></div><button class="iconbtn" type="button" data-remove="${id}" aria-label="حذف ${esc(p.name)}">×</button></div>`;
  }).join('')||'<p>فهرست تجهیزات خالی است.</p>';
  const sum=state.ids.reduce((s,id)=>s+find(id).price,0);
  area.querySelector('#project-total').textContent=money(sum);
  const budget=state.params.budget*1e6;
  area.querySelector('#budget-message').textContent=sum>budget?'مازاد بر بودجه '+money(sum-budget):'ماندهٔ بودجه '+money(budget-sum);
  area.querySelector('#studio-quote').disabled=!state.ids.length;
 }
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const values=new FormData(form);
  state=create({kind:values.get('kind'),area:Number(values.get('area')),budget:Number(values.get('budget')),meals:Number(values.get('meals'))});
  persist();render();notify('پیشنهاد تجهیزات و پلان به‌روز شد.');
 });
 area.querySelector('#add-studio').addEventListener('submit',e=>{
  e.preventDefault();
  const id=new FormData(e.target).get('item');
  if(state.ids.includes(id)){notify('این مدل در پلان وجود دارد.');return;}
  if(state.ids.length>=9){notify('در این پلان می‌توان تا ۹ مدل قرار داد.');return;}
  if(find(id)){state.ids.push(id);persist();render();e.target.reset();}
 });
 selection.addEventListener('click',e=>{
  const id=e.target.closest('[data-remove]')?.dataset.remove;
  if(!id)return;
  state.ids=state.ids.filter(x=>x!==id);
  delete state.positions[id];
  persist();render();area.querySelector('#add-studio select').focus();
 });
 area.querySelector('#studio-quote').addEventListener('click',()=>requestProject(state));
 planEquipment.addEventListener('change',()=>selectForMovement(planEquipment.value));
 area.querySelector('.plan-direction').addEventListener('click',e=>{
  const control=e.target.closest('[data-plan-move]');
  const node=plan.querySelector('.equipment-selected');
  if(!control||!node)return;
  const [dx,dy]=movement[control.dataset.planMove];
  place(node,parseFloat(node.style.left)+dx,parseFloat(node.style.top)+dy);
  persist();
 });
 plan.addEventListener('keydown',e=>{
  const node=e.target.closest('[data-item]');
  const delta=e.key.startsWith('Arrow')?movement[e.key.slice(5).toLowerCase()]:null;
  if(!node||!delta)return;
  e.preventDefault();
  selectForMovement(node.dataset.item);
  place(node,parseFloat(node.style.left)+delta[0],parseFloat(node.style.top)+delta[1]);
  persist();
 });
 let drag;
 plan.addEventListener('pointerdown',e=>{
  const node=e.target.closest('[data-item]');
  if(!node||!e.isPrimary||e.button!==0)return;
  selectForMovement(node.dataset.item);
  const rect=plan.getBoundingClientRect();
  drag={node,id:e.pointerId,rect,x:e.clientX,y:e.clientY,left:parseFloat(node.style.left),top:parseFloat(node.style.top)};
  node.setPointerCapture(e.pointerId);
 });
 plan.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {node,rect,x,y,left,top}=drag;
  place(node,left+(e.clientX-x)/rect.width*100,top+(e.clientY-y)/rect.height*100);
 });
 function stop(e){if(drag?.id===e.pointerId){drag=null;persist();}}
 plan.addEventListener('pointerup',stop);
 plan.addEventListener('pointercancel',stop);
 render();
}
