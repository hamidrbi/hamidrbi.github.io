import {businesses,categories,fa} from './catalog.4.4.1-mobile.js';
import {budgetForm,categoryImages,packageCard,packageOptions} from './commerce.4.4.1-mobile.js';

const escape = text => String(text).replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[char]);
const arrow = '<span aria-hidden="true">↖</span>';
const label = text => `<p class="v2-label">${text}</p>`;
const heading = (id,text) => `<h2 class="v2-title" id="${id}">${text}</h2>`;
const image = (name,alt='',size=[720,480]) => `<img src="/assets/${name}.webp" alt="${escape(alt)}" width="${size[0]}" height="${size[1]}" loading="lazy" decoding="async">`;
const href = (url,text,style='outline') => `<a class="btn ${style}" href="${url}">${text}${arrow}</a>`;
const markets = {
 cafe:{image:'ultra-cafe', mark:'COFFEE BAR', title:'ریتم کار در بار قهوه', copy:'از آسیاب تا سرو سرد، هر دستگاه باید با حجم سفارش و فضای پشت کانتر هماهنگ باشد. تجهیزات بار گرم، بار سرد و شست‌وشوی لیوان را یک‌جا بررسی کنید.', models:['CREMA 02','GRIND','CUBE','PASTRY']},
 restaurant:{image:'project', mark:'RESTAURANT LINE', title:'آشپزخانه در ساعت اوج', copy:'اجاق و فر فقط بخشی از خط‌اند. برای کار در ساعت اوج، آماده‌سازی، پاس غذا، گردش ظروف و دسترسی برای نظافت را هم در نظر بگیرید.', models:['VULCAN 06','KEBAB','RICE','MINCE']},
 fast:{image:'ultra-fast', mark:'QUICK SERVICE', title:'زمان‌بندی از سفارش تا تحویل', copy:'ظرفیت فر و سرخ‌کن را با سرعت آماده‌سازی و بسته‌بندی هماهنگ کنید. جای هر دستگاه را با مسیر حرکت بین ایستگاه‌ها بسنجید.', models:['PIZZA-BELT','BURGER','PRESSFRY','SEAL']}
};

const departments = [
 {id:'bakery',cat:10,img:'ultra-bake',alt:'خط مفهومی تولید نان با فر طبقه‌ای و تجهیزات استیل',title:'از تخمیر تا خنک‌کاری',copy:'ظرفیت خمیرگیر، گرمخانه، فر و رک خنک‌کن را با تعداد سینی در هر بچ هماهنگ کنید.',tags:['فر طبقه‌ای','تخمیر کنترل‌شده','خمیرپهن‌کن']},
 {id:'hotel',cat:11,img:'ultra-hotel',alt:'چیدمان مفهومی بوفه هتل و ظروف گرم نگهدارنده',title:'آماده‌سازی، حمل و پذیرایی',copy:'برای سرو گروهی حجم هر نوبت، فاصله تا سالن و نگهداری گرم و سرد را هم‌زمان بررسی کنید.',tags:['گرمخانه حمل','خط بوفه','ترولی سرو']},
 {id:'cold',cat:1,img:'ultra-cold',alt:'خط مفهومی آماده‌سازی سرد با میز برودتی',title:'زنجیرهٔ سرد در همهٔ ایستگاه‌ها',copy:'انتخاب بین کابین ایستاده، میز یخچال‌دار و شوک‌سردکن به نوع مواد و سرعت گردش آن‌ها بستگی دارد.',tags:['یخچال بار','شوک‌سردکن','فریزر صنعتی']},
 {id:'cook',cat:0,img:'vulcan',alt:'نمای مفهومی فر ترکیبی استیل',title:'خط پخت متناسب با منو',copy:'برای فر، اجاق و دیگ‌های حجمی، علاوه بر ظرفیت، تأمین برق یا گاز و فضای تهویه را بررسی کنید.',tags:['فر کامبی','کانوکشن','پخت حجمی']},
 {id:'prep',cat:2,img:'prep-grid-03',alt:'تصویر مفهومی دستگاه برش دیسکی سبزیجات',title:'آماده‌سازی در بچ‌های قابل مدیریت',copy:'نوع برش، حجم ورودی و دسترسی برای شست‌وشوی قطعات را پیش از انتخاب خلال‌کن، چرخ گوشت یا خردکن مقایسه کنید.',tags:['برش دیسکی','چرخ گوشت','میکس مواد']},
 {id:'steel',cat:8,img:'ultra-wash',alt:'محیط مفهومی شست‌وشوی صنعتی و ایستگاه استیل',title:'از سطح کار تا خروجی شست‌وشو',copy:'ابعاد میز و سینک را با تجهیزات ظرف‌شویی و مسیر جداگانهٔ ظروف تمیز هماهنگ کنید.',tags:['میز استیل','سینک صنعتی','ظرف‌شویی'],secondary:6}
];

