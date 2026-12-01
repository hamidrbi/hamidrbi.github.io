import {businesses,categories,money,seed} from './catalog.4.4.1-mobile.js';

const escape = text => String(text).replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);

export const categoryImages = ['cat-0','cat-1','cat-2','hot-grid-01','cat-4','cat-5','cat-6','cat-7','cat-8','cat-9','prep-grid-10','prep-grid-12','prep-grid-13','coffee-grid-16','extra-grid-07'];

export const powerTypes = {
 single:'برق تک‌فاز', three:'برق سه‌فاز', gas:'گاز شهری', fuel:'ذغال',
 manual:'بدون اتصال انرژی', water:'اتصال آب', duct:'اتصال به کانال مکش'
};

const tiers = {essential:'اقتصادی', professional:'حرفه‌ای', ultra:'ممتاز'};
const plans = {
 cafe:{
  essential:['CREMA 01','GRIND','BACKBAR','WATER'],
  professional:['CREMA 02','GRIND','BACKBAR','CUBE','BLEND','WATER'],
  ultra:['CREMA 03','GRIND-BULK','BACKBAR','CUBE','PASTRY','GLASSWASH','WATER']
 },
 restaurant:{
  essential:['FORGE 60','FLOW 04','LINE 120','SINK-2','POLAR 600'],
  professional:['FORGE 90','VULCAN 06','LINE 150','POLAR 1200','WAVE 40','AERO 180'],
  ultra:['VULCAN 10','RICE','RANGE','BLAST','WAVE 60','HOOD-ISLE','ISLAND']
 },
 fast:{
  essential:['GRIDDLE','FLAME 08','LINE 120','POLAR 600','SEAL'],
  professional:['PIZZA-DECK','PIZZA-TOP','FLAME 28','PANINI','SINK-2','SEAL'],
  ultra:['PIZZA-BELT','PRESSFRY','BURGER','DOUGH','PIZZA-TOP','TOAST','VAC','AERO 240']
 }
};

export function packageOptions(products=seed, kind) {
 const byModel = new Map(products.map(product=>[product.model,product]));
 return Object.entries(plans[kind]??{}).map(([key,models])=>{
  const items=models.map(model=>byModel.get(model)).filter(Boolean);
  return {key, label:tiers[key], items, total:items.reduce((sum,item)=>sum+item.price,0)};
 });
}

export function budgetSelection(products,kind,budget) {
 if(!Number.isFinite(budget)||budget<=0||!businesses[kind])return null;
 const packages=packageOptions(products,kind);
 const option=packages.filter(p=>p.total<=budget).at(-1);
 if(option)return {...option, full:true};
 const candidates=products.filter(p=>p.kinds.includes(kind)&&p.price<=budget);
 // Start with one core appliance, then use the remaining budget for distinct stations.
 const priority={cafe:[5,1,8,6],restaurant:[4,1,8,6],fast:[3,1,8,14],bakery:[10,2,1,8],catering:[11,0,9,6],dessert:[13,1,5,8]}[kind];
 let remaining=budget;
 const items=[];
 for(const cat of priority){
  const next=candidates.filter(p=>p.cat===cat&&p.price<=remaining)
   .sort((a,b)=>Number(b.stock)-Number(a.stock)||a.price-b.price)[0];
  if(next){items.push(next);remaining-=next.price;}
 }
 return {label:'انتخاب اولیه',items,total:budget-remaining,full:false};
}

export function megaMenu() {
 return `<details class="mega" id="tivan-mega"><summary>تجهیزات <span aria-hidden="true">⌄</span></summary>
  <div class="mega-panel"><div class="wrap mega-content">
   <div class="mega-main"><a class="mega-all" href="/shop">همهٔ تجهیزات <span aria-hidden="true">↖</span></a>
    <div class="mega-images">${[5,4,3,10].map(cat=>`<a href="/shop?cat=${cat}"><img src="/assets/${categoryImages[cat]}.webp" alt="" width="300" height="200" loading="lazy"><span>${categories[cat][0]}</span></a>`).join('')}</div>
   </div>
   <div class="mega-links">${categories.map(([name],cat)=>`<a href="/shop?cat=${cat}">${name}</a>`).join('')}</div>
  </div></div>
 </details>`;
}

export function setupMega() {
 const header=document.querySelector('#header');
 header.addEventListener('keydown',event=>{
  const menu=header.querySelector('.mega');
  if(event.key==='Escape'&&menu?.open){
   event.preventDefault();
   menu.open=false;
   menu.querySelector('summary').focus();
  }
 });
 document.addEventListener('pointerdown',event=>{
  const menu=header.querySelector('.mega');
  if(menu?.open&&!menu.contains(event.target))menu.open=false;
 });
}

export function packageCard(pack) {
 const ids=pack.items.map(p=>p.id).join(',');
 return `<article class="ultra-tier" data-tier-panel="${pack.key}" data-active="${pack.key==='professional'}"><h3>${pack.label}</h3><p class="ultra-tier-total">${money(pack.total)} <small>جمع نمونه</small></p><ul>${pack.items.map(p=>`<li><a href="/product/${p.id}">${escape(p.name)}</a></li>`).join('')}</ul><button class="btn outline" type="button" data-act="group-open" data-value="${ids}">استعلام پکیج <span aria-hidden="true">↖</span></button></article>`;
}

export function budgetForm() {
 return `<form id="ultra-budget-form" class="ultra-budget-form">
  <label>نوع کسب‌وکار<select name="kind">${Object.entries(businesses).map(([key,name])=>`<option value="${key}">${name}</option>`).join('')}</select></label>
  <label>سقف بودجه به میلیون تومان<input type="text" inputmode="numeric" name="budget" required maxlength="8" placeholder="مثلاً ۵۰۰"></label>
  <button class="btn primary" type="submit">پیشنهاد تجهیزات</button>
 </form><div id="ultra-budget-result" aria-live="polite"><p>برای دیدن برآورد اولیه، سقف بودجه را وارد کنید.</p></div>`;
}

export function budgetResult(result,budget,kind) {
 if(!result)return '<p>بودجه را با عددی بزرگ‌تر از صفر وارد کنید.</p>';
 if(!result.items.length)return `<p>برای این بودجه انتخابی پیدا نشد. <a href="/shop?kind=${kind}&max=${budget/1e6}">کاتالوگ همین گروه</a> را بررسی کنید.</p>`;
 return `<div class="ultra-budget-match"><strong>${result.label} · ${money(result.total)}</strong><p>ماندهٔ بودجه: ${money(budget-result.total)}. ${result.full?'پکیج پیشنهادی':'فهرست اولیهٔ تجهیزات'} بر اساس قیمت‌های نمونه.</p><ul>${result.items.map(p=>`<li><a href="/product/${p.id}">${escape(p.name)}</a></li>`).join('')}</ul><button type="button" class="btn outline" data-act="group-open" data-value="${result.items.map(p=>p.id).join(',')}">استعلام تجهیزات پیشنهادی</button></div>`;
}
