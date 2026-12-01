import {presentation,makerCredit} from './presentation.4.4.1-mobile.js';
import {enterprisePage} from './enterprise.4.4.1-mobile.js';
import {setupEnterprise} from './enterprise-ui.4.4.1-mobile.js';
import {metadata} from './seo.4.4.1-mobile.js';
import {guides} from './guides.4.4.1-mobile.js';
import {home, setupHome} from './home.4.4.1-mobile.js';
import {brand,businesses,categories,seed,fa,money,normalize,numeric,recommend} from './catalog.4.4.1-mobile.js';
import {studio,setupStudio} from './studio.4.4.1-mobile.js';
import {megaMenu,setupMega,powerTypes,budgetSelection,budgetResult} from './commerce.4.4.1-mobile.js';

if(presentation&&location.pathname.length>1&&location.pathname.endsWith('/')){
 history.replaceState(null,'',location.pathname.replace(/\/+$/,'')+location.search+location.hash);
}

const $ = (s, root=document) => root.querySelector(s);
const main = $('#main');
const modal = $('#modal');
const img = (name,alt='',opts='loading="lazy"') => `<img src="/assets/${name}.webp" alt="${esc(alt)}" ${opts}>`;
export const esc = v => String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const paths = {search:'M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15ZM16 16l5 5',bag:'M5 7h14l2 14H3L5 7Zm4 2V6a3 3 0 0 1 6 0v3',heart:'M12 20 4 12C-1 6 7 2 12 8c5-6 13-2 8 4Z',bars:'M3 6h18M3 12h18M3 18h18',plan:'M4 4h16v16H4zM4 10h9V4m0 9h7m-7 0v7',compare:'M5 20V9m7 11V4m7 16v-7',close:'m5 5 14 14M19 5 5 19',cube:'m12 2 9 5v10l-9 5-9-5V7Zm0 20V12M3 7l9 5 9-5',plus:'M12 5v14M5 12h14',minus:'M5 12h14',down:'m6 9 6 6 6-6',shield:'M12 22s7-4 7-11V5l-7-3-7 3v6c0 7 7 11 7 11Z'};
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
export const get = (key,fallback) => {try{return JSON.parse(localStorage.getItem('sf:'+key))??fallback;}catch{return fallback;}};
export const save = (key,value) => {try{localStorage.setItem('sf:'+key,JSON.stringify(value));return true;}catch{notify('مرورگر اجازهٔ ذخیره‌سازی نداد.');return false;}};
export function products(){
 const legacy=get('products',[]);
 const edits=new Map(Array.isArray(legacy)?legacy.map(p=>[p.id,{name:p.name,price:p.price,stock:p.stock,quote:p.quote}]):[]);
 const current=get('product-edits',{});
 return seed.map(p=>({...p,...edits.get(p.id),...current[p.id]}));
}
const by = id => products().find(p=>p.id===String(id));
let toastTimer;
export function notify(msg){
 $('#notice').textContent=msg;$('#notice').classList.add('show');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('#notice').classList.remove('show'),3600);
}
const logo = () => `<a href="/" class="brand" aria-label="خانه تیوان | TIVAN"><img src="/assets/mark.svg" alt="" width="43" height="43"><span class="brand-stack"><img src="/assets/tivan-wordmark.svg" alt="" width="114" height="23"><span lang="fa">تیوان</span></span></a>`;
const link = (href,label,style='primary') => `<a href="${href}" class="btn ${style}">${label}</a>`;
const action = (name,label,style='outline',value='') => `<button type="button" class="btn ${style}" data-act="${name}" data-value="${esc(value)}">${label}</button>`;
const iconButton = (name,label,key,value='',pressed) => `<button type="button" class="iconbtn" data-act="${name}" data-value="${esc(value)}" aria-label="${label}" title="${label}" ${pressed===undefined?'':`aria-pressed="${pressed}"`}>${icon(key)}</button>`;
const flag = '<span class="demo">نسخه آزمایشی</span>';
function header(){
 const count=Object.values(get('cart',{})).reduce((a,b)=>a+b,0);
 const current=location.pathname.replace(/\/$/,'')||'/';
 $('#header').innerHTML=`<div class="topbar">${logo()}<button class="iconbtn menu" data-act="menu" aria-expanded="false" aria-controls="navigation" aria-label="منو">${icon('bars')}</button><nav id="navigation" aria-label="منوی اصلی">${megaMenu()}${[['/studio','استودیو آشپزخانه'],['/projects','پروژه‌ها'],['/guide','راهنمای خرید'],['/holding','هلدینگ تیوان'],['/iran','سراسر ایران']].map(([href,label])=>`<a href="${href}" ${current===href?'aria-current="page"':''}>${label}</a>`).join('')}<a class="ent-top-contact" href="/request">تماس و مشاوره</a><a class="mobile-favorites" href="/favorites">علاقه‌مندی‌ها</a></nav><div class="tools">${iconButton('search','جست‌وجو','search')}<a class="iconbtn favnav" href="/favorites" aria-label="علاقه‌مندی‌ها">${icon('heart')}</a><a class="iconbtn cartnav" href="/cart" aria-label="سبد خرید، ${fa(count)} کالا">${icon('bag')}<sup>${fa(count)}</sup></a></div></div>`;
}
function footer(){
 $('#footer').innerHTML=`<div class="wrap footer-grid"><div>${logo()}<p>تجهیزات و برنامه‌ریزی برای آشپزخانه‌های حرفه‌ای.</p>${flag}</div><nav aria-label="پیوندهای تجهیزات"><a href="/shop">کاتالوگ تجهیزات</a><a href="/compare">مقایسه محصولات</a><button type="button" class="footer-quote-link" data-act="group-open">فهرست استعلام گروهی</button><a href="/favorites">علاقه‌مندی‌ها</a></nav><nav aria-label="پیوندهای خدمات"><a href="/request">تماس و درخواست مشاوره</a><a href="/contact">فرم آزمایشی فروشگاه</a><a href="/portfolio">رزومه و همکاری سازمانی</a><a href="/wholesale">همکاری تجاری و فروش عمده</a><a href="/catalog">کاتالوگ دیجیتال</a><a href="/guide#faq">سؤال‌های متداول</a>${presentation?'':'<a href="/admin">مدیریت فروشگاه</a><a href="/crm">میز کار CRM محلی</a>'}</nav></div><div class="wrap credits"><span>محصولات، قیمت‌ها و پروژه‌ها نمونهٔ آزمایشی‌اند.</span></div>${makerCredit}`;
}
const head = (tag,title,body='') => `<section class="pagehead"><div class="wrap"><div class="eyebrow">${tag}</div><h1>${title}</h1>${body?'<p>'+body+'</p>':''}</div></section>`;
const eyebrow = text => `<div class="eyebrow"><i></i>${text}</div>`;
const productImage = p => p.image || 'cat-'+p.cat;
const quoteList = () => get('quote-list',[]);
const price = p => `<strong>${money(p.price)}</strong><small>قیمت نمونه</small>`;
function card(p){
 const fav=get('favorites',[]).includes(p.id), compare=get('compare',[]).includes(p.id);
 return `<article class="card"><div class="card-image"><a href="/product/${p.id}" aria-label="${esc(p.name)}">${img(productImage(p),'تصویر مفهومی '+p.name)}</a>${iconButton('favorite','علاقه‌مندی','heart',p.id,fav)}</div><div class="card-body"><div class="card-meta"><span dir="ltr">${esc(p.model)}</span><span class="${p.stock?'in-stock':''}">${p.stock?'موجود نمونه':'سفارشی'}</span></div><h3><a href="/product/${p.id}">${esc(p.name)}</a></h3><p>${esc(p.capacity)}</p><div class="price">${price(p)}</div><div class="card-actions">${p.quote?action('quote','پیش‌فاکتور','outline',p.id):action('add','افزودن به سبد','outline',p.id)}${iconButton('compare','مقایسه','compare',p.id,compare)}${iconButton('group-toggle','افزودن به استعلام گروهی','plus',p.id,quoteList().includes(p.id))}</div></div></article>`;
}
const selected = (a,b) => String(a)===String(b)?'selected':'';
function shop(){
 const q=new URLSearchParams(location.search);
 const expanded=['cat','max','kind','power','width','stock','sort'].some(key=>q.has(key));
 return `${head('CATALOGUE','کاتالوگ تجهیزات',`${fa(seed.length)} محصول نمونه برای مقایسه، بررسی مشخصات و ثبت سفارش آزمایشی.`)}`
 + `<section class="wrap section catalog"><button type="button" id="show-filters" class="btn outline" aria-expanded="${expanded}" aria-controls="filters" data-act="filters">فیلتر و مرتب‌سازی</button><form id="filters" class="filters ${expanded?'expanded':''}"><label>جست‌وجوی تجهیزات<input name="q" type="search" placeholder="نام، مدل، کاربرد یا ظرفیت" value="${esc(q.get('q'))}"></label><label>دسته‌بندی<select name="cat"><option value="">همهٔ دسته‌ها</option>${categories.map(([c],i)=>`<option value="${i}" ${selected(q.get('cat')??'',i)}>${c}</option>`).join('')}</select></label><label>حداکثر قیمت (میلیون تومان)<input name="max" type="text" inputmode="numeric" value="${esc(q.get('max'))}" placeholder="بدون محدودیت"></label><label>کسب‌وکار<select name="kind"><option value="">همهٔ کسب‌وکارها</option>${Object.entries(businesses).map(([key,label])=>`<option value="${key}" ${selected(q.get('kind'),key)}>${label}</option>`).join('')}</select></label><label>نوع اتصال<select name="power"><option value="">همهٔ اتصال‌ها</option>${Object.entries(powerTypes).map(([key,label])=>`<option value="${key}" ${selected(q.get('power'),key)}>${label}</option>`).join('')}</select></label><label>حداکثر عرض (سانتی‌متر)<input name="width" inputmode="numeric" value="${esc(q.get('width'))}" placeholder="بدون محدودیت"></label><label>تأمین<select name="stock"><option value="">همه محصولات</option><option value="yes" ${selected(q.get('stock'),'yes')}>فقط موجود</option><option value="quote" ${selected(q.get('stock'),'quote')}>نیازمند پیش‌فاکتور</option></select></label><label>مرتب‌سازی<select name="sort"><option value="">پیشنهادی</option><option value="new" ${selected(q.get('sort'),'new')}>تازه‌ترین</option><option value="low" ${selected(q.get('sort'),'low')}>ارزان‌ترین</option><option value="high" ${selected(q.get('sort'),'high')}>گران‌ترین</option><option value="name" ${selected(q.get('sort'),'name')}>نام محصول</option></select></label></form><div class="list-bar"><span id="results" aria-live="polite"></span><div class="actions">${link('/compare','مشاهده مقایسه','outline')}${action('group-open','استعلام گروهی (<span id="group-count">۰</span>)','outline')}</div></div><div class="cards" id="cards"></div><div id="catalog-pages" class="catalog-pages" aria-label="صفحه‌های کاتالوگ"></div></section>`;
}
const pageSize=24;
let catalogPage=1;
function filter(reset=false){
 const form=$('#filters');
 const vals=new FormData(form);
 if(reset)catalogPage=1;
 const query=new URLSearchParams([...vals].filter(([,v])=>v));
 const words=normalize(vals.get('q')).split(' ').filter(Boolean);
 const cat=vals.get('cat'), max=Number(numeric(vals.get('max'))), maxWidth=Number(numeric(vals.get('width')));
 const stock=vals.get('stock'), order=vals.get('sort'), kind=vals.get('kind'), power=vals.get('power');
 const items=products().filter(p=>{
  const search=normalize([p.name,p.model,p.capacity,p.energy,p.description,categories[p.cat][0],...p.kinds.map(k=>businesses[k])].join(' '));
  return words.every(word=>search.includes(word)) && (cat===''||String(p.cat)===cat) &&
   (!max||p.price<=max*1e6) && (!maxWidth||p.w<=maxWidth) && (!kind||p.kinds.includes(kind)) &&
   (!power||p.power===power) && (stock!=='yes'||p.stock) && (stock!=='quote'||p.quote);
 });
 const sort={new:(a,b)=>Number(b.id)-Number(a.id),low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,name:(a,b)=>a.name.localeCompare(b.name,'fa')}[order];
 if(sort) items.sort(sort);
 const totalPages=Math.max(1,Math.ceil(items.length/pageSize));
 catalogPage=Math.min(Math.max(1,catalogPage),totalPages);
 if(catalogPage>1)query.set('page',String(catalogPage));
 const nextSearch=query.size?'?'+query:'';
 if(nextSearch!==location.search)history.replaceState(null,'',location.pathname+nextSearch);
 $('#results').textContent=`${fa(items.length)} محصول`;
 $('#group-count').textContent=fa(quoteList().length);
 $('#catalog-pages').innerHTML=totalPages>1?`<button class="btn outline" type="button" data-act="catalog-page" data-value="${catalogPage-1}" ${catalogPage===1?'disabled':''}>قبلی</button><span>صفحهٔ ${fa(catalogPage)} از ${fa(totalPages)}</span><button class="btn outline" type="button" data-act="catalog-page" data-value="${catalogPage+1}" ${catalogPage===totalPages?'disabled':''}>بعدی</button>`:'';
 const rows=items.slice((catalogPage-1)*pageSize,catalogPage*pageSize);
 const focused=document.activeElement.closest('#cards [data-act]');
 $('#cards').innerHTML=rows.length?rows.map(card).join(''):'<p class="empty">محصولی با این فیلترها پیدا نشد.</p>';
 if(focused) $('[data-act="'+focused.dataset.act+'"][data-value="'+focused.dataset.value+'"]',$('#cards'))?.focus();
}
const specs = p => [p.model,categories[p.cat][0],p.capacity,`${fa(p.w)} × ${fa(p.d)} × ${fa(p.h)} سانتی‌متر`,p.energy,p.material||'استیل ضدزنگ (نمونه)',p.stock?'موجود نمونه':'ساخت یا تأمین سفارشی',money(p.price)];
const labels = ['مدل','دسته‌بندی','ظرفیت','عرض × عمق × ارتفاع','انرژی / اتصال','جنس بدنه','تأمین','قیمت نمونه'];
function product(p){
 if(!p) return head('۴۰۴','محصول پیدا نشد.',link('/shop','رفتن به کاتالوگ'));
 const shots=p.id==='1'?['vulcan','cat-0','detail']:[productImage(p)];
 const related=products().filter(x=>x.cat===p.cat&&x.id!==p.id).sort((a,b)=>Number(b.image===p.image)-Number(a.image===p.image)).slice(0,3);
 return `<section class="product-hero ${p.id==='1'?'signature':''}"><div class="wrap product-grid"><div class="product-copy"><a class="breadcrumb" href="/shop?cat=${p.cat}">کاتالوگ / ${categories[p.cat][0]}</a>${flag}<div class="eyebrow" dir="ltr">${esc(p.model)}</div><h1>${esc(p.name)}</h1><p>${esc(p.description)}</p><div class="price">${price(p)}</div><div class="actions">${p.quote?action('quote','درخواست پیش‌فاکتور','primary',p.id):action('add','افزودن به سبد','primary',p.id)}${iconButton('favorite','علاقه‌مندی','heart',p.id,get('favorites',[]).includes(p.id))}${iconButton('compare','مقایسه','compare',p.id,get('compare',[]).includes(p.id))}${iconButton('group-toggle','افزودن به استعلام گروهی','plus',p.id,quoteList().includes(p.id))}</div></div><div class="gallery"><div class="gallery-stage"><button class="zoom-trigger" data-act="zoom" data-value="${shots[0]}" aria-label="بزرگ‌نمایی تصویر">${img(shots[0],'تصویر آزمایشی '+p.name,'fetchpriority="high"')}</button>${p.id==='1'?`<button class="hot hot-a" data-act="hot" data-value="control" aria-label="پنل کنترل">${icon('plus')}</button><button class="hot hot-b" data-act="hot" data-value="chamber" aria-label="محفظه پخت">${icon('plus')}</button>`:''}</div><div class="thumbs">${shots.map((s,i)=>`<button data-act="shot" data-value="${s}" aria-label="نمای ${fa(i+1)}" aria-pressed="${i===0}">${img(s)}</button>`).join('')}</div><small>تصویر نمونهٔ خانوادهٔ محصول</small></div></div></section>
 ${p.id==='1'?`<section class="material-strip">${img('detail','کلوزآپ کنترل و استیل برس‌خورده')}<div class="wrap"><div class="eyebrow">جزئیات ساخت · تصویر مفهومی</div><h2>استیل برس‌خورده،<br>کنترل در دسترس.</h2></div></section>`:''}
 <section class="wrap section product-spec"><div>${eyebrow('اطلاعات محصول')}<h2>مشخصات فنی</h2><p>مقادیر برای نمایش نسخهٔ آزمایشی هستند.</p>${action('quote','مشاوره و استعلام','outline',p.id)} ${link('/request?type=quote&product='+p.id,'فرم تخصصی پیش‌فاکتور','outline')}</div><dl>${specs(p).map((v,i)=>`<div><dt>${labels[i]}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
 <section class="wrap section"><div class="section-head"><h2>مدل‌های مرتبط</h2>${link('/compare','صفحه مقایسه','outline')}</div><div class="cards">${related.map(card).join('')}</div></section>`;
}
function comparePage(){
 const list=get('compare',[]).map(by).filter(Boolean);
 return head('COMPARE','مقایسه تجهیزات','حداکثر سه محصول را از کاتالوگ یا صفحهٔ محصول انتخاب کنید.')+`<section class="wrap section comparison">${list.length?`<div class="comparison-nav"><p id="compare-hint">برای دیدن مدل‌های دیگر جدول را ورق بزنید.</p><div class="actions"><button type="button" class="btn outline" data-act="compare-scroll" data-value="previous" aria-disabled="true" aria-controls="compare-table" aria-label="مدل قبلی">→</button><button type="button" class="btn outline" data-act="compare-scroll" data-value="next" aria-controls="compare-table" aria-label="مدل بعدی">←</button></div></div><div class="table-scroll" id="compare-table" tabindex="0" role="region" aria-label="جدول مقایسه"><table style="--compare-models:${list.length}"><thead><tr><th>ویژگی</th>${list.map(p=>`<th scope="col"><a href="/product/${p.id}">${esc(p.name)}</a> ${iconButton('compare','حذف از مقایسه','close',p.id)}</th>`).join('')}</tr></thead><tbody>${labels.map((label,i)=>`<tr><th scope="row">${label}</th>${list.map(p=>`<td>${esc(specs(p)[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="actions ultra-compare-actions">${action('group-open','استعلام محصولات مقایسه','primary',list.map(p=>p.id).join(','))}</div>`:link('/shop','انتخاب تجهیزات')}</section>`;
}
function cart(){
 const rows=Object.entries(get('cart',{})).map(([id,qty])=>[by(id),qty]).filter(([p])=>p);
 const unavailable=rows.some(([p])=>!p.stock||p.quote);
 const total=rows.reduce((sum,[p,q])=>sum+p.price*q,0);
 return head('CART','سبد خرید','ثبت سفارش آزمایشی و بدون پرداخت.')+`<section class="wrap section cart-grid">${rows.length?`<div>${rows.map(([p,q])=>`<article class="cart-row">${img(productImage(p))}<div><a href="/product/${p.id}"><strong>${esc(p.name)}</strong></a><div>${money(p.price)}${p.stock&&!p.quote?'':' · نیازمند استعلام'}</div></div><div class="stepper">${iconButton('increment','افزایش تعداد','plus',p.id)}<span>${fa(q)}</span>${iconButton('decrement','کاهش تعداد','minus',p.id)}${iconButton('remove','حذف از سبد','close',p.id)}</div></article>`).join('')}</div><aside class="summary"><h2>خلاصه سفارش</h2><p>جمع نمونه <strong>${money(total)}</strong></p>${unavailable?'<p>کالاهای نیازمند استعلام را از سبد حذف کنید.</p>':action('checkout','ثبت سفارش آزمایشی','primary')}</aside>`:link('/shop','رفتن به کاتالوگ')}</section>`;
}
const info = [
 ['چطور ظرفیت و ابعاد را انتخاب کنیم؟','تعداد سفارش در ساعت اوج را از روی منو و کانال فروش تخمین بزنید. حجم هم‌زمان پخت را محاسبه کنید و برای باز شدن درها، حرکت کارکنان و دسترسی سرویس فضای کافی در نظر بگیرید.'],
 ['تفاوت فر ترکیبی و کانوکشن چیست؟','فر کانوکشن گردش هوای داغ را برای پخت یکنواخت به کار می‌گیرد. فر ترکیبی حالت بخار یا ترکیب بخار و هوای داغ هم دارد. هنگام انتخاب، آب، برق و سرویس دستگاه را بررسی کنید.'],
 ['از کجا چیدمان را شروع کنیم؟','منو و مسیر گردش مواد را بنویسید. محل تحویل، نگهداری، آماده‌سازی، خط گرم، سرو و شست‌وشو را جداگانه مشخص کنید.'],
 ['آیا می‌توان سفارش واقعی ثبت کرد؟','سفارش‌ها، قیمت‌ها، تصاویر و مشخصات این دمو آزمایشی‌اند. درخواست‌ها در مرورگر همین دستگاه ذخیره می‌شوند.'],
 ['چیدمان استودیو برای اجرا کافی است؟','پلان استودیو برآورد اولیه است. تهویه، تأسیسات، ابعاد نهایی و الزامات بهداشت و ایمنی باید جداگانه ارزیابی شوند.']
];
function pages(type){
 if(type==='projects'){
  const projects=[['project','آشپزخانهٔ نورگیر','رستوران · خط گرم و آماده‌سازی','طرح نمونه با جزیرهٔ مرکزی و خط پخت دیواری.'],['ultra-fast','خط پیتزا و برگر','فست‌فود · پخت و بسته‌بندی','طرح نمونه با فر ریلی، تاپینگ سرد و میز تحویل.'],['ultra-cafe','بار قهوهٔ پیوسته','کافی‌شاپ · بار گرم و سرد','طرح نمونه برای ترکیب ایستگاه اسپرسو، یخ و نمایش دسر.'],['ultra-bake','آشپزخانهٔ قنادی','قنادی · تخمیر و پخت','طرح نمونه برای مسیر کوتاه بین تخمیر، فر و رک خنک‌کن.']];
  return head('PROJECTS','پروژه‌های نمونه','چهار سناریوی مفهومی برای بررسی جانمایی تجهیزات صنعتی در کسب‌وکارهای متفاوت.')+`<section class="wrap section project-list">${projects.map(([s,t,m,d])=>`<article>${img(s,t)}<div><div class="eyebrow">${m}</div><h2>${t}</h2><p>${d}</p>${link('/studio','ساخت پلان اولیه','outline')}</div></article>`).join('')}</section>`;
 }
 if(type==='guide') return head('FIELD NOTES','مجله تخصصی و راهنمای خرید','یادداشت‌های کاربردی برای انتخاب تجهیزات و برنامه‌ریزی فضای کار.')+
  `<div class="wrap ultra-editorial">${guides.map(g=>`<article id="${g.id}" class="ultra-guide-article"><figure>${img(g.image,'تصویر مفهومی مرتبط با '+g.title)}<figcaption>تصویر مفهومی</figcaption></figure><div>${eyebrow(businesses[g.kind])}<h2>${g.title}</h2><p>${g.intro}</p><h3>پیش از خرید بررسی کنید</h3><ul>${g.checks.map(item=>`<li>${item}</li>`).join('')}</ul>${link('/shop?kind='+g.kind,'تجهیزات مرتبط','outline')}</div></article>`).join('')}</div><section class="wrap section article-list">${info.slice(0,3).map(([a,b])=>`<article><h2>${a}</h2><p>${b}</p></article>`).join('')}<div id="faq"><h2>سؤال‌های متداول</h2>${info.map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section>`;
 if(type==='about') return head('TIVAN','تیوان | تجهیزات آشپزخانه صنعتی','معرفی و فروش تجهیزات پخت، برودت، آماده‌سازی و دیگر ایستگاه‌های آشپزخانهٔ حرفه‌ای.')+`<section class="wrap section editorial">${img('detail','نمای نزدیک استیل برس‌خورده')}<div><h2>از نیاز عملیاتی تا انتخاب تجهیزات</h2><p>مسیر معرفی خدمات از تحلیل منو و ظرفیت آشپزخانه، به انتخاب خط پخت و برودت، جانمایی، ساخت استیل و برنامه‌ریزی نصب می‌رسد.</p>${link('/contact','مشاوره و ساخت سفارشی')}</div></section>`;
 return head('CONSULTATION','درباره پروژه‌تان بگویید.','نوع کسب‌وکار، بودجه و نیاز تجهیز را وارد کنید. درخواست آزمایشی در همین مرورگر ذخیره می‌شود.')+`<section class="wrap section contact"><p class="ent-legacy-link">${link('/request','رفتن به فرم تخصصی تیوان','outline')}</p>${requestForm('consult','مشاوره راه‌اندازی', '', `<div class="ultra-consult-fields"><label>نوع کسب‌وکار<select name="kind">${Object.entries(businesses).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></label><label>بودجه تقریبی (میلیون تومان)<input name="budget" inputmode="numeric" maxlength="8" placeholder="اختیاری"></label></div>`)}</section>`;
}
const phonePattern='(?:\\+98|0098|0)9[0-9]{9}';
function requestForm(type,title,value='',extra=''){
 return `<form class="request-form" data-form="${type}" data-value="${esc(value)}"><h2>${esc(title)}</h2>${flag}${extra}<label>نام و نام‌خانوادگی آزمایشی<input required name="name" maxlength="70" autocomplete="off"></label><label>شماره موبایل آزمایشی<input required name="phone" type="tel" pattern="${phonePattern}" maxlength="14" placeholder="۰۹۱۲۰۰۰۰۰۰۰" dir="ltr" autocomplete="off"></label><label>${type==='checkout'?'نشانی نمونه (اختیاری)':'شرح نیاز یا ابعاد (اختیاری)'}<textarea name="details" maxlength="600" rows="3"></textarea></label><button class="btn primary" type="submit">ثبت آزمایشی</button></form>`;
}
function admin(){
 const orders=get('orders',[]), items=products();
 return head('LOCAL DEMO ADMIN','پنل مدیریت آزمایشی','اطلاعات فروشگاه در مرورگر فعلی ذخیره می‌شود.')+`<section class="wrap section admin"><p class="ent-legacy-link">${link('/crm','ورود به میز کار CRM','outline')}</p><nav class="admin-jump actions" aria-label="بخش‌های پنل مدیریت"><a class="btn outline" href="#admin-products">محصولات</a><a class="btn outline" href="#admin-orders">سفارش‌ها و درخواست‌ها</a></nav><h2 id="admin-products">محصولات</h2><div class="table-scroll" tabindex="0" role="region" aria-label="مدیریت محصولات"><table role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">مدل</th><th role="columnheader">محصول</th><th role="columnheader">قیمت آزمایشی</th><th role="columnheader">موجودی</th><th role="columnheader">ویرایش</th></tr></thead><tbody role="rowgroup">${items.map(p=>`<tr role="row"><td role="cell" dir="ltr">${esc(p.model)}</td><td role="cell">${esc(p.name)}</td><td role="cell" data-label="قیمت آزمایشی">${money(p.price)}</td><td role="cell" data-label="موجودی">${p.stock?'موجود نمونه':'سفارشی'}</td><td role="cell">${action('edit','ویرایش','outline',p.id)}</td></tr>`).join('')}</tbody></table></div><h2 id="admin-orders">سفارش‌ها و درخواست‌ها</h2>${orders.length?orders.map(o=>`<article class="order"><div><b>${esc(o.id)}</b> · ${esc(o.title)} · ${esc(o.name)}<p>${esc(o.details)}</p>${o.project?.business?`<p>${esc(o.project.business)}${o.project.budget?' · '+money(o.project.budget):''}</p>`:''}${o.items?.length?`<p>${o.items.map(i=>esc(i.name)+' × '+fa(i.qty)).join('، ')} · ${money(o.total)}</p>`:''}</div><label>وضعیت<select data-status="${esc(o.id)}">${['جدید','در حال بررسی','بسته شد'].map(s=>`<option ${selected(o.status,s)}>${s}</option>`).join('')}</select></label></article>`).join(''):'<p>هنوز سفارشی ثبت نشده است.</p>'}</section>`;
}
function showDialog(html){
 modal.innerHTML=iconButton('close','بستن پنجره','close')+html;
 if(!modal.open)modal.showModal();
}
export function requestProject(snapshot){
 showDialog(requestForm('project','درخواست پیش‌فاکتور پروژه',JSON.stringify(snapshot)));
}
function pathView(){
 const [,type,id]=location.pathname.split('/');
 if(presentation&&['admin','crm'].includes(type))return head('۴۰۴','صفحه پیدا نشد.');
 const enterprise=enterprisePage(location.pathname,new URLSearchParams(location.search));
 if(enterprise)return enterprise;
 const views={shop,product:()=>product(by(id)),studio:()=>studio(products()),projects:()=>pages('projects'),guide:()=>pages('guide'),about:()=>pages('about'),contact:()=>pages('contact'),favorites:()=>head('SAVED','علاقه‌مندی‌ها')+`<section class="wrap section"><div class="cards">${get('favorites',[]).map(by).filter(Boolean).map(card).join('')||link('/shop','رفتن به کاتالوگ')}</div></section>`,compare:comparePage,cart,admin};
 return views[type] ? views[type]() : home(info,products());
}
function render(){
 header();footer();
 const query=new URLSearchParams(location.search).toString();
 const key=location.pathname+(query?'?'+query:'');
 if(main.dataset.prepared!==key)main.innerHTML=pathView();
 delete main.dataset.prepared;
 const meta=metadata(location.pathname);
 const isHome = Boolean($('.v2-home'));
 document.body.classList.toggle('tivan-home', isHome);
 document.title=meta.product?`${$('h1',main).textContent} | هلدینگ تیوان`:meta.title;
 $('meta[name="description"]').content=meta.description;
 if($('#filters')){catalogPage=Number.parseInt(new URLSearchParams(location.search).get('page'),10)||1;filter();}
 if($('#studio')) setupStudio();
 const comparison=$('#compare-table');
 if(comparison)comparison.addEventListener('scroll',()=>updateCompareControls(comparison),{passive:true});
 setupEnterprise(products);
}
function updateCompareControls(table){
 const offset=Math.abs(table.scrollLeft), end=table.scrollWidth-table.clientWidth;
 $('[data-act="compare-scroll"][data-value="previous"]').setAttribute('aria-disabled',String(offset<2));
 $('[data-act="compare-scroll"][data-value="next"]').setAttribute('aria-disabled',String(offset>=end-2));
}
function refreshCards(){
 header();
 if($('#filters'))filter();
 else if(['/favorites','/compare','/cart'].includes(location.pathname))render();
}
function toggle(key,id,limit=Infinity){
 const list=get(key,[]);
 if(!list.includes(id)&&list.length>=limit){notify('حداکثر سه محصول قابل مقایسه است.');return null;}
 const result=list.includes(id)?list.filter(x=>x!==id):[...list,id];
 if(!save(key,result)) return null;
 return result.includes(id);
}
function searchPreview(){
 const input=$('#quick-search');
 const q=normalize(input.value);
 const list=q?products().filter(p=>normalize(p.name+' '+p.model).includes(q)).slice(0,6):[];
 $('#quick-results').innerHTML=list.map(p=>`<a href="/product/${p.id}">${esc(p.name)} <small dir="ltr">${esc(p.model)}</small></a>`).join('')||(q?'<p>نتیجه‌ای پیدا نشد.</p>':'');
 $('[data-all-results]').href='/shop?q='+encodeURIComponent(input.value);
}
document.addEventListener('click',e=>{
 const node=e.target.closest('[data-act]');
 if(!node)return;
 const {act,value}=node.dataset;
 if(act==='menu'){
  const open=$('#navigation').classList.toggle('open');
  node.setAttribute('aria-expanded',open);
 }
 if(act==='compare-scroll'){
  const table=$('#compare-table');
  updateCompareControls(table);
  if(node.getAttribute('aria-disabled')==='true')return;
  const column=table.querySelector('thead th:nth-child(2)').getBoundingClientRect().width;
  table.scrollBy({left:(value==='next'?-1:1)*column,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 if(act==='catalog-page'){
  catalogPage=Number(value);filter();$('#results').tabIndex=-1;$('#results').focus();
 }
 if(act==='group-toggle'){
  const list=quoteList();
  if(!list.includes(value)&&list.length>=24){notify('هر استعلام گروهی حداکثر ۲۴ محصول دارد.');return;}
  const next=list.includes(value)?list.filter(id=>id!==value):[...list,value];
  if(save('quote-list',next)){
   document.querySelectorAll('[data-act="group-toggle"]').forEach(button=>button.setAttribute('aria-pressed',next.includes(button.dataset.value)));
   if($('#group-count'))$('#group-count').textContent=fa(next.length);
   notify(next.includes(value)?'به استعلام گروهی اضافه شد.':'از استعلام گروهی حذف شد.');
  }
 }
 if(act==='group-open'){
  const ids=value?value.split(','):quoteList();
  const items=[...new Set(ids)].map(by).filter(Boolean);
  if(!items.length){notify('با دکمهٔ افزودن به استعلام، دست‌کم یک محصول انتخاب کنید.');return;}
  const checklist=`<fieldset class="ultra-quote-list"><legend>محصولات استعلام</legend>${items.map(p=>`<label><span>${esc(p.name)}</span><input type="number" aria-label="تعداد ${esc(p.name)}" name="qty-${p.id}" min="0" max="99" value="1" required></label>`).join('')}<small>برای حذف یک قلم، تعداد را صفر کنید.</small></fieldset>`;
  showDialog(requestForm('group','استعلام گروهی تجهیزات',value||'saved',checklist));
 }
 if(act==='filters'){const open=$('#filters').classList.toggle('expanded');node.setAttribute('aria-expanded',open);}
 if(act==='close')modal.close();
 if(act==='search'){
  showDialog(`<section class="quick"><h2>جست‌وجوی تجهیزات</h2><label>نام یا مدل<input id="quick-search" type="search" autofocus></label><div id="quick-results" aria-live="polite"></div><a data-all-results class="btn primary" href="/shop">همهٔ نتایج</a></section>`);$('#quick-search').focus();searchPreview();
 }
 if(act==='favorite'||act==='compare'){
  const result=toggle(act==='favorite'?'favorites':'compare',value,act==='compare'?3:Infinity);
  if(result===null)return;
  document.querySelectorAll(`[data-act="${act}"][data-value="${value}"]`).forEach(b=>b.setAttribute('aria-pressed',result));
  refreshCards();
  notify(result?'به فهرست اضافه شد.':'از فهرست حذف شد.');
 }
 if(['add','increment','decrement','remove'].includes(act)){
  const c=get('cart',{}), p=by(value), current=c[value]||0;
  if((act==='add'||act==='increment')&&(!p?.stock||p.quote)){notify('این کالا به پیش‌فاکتور نیاز دارد.');return;}
  if((act==='add'||act==='increment')&&current>=99){notify('حداکثر تعداد این کالا ۹۹ است.');return;}
  if(act==='remove'||(act==='decrement'&&current<=1))delete c[value];
  else c[value]=current+(act==='decrement'?-1:1);
  if(save('cart',c)){refreshCards();if(act==='add')notify('محصول به سبد اضافه شد.');}
 }
 if(act==='quote'&&by(value))showDialog(requestForm('quote','پیش‌فاکتور '+by(value).name,value));
 if(act==='checkout')showDialog(requestForm('checkout','ثبت سفارش آزمایشی'));
 if(act==='shot'){
  const zoom=$('.zoom-trigger');
  zoom.dataset.value=value; $('img',zoom).src='/assets/'+value+'.webp';
  document.querySelectorAll('[data-act="shot"]').forEach(b=>b.setAttribute('aria-pressed',b===node));
  document.querySelectorAll('.hot').forEach(b=>b.hidden=value!=='vulcan');
 }
 if(act==='zoom')showDialog(`<div class="enlarge">${img(value,'نمای بزرگ محصول','')}</div>`);
 if(act==='hot'){
  const data={control:['پنل کنترل','تنظیم مستقل دما، زمان و بخار در کانسپت ولکان.'],chamber:['محفظه پخت','شش ریل GN 1/1 برای چیدمان سینی‌ها.']};
  showDialog(`<section class="quick"><h2>${data[value][0]}</h2><p>${data[value][1]}</p></section>`);
 }
 if(act==='edit'){
  const p=by(value);
  showDialog(`<form class="request-form" data-form="edit" data-value="${p.id}"><h2>ویرایش محصول نمونه</h2><label>نام<input name="name" maxlength="80" value="${esc(p.name)}" required></label><label>قیمت (تومان)<input name="price" type="number" min="1" max="100000000000" value="${p.price}" required></label><label class="check"><input type="checkbox" name="stock" ${p.stock?'checked':''}> موجود در دمو</label><button class="btn primary">ذخیره محصول</button></form>`);
 }
});
document.addEventListener('input',e=>{
 if(e.target.closest('#filters'))filter(true);
 if(e.target.id==='quick-search')searchPreview();
 if(e.target.matches('input[name=phone]'))e.target.value=numeric(e.target.value);
});
document.addEventListener('change',e=>{
 if(!e.target.matches('[data-status]'))return;
 const orders=get('orders',[]);
 const order=orders.find(o=>o.id===e.target.dataset.status);
 if(order){order.status=e.target.value;if(save('orders',orders))notify('وضعیت ذخیره شد.');}
});
document.addEventListener('submit',e=>{
 if(e.target.id==='filters'){e.preventDefault();return;}
 if(e.target.id==='ultra-budget-form'){
  e.preventDefault();
  const values=new FormData(e.target), kind=values.get('kind'), budget=Number(numeric(values.get('budget')))*1e6;
  $('#ultra-budget-result').innerHTML=budgetResult(budgetSelection(products(),kind,budget),budget,kind);
  return;
 }
 const kind=e.target.dataset.form;
 if(!kind)return;
 e.preventDefault();
 const data=new FormData(e.target), value=e.target.dataset.value;
 const name=data.get('name').trim();
 if(!name){notify('نام را وارد کنید.');return;}
 if(presentation){
  if(kind==='edit')return;
  if(kind==='checkout'){save('cart',{});render();}
  else e.target.reset();
  if(modal.open)modal.close();
  showDialog('<section class="quick"><h2>نمایش ثبت درخواست</h2><p>این فرم نمایشی است. اطلاعات واردشده ارسال یا ذخیره نشد.</p></section>');
  return;
 }
 if(kind==='edit'){
  const newPrice=Number(data.get('price'));
  const stock=data.has('stock');
  const edits={...get('product-edits',{}),[value]:{name,price:newPrice,stock,quote:newPrice>=150e6||!stock}};
  if(by(value)&&save('product-edits',edits)){modal.close();render();notify('محصول ذخیره شد.');}
  return;
 }
 const c=get('cart',{});
 let items=[];
 let project;
 if(kind==='checkout'){
  items=Object.entries(c).map(([id,qty])=>({product:by(id),qty}));
  if(!items.length||items.some(({product:p})=>!p?.stock||p.quote)){notify('سبد خرید نیاز به بازبینی دارد.');return;}
 }else if(kind==='quote')items=[{product:by(value),qty:1}];
 else if(kind==='group'){
  items=[...data.entries()].filter(([key,qty])=>key.startsWith('qty-')&&Number(qty)>0)
   .map(([key,qty])=>({product:by(key.slice(4)),qty:Number(qty)})).filter(i=>i.product);
  if(!items.length){notify('تعداد دست‌کم یک محصول باید بیشتر از صفر باشد.');return;}
 }
 else if(kind==='consult'){
  const business=data.get('kind');
  const budget=Number(numeric(data.get('budget')||''))*1e6;
  project={business:businesses[business]||'',budget:Number.isFinite(budget)&&budget>0?budget:null};
 }
 else if(kind==='project'){
  project=JSON.parse(value);items=project.ids.map(id=>({product:by(id),qty:1})).filter(i=>i.product);
 }
 const orders=get('orders',[]);
 const id='TV-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),byte=>byte.toString(16).padStart(2,'0')).join('').toUpperCase();
 const title={checkout:'سفارش خرید',quote:'استعلام محصول',group:'استعلام گروهی تجهیزات',project:'برآورد آشپزخانه',consult:'مشاوره و ساخت'}[kind];
 const normalizedItems=items.map(({product:p,qty})=>({id:p.id,name:p.name,price:p.price,qty}));
 orders.unshift({id,title,name,phone:numeric(data.get('phone')),details:data.get('details').trim(),status:'جدید',project,items:normalizedItems,total:normalizedItems.reduce((a,i)=>a+i.qty*i.price,0)});
 if(!save('orders',orders))return;
 if(kind==='group'&&value==='saved'){
  const submitted=new Set(items.map(item=>item.product.id));
  save('quote-list',quoteList().filter(id=>!submitted.has(id)));
  if($('#filters')) filter();
  else document.querySelectorAll('[data-act="group-toggle"]').forEach(button=>button.setAttribute('aria-pressed',String(quoteList().includes(button.dataset.value))));
 }
 if(kind==='checkout'){save('cart',{});render();}
 else e.target.reset();
 if(modal.open) modal.close();
 showDialog(`<section class="quick"><h2>درخواست آزمایشی ثبت شد.</h2><p>کد پیگیری <b dir="ltr">${id}</b></p><p>ثبت این درخواست فقط در همین مرورگر انجام شد.</p></section>`);
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}});
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||event.defaultPrevented)return;
 const navigation=$('#navigation'), menu=$('[data-act=menu]');
 if(navigation?.classList.contains('open')){
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.focus();
 }
});
render();
setupMega();
if(location.hash) requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
if ($('.v2-home')) setupHome();
document.body.dataset.appReady='true';