const scenes = [
 ['project','آشپزخانهٔ نورگیر','آماده‌سازی روی جزیره و پخت در امتداد دیوار.','نمای مفهومی آشپزخانهٔ صنعتی با جزیره و نورگیر'],
 ['ultra-cafe','بار قهوهٔ پیوسته','بار گرم کنار آسیاب و مسیر جداگانه برای یخ و سرو سرد.','نمای مفهومی بار قهوه با دستگاه اسپرسو'],
 ['ultra-fast','خط پیتزا و برگر','فر ریلی کنار کانتر سرد و ایستگاه مستقل بسته‌بندی.','نمای مفهومی خط تولید پیتزا و برگر'],
 ['ultra-bake','آشپزخانهٔ قنادی','تخمیر و پخت طبقه‌ای با مسیر مستقیم برای رک‌های سینی.','نمای مفهومی فضای پخت نان و شیرینی']
];

export function activities(products) {
 return `<section class="wrap ultra-activities" aria-labelledby="ultra-activities"><div>${label('حوزه‌های فعالیت')}${heading('ultra-activities','مسیر تجهیز را از کسب‌وکارتان شروع کنید.')}</div><div class="ultra-activity-list">
 ${Object.entries(businesses).map(([key,name])=>`<a href="/shop?kind=${key}"><b>${name}</b><small>${fa(products.filter(p=>p.kinds.includes(key)).length)} محصول مرتبط</small>${arrow}</a>`).join('')}
 </div></section>`;
}

function productStrip(id,title,items,url) {
 return `<section class="ultra-products" aria-labelledby="${id}"><div class="wrap"><div class="v2-section-head"><div>${label('تصاویر و مشخصات نمونه')}${heading(id,title)}</div>${href(url,'کاتالوگ مرتبط')}</div><div class="ultra-product-grid">
 ${items.map(p=>`<a href="/product/${p.id}" class="ultra-product"><figure>${image(p.image,'',[350,350])}</figure><div><bdi>${p.model}</bdi><h3>${escape(p.name)}</h3><p>${p.capacity}</p></div>${arrow}</a>`).join('')}
 </div></div></section>`;
}

export function marketSections(products) {
 const byModel=new Map(products.map(p=>[p.model,p]));
 return Object.entries(markets).map(([key,market])=>`
  <section class="ultra-market market-${key} v2-dark" id="market-${key}" aria-labelledby="market-title-${key}">
   <div class="ultra-market-image" data-drift>${image(market.image,'فضای مفهومی '+businesses[key],[1600,900])}</div>
   <div class="wrap ultra-market-inner"><div>${label('تجهیزات '+businesses[key])}<bdi class="ultra-code">${market.mark}</bdi>${heading('market-title-'+key,market.title)}<p>${market.copy}</p>${href('/shop?kind='+key,'تجهیزات '+businesses[key],'glass')}</div><small>تصویر مفهومی چیدمان</small></div>
  </section>
  ${productStrip('market-selection-'+key,'منتخب '+businesses[key],market.models.map(model=>byModel.get(model)).filter(Boolean),'/shop?kind='+key)}
 `).join('');
}

export function departmentSections() {
 return departments.map((d,index)=>`<section class="ultra-department dept-${d.id} ${index%2?'dept-flip':''}" aria-labelledby="dept-${d.id}-title"><div class="wrap ultra-department-inner">
  <figure data-reveal>${image(d.img,d.alt)}<figcaption>تصویر مفهومی</figcaption></figure><div class="ultra-department-copy">${label(d.id==='steel'?'تجهیزات استیل و شست‌وشو':categories[d.cat][0])}${heading('dept-'+d.id+'-title',d.title)}<p>${d.copy}</p><ul>${d.tags.map(tag=>'<li>'+tag+'</li>').join('')}</ul><div class="actions">${href('/shop?cat='+d.cat,'دیدن تجهیزات')}${d.secondary?href('/shop?cat='+d.secondary,'تجهیزات شست‌وشو'):''}</div></div>
 </div></section>`).join('');
}

export function arrivals(products) {
 const models=['CHOC-TEMP','BLAST','GELATO','VAC'];
 return productStrip('ultra-arrivals','تازه‌های کاتالوگ',models.map(model=>products.find(p=>p.model===model)).filter(Boolean),'/shop?sort=new');
}

export function packages(products) {
 return Object.keys(markets).map(kind=>{
 const options=packageOptions(products,kind);
 return `<section class="ultra-package package-${kind}" id="pack-${kind}" aria-labelledby="pack-title-${kind}"><div class="wrap">
  <div class="v2-section-head"><div>${label('پکیج راه‌اندازی · جمع نمونه')}${heading('pack-title-'+kind,'پکیج '+businesses[kind])}</div>${href('/shop?kind='+kind,'انتخاب تکی تجهیزات')}</div>
  <div class="ultra-tier-switch" role="group" aria-label="سطح پکیج">${options.map(option=>`<button type="button" class="btn outline" data-tier="${option.key}" aria-pressed="${option.key==='professional'}">${option.label}</button>`).join('')}</div>
  <div class="ultra-tier-grid">${options.map(packageCard).join('')}</div>
 </div></section>`;
 }).join('');
}

export function budgetSection() {
 return `<section class="ultra-budget" id="tivan-budget" aria-labelledby="ultra-budget-title"><div class="wrap ultra-budget-inner">
  <div>${label('انتخاب بر اساس بودجه')}${heading('ultra-budget-title','از سقف سرمایه‌گذاری شروع کنید.') }<p>برآورد پیشنهادی با قیمت‌های آزمایشی محاسبه می‌شود. نتیجه را می‌توانید به صورت یک استعلام گروهی بررسی کنید.</p>${href('/studio','بررسی ابعاد در استودیو')}</div>
  <div class="ultra-budget-panel">${budgetForm()}</div>
 </div></section>`;
}

export function gallery() {
 const [picture,title,copy,alt]=scenes[0];
 return `<section class="ultra-gallery v2-dark" id="tivan-projects" aria-labelledby="ultra-gallery-title"><div class="wrap">
  <div class="v2-section-head"><div>${label('پروژه‌های مفهومی')}${heading('ultra-gallery-title','چهار سناریو، چهار چیدمان')}</div>${href('/projects','مشاهدهٔ پروژه‌های نمونه','glass')}</div>
  <div class="ultra-gallery-stage" id="ultra-gallery-stage"><figure>${image(picture,alt,[1600,900])}</figure><div class="ultra-gallery-caption" aria-live="polite"><h3>${title}</h3><p>${copy}</p></div></div>
  <div class="ultra-gallery-controls" aria-label="کنترل گالری"><button type="button" class="btn glass" data-gallery-step="-1" aria-label="تصویر قبلی">→</button>
   <div class="ultra-gallery-dots" aria-label="انتخاب طرح">${scenes.map(([,name],index)=>`<button type="button" class="btn glass" data-gallery-index="${index}" aria-pressed="${index===0}" aria-label="${name}">${fa(index+1)}</button>`).join('')}</div>
   <button type="button" class="btn glass" data-gallery-step="1" aria-label="تصویر بعدی">←</button></div>
 </div></section>`;
}

export function photography() {
 const references=[
  ['coffee','بار قهوه در رم','قرارگیری آسیاب و دستگاه اسپرسوی سه‌گروپ در امتداد یک کانتر.','Wilfredor','https://commons.wikimedia.org/wiki/File:Coffee_bar_in_Rome.jpg'],
  ['kitchen','داخل آشپزخانهٔ یک رستوران','تجهیزات استیل در یک فضای کاری موجود؛ برای بررسی نمونه‌ای از جانمایی خط گرم.','Raysonho','https://commons.wikimedia.org/wiki/File:RestaurantKitchen.jpg']
 ];
 return `<section class="ultra-reference" aria-labelledby="real-work-title"><div class="wrap">
   ${label('عکس‌های مستند مرجع')}${heading('real-work-title','تجهیزات در محیط کار')}
   <div class="ultra-reference-grid">${references.map(([imageName,title,description,credit,source])=>`<figure>${image('ultra-reference-'+imageName,title,[1280,850])}<figcaption><h3>${title}</h3><p>${description}</p><a href="${source}"><bdi>${credit} · CC0</bdi></a></figcaption></figure>`).join('')}</div>
 </div></section>`;
}

export function setupUltra() {
 const home=document.querySelector('.ultra-home');
 home.addEventListener('click',event=>{
  const selection=event.target.closest('[data-tier]');
  if(!selection)return;
  const section=selection.closest('.ultra-package');
  section.querySelectorAll('[data-tier]').forEach(button=>button.setAttribute('aria-pressed',String(button===selection)));
  section.querySelectorAll('[data-tier-panel]').forEach(panel=>panel.dataset.active=String(panel.dataset.tierPanel===selection.dataset.tier));
 });
 setupGallery();
}

function setupGallery() {
 const container=document.querySelector('.ultra-gallery');
 const stage=container.querySelector('.ultra-gallery-stage');
 const picture=stage.querySelector('img');
 const controls=[...container.querySelectorAll('[data-gallery-index]')];
 let active=0;
 function show(next){
  if(next===active)return;
  active=next;
  const [file,title,copy,alt]=scenes[active];
  picture.src='/assets/'+file+'.webp';
  picture.alt=alt;
  stage.querySelector('h3').textContent=title;
  stage.querySelector('p').textContent=copy;
  controls.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===active)));
  if(matchMedia('(prefers-reduced-motion: no-preference)').matches){
   stage.querySelector('.ultra-gallery-caption').animate([{opacity:.6,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
  }
 }
 const step = amount => (active+amount+scenes.length)%scenes.length;
 let start;
 stage.addEventListener('pointerdown',event=>{
  if(event.pointerType==='touch'&&event.isPrimary)start={id:event.pointerId,x:event.clientX,y:event.clientY};
 });
 stage.addEventListener('pointercancel',()=>{start=undefined;});
 stage.addEventListener('pointerup',event=>{
  if(start?.id!==event.pointerId)return;
  const dx=event.clientX-start.x,dy=event.clientY-start.y;
  start=undefined;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)show(step(dx<0?1:-1));
 });
 container.addEventListener('click',event=>{
  const control=event.target.closest('[data-gallery-index],[data-gallery-step]');
  if(!control)return;
  show(control.dataset.galleryIndex==null?step(Number(control.dataset.galleryStep)):Number(control.dataset.galleryIndex));
 });
 container.querySelector('.ultra-gallery-controls').addEventListener('keydown',event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  event.preventDefault();
  show(step(event.key==='ArrowLeft'?1:-1));
 });
}
