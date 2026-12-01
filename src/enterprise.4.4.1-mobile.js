import {presentation} from './presentation.4.4.1-mobile.js';
import {businesses,categories,fa,money,seed} from './catalog.4.4.1-mobile.js';
import {cities,divisions,leadTypes,provinceOptions,provinces,publicPhone,slogan} from './enterprise-data.4.4.1-mobile.js';
import {mapPaths} from './iran-shapes.4.4.1-mobile.js';

export const encode = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const anchor=(href,text,style='outline')=>`<a href="${encode(href)}" class="btn ${style}">${encode(text)} <span aria-hidden="true">↖</span></a>`;
const picture=(file,alt='',eager=false)=>`<img src="/assets/${file}.webp" alt="${encode(alt)}" width="1280" height="770" ${eager?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`;
const withQuery=(path,options)=>{const query=new URLSearchParams(options).toString();return query?path+'?'+query:path;};
const requestLink=(options={})=>withQuery('/request',options);
const options=(values,current)=>values.map(([key,label])=>`<option value="${encode(key)}"${String(key)===String(current)?' selected':''}>${encode(label)}</option>`).join('');
const businessOptions=Object.entries(businesses);
const estimateKinds=[...businessOptions,['hotel','هتل']];
const moreActions=(query={})=>`<div class="actions">${anchor(requestLink(query),'درخواست مشاوره','primary')}${anchor(withQuery('/estimate',query),'برآورد تجهیز')}</div>`;
const hero=({tag,title,description,photo,actions,breadcrumb,variant})=>`<section class="ent-hero ${photo?'ent-hero-media':''} ${variant||''}">
 <div class="wrap ent-hero-grid"><div class="ent-hero-copy">${breadcrumb?`<nav aria-label="مسیر صفحه" class="ent-crumb"><a href="/">خانه</a><span aria-hidden="true"> / </span><a href="${breadcrumb[0]}">${breadcrumb[1]}</a></nav>`:''}
 <p class="ent-label">${tag}</p><h1>${title}</h1><p class="ent-subtitle">${description}</p>${actions||''}</div>
 ${photo?`<figure>${picture(photo,'',true)}<figcaption>تصویر مفهومی</figcaption></figure>`:''}</div></section>`;
const section=(title,body)=>`<section class="wrap ent-section"><h2>${title}</h2>${body}</section>`;
const checklist=(entries)=>`<dl class="ent-lines">${entries.map(([title,copy])=>`<div><dt>${title}</dt><dd>${copy}</dd></div>`).join('')}</dl>`;

function holding(){
 return hero({tag:'معرفی هلدینگ',title:'هلدینگ صنعتی تیوان',description:'تیوان با سابقهٔ همکاری با ارگان‌های دولتی، مسیر معرفی و تأمین تجهیزات آشپزخانه صنعتی را برای کسب‌وکارهای بخش خصوصی در سراسر ایران توسعه می‌دهد.',photo:'hero',actions:`<div class="actions">${anchor('/portfolio','رزومه و پروژه‌ها','primary')}${anchor('/catalog','کاتالوگ دیجیتال','glass')}</div>`})+
 section('توانمندی‌ها، در مسیر تجهیز',`<p class="ent-holding-slogan">${slogan}</p>`+checklist([
  ['شناخت نیاز عملیاتی','تحلیل نوع سرو، ظرفیت هدف، متراژ و وضعیت تأسیسات برای شکل‌دادن فهرست اولیه.'],
  ['انتخاب و تأمین تجهیزات','بررسی مدل‌های پیشنهادی، مشخصات اتصال و ابعاد، مقایسه و هماهنگی پیش‌فاکتور.'],
  ['برنامه‌ریزی خط و نصب','ثبت پیش‌نیازهای نصب، جانمایی اولیه، تحویل و شرایط پشتیبانی برای بررسی قراردادی.']
 ])+moreActions())+
 section('بازارهای هدف',`<div class="ent-division-index">${Object.entries(divisions).map(([key,d])=>`<a href="/solutions/${key}"><b>${d.name}</b><span>${d.subtitle}</span><i aria-hidden="true">↖</i></a>`).join('')}</div>`);
}

function portfolio(){
 return hero({tag:'رزومه و همکاری سازمانی',title:'سوابق، پروژه‌ها و همکاری‌ها',description:'تیوان سابقهٔ همکاری با ارگان‌های دولتی دارد. در این نسخه، سابقه در همین سطح معرفی شده و پرونده‌های قابل انتشار نیازمند تأیید مستندات‌اند.',photo:'project',actions:`<div class="actions">${anchor('/request?type=consult','درخواست گفت‌وگوی سازمانی','primary')}${anchor('/projects','پروژه‌های مفهومی','glass')}</div>`})+
 section('رزومهٔ هلدینگ',checklist([
  ['حوزهٔ فعالیت','معرفی، فروش و بررسی تجهیز آشپزخانه صنعتی برای کسب‌وکارها و متقاضیان سازمانی.'],
  ['همکاری سازمانی','سابقهٔ تعامل با ارگان‌های دولتی طبق معرفی هلدینگ. نام مشتری، جزئیات قرارداد و تصویر مستند برای انتشار در این نسخه ارائه نشده است.'],
  ['مشتریان سازمانی','فهرست نام‌ها و نشان‌های قابل انتشار پس از تأیید هلدینگ در همین بخش ارائه می‌شود.']
 ]))+
 section('سناریوهای پروژه',`<p>نمونه‌های طراحی برای توضیح چیدمان و نیاز تجهیزات.</p><div class="ent-gallery-pair"><figure>${picture('project','طرح مفهومی رستوران')}<figcaption>طرح مفهومی رستوران و جزیره آماده‌سازی</figcaption></figure><figure>${picture('ultra-cafe','طرح مفهومی بار قهوه')}<figcaption>طرح مفهومی بار قهوه و ایستگاه سرو</figcaption></figure></div>${anchor('/projects','گالری طرح‌های نمونه')}`);
}

function division(key){
 const d=divisions[key];
 const models=d.models.map(model=>seed.find(p=>p.model===model)).filter(Boolean);
 return hero({tag:'تجهیز '+d.name,title:d.subtitle,description:d.description,photo:d.image,actions:moreActions({kind:key==='hotel'?'hotel':d.kind}),breadcrumb:['/holding','هلدینگ تیوان']})+
 section('ایستگاه‌های اصلی',checklist(d.steps))+
 section('نمونه‌هایی برای مقایسه',`<div class="ent-models">${models.map(p=>`<a href="/product/${p.id}">${picture(p.image)}<b>${p.name}</b><bdi>${p.model}</bdi></a>`).join('')}</div>${anchor('/shop?kind='+d.kind,'کاتالوگ مرتبط')}`)+
 section(d.question,`<p>${d.answer}</p><div class="actions">${anchor('/studio','آزمایش چیدمان در استودیو')}${anchor(requestLink({kind:d.kind,type:'quote'}),'درخواست پیش‌فاکتور','primary')}</div>`);
}

function city(key){
 const d=cities[key], kind=d.kind, shopKind=divisions[kind]?.kind||kind;
 return hero({tag:'راهنمای تجهیز در '+d.name,title:d.title,description:d.intro,photo:d.image,breadcrumb:['/iran','مشاوره در سراسر ایران'],actions:`<div class="actions">${anchor(requestLink({city:key,province:d.province,kind}),'ثبت نیاز پروژه در '+d.name,'primary')}</div>`})+
 section('نقاط تصمیم‌گیری در این سناریو',checklist(d.blocks))+
 `<section class="ent-city-brief"><div class="wrap ent-section"><div><p class="ent-label">آمادگی برای مشاوره</p><h2>اطلاعاتی که بهتر است آماده کنید</h2><p>${d.brief}</p></div><div class="actions">${anchor('/estimate?'+new URLSearchParams({city:key,province:d.province,kind}),'برآورد اولیه','primary')}${anchor('/shop?kind='+shopKind,'مرور تجهیزات','glass')}</div></div></section>`+
 section('دسترسی به راهنماهای منطقه‌ای',cityLinks(key));
}

function cityLinks(excluded=''){
 return `<ul class="ent-city-list">${Object.entries(cities).filter(([key])=>key!==excluded).map(([key,d])=>`<li><a href="/cities/${key}">${d.name}<span aria-hidden="true">↖</span></a></li>`).join('')}</ul>`;
}

function iran(query){
 const active=Object.hasOwn(provinces,query.get('province'))?query.get('province'):'07';
 return hero({tag:'مشاوره در سراسر ایران',title:'استان محل پروژه را انتخاب کنید',description:'استان را روی نقشه یا از فهرست انتخاب کنید. انتخاب شما به فرم مشاوره منتقل می‌شود.',variant:'ent-hero-map'})+
 `<section class="wrap ent-section ent-map-layout" aria-labelledby="map-title"><figure class="ent-map">
  <svg viewBox="0 0 660 590" aria-label="نقشه تعاملی ۳۱ استان ایران" role="group">${provinceOptions.map(([key,name])=>`<path d="${mapPaths[key]||''}" fill-rule="evenodd" data-province="${key}" role="button" tabindex="0" aria-label="${name}" aria-pressed="${key===active}"><title>${name}</title></path>`).join('')}</svg>
  <figcaption>مرزهای تقریبی برای انتخاب استان · <a href="https://github.com/hosseinhabibi2004/iran-geojson">منبع هندسه</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a></figcaption></figure>
  <div class="ent-map-panel"><p class="ent-label">موقعیت پروژه</p><h2 id="map-title">در <span id="active-province">${provinces[active]}</span> تجهیز می‌کنید؟</h2><label>انتخاب استان<select id="province-select">${options(provinceOptions,active)}</select></label><div class="actions"><a id="province-request" class="btn primary" href="${requestLink({province:active})}">درخواست مشاوره استان ↖</a>${anchor('/estimate','برآورد راه‌اندازی')}</div><div id="province-city" aria-live="polite">${provinceCityLinks(active)}</div></div></section>`+
 section('راهنماهای شهرهای هدف',cityLinks());
}

export function provinceCityLinks(province){
 const matches=Object.entries(cities).filter(([,city])=>city.province===province);
 return matches.length?`<ul class="ent-city-list">${matches.map(([key,d])=>`<li><a href="/cities/${key}">راهنمای ${d.name}</a></li>`).join('')}</ul>`:'';
}

function estimate(query){
 return hero({tag:'برآورد راه‌اندازی',title:'متراژ و بودجه را کنار هم بسنجید',description:'برای انتخاب اولیه، تجهیزات متناسب با سطح اشغال مفروض و سقف بودجه را ببینید. مبالغ براساس قیمت‌های نمونهٔ کاتالوگ‌اند.',actions:`<div class="actions">${anchor('/studio','Kitchen Studio','primary')}</div>`})+
 `<section class="wrap ent-section ent-estimate-layout"><div><h2>ورودی‌های برآورد</h2><form id="ent-estimate-form" class="ent-form">
 <label>نوع کسب‌وکار<select name="kind">${options(estimateKinds,query.get('kind'))}</select></label>
 <label>متراژ مفید (متر مربع)<input required name="area" inputmode="decimal" maxlength="8" placeholder="مثلاً ۵۵"></label>
 <label>بودجه کل (میلیون تومان)<input required name="budget" inputmode="decimal" maxlength="10" placeholder="مثلاً ۸۰۰"></label>
 <button class="btn primary" type="submit">محاسبه برآورد</button></form><p class="ent-note">در این مدل، ۳۸٪ متراژ برای سطح اشغال تجهیزات و ۱۲٪ بودجه برای ذخیرهٔ برنامه‌ریزی در نظر گرفته می‌شود. مبلغ حمل، نصب، اجاره و تأسیسات جداگانه برآورد می‌شود.</p></div>
 <div class="ent-estimate-result" id="ent-estimate-result" aria-live="polite"><h2>نتیجهٔ اولیه</h2><p>با ورود متراژ و بودجه، فهرست تجهیزات، سطح اشغال و ماندهٔ بودجه اینجا نمایش داده می‌شود.</p></div></section>`;
}

function request(query){
 const type=Object.hasOwn(leadTypes,query.get('type'))?query.get('type'):'consult';
 const city=Object.hasOwn(cities,query.get('city'))?cities[query.get('city')]:null;
 const province=city?.province||query.get('province');
 const product=seed.find(p=>p.id===query.get('product'));
 const itemIds=[...new Set([product?.id,...String(query.get('items')||'').split(',')])].filter(id=>seed.some(p=>p.id===id)).slice(0,24);
 const items=itemIds.map(id=>seed.find(p=>p.id===id));
 return hero({tag:'ارتباط با تیوان',title:'مشاوره و درخواست پیش‌فاکتور',description:presentation?'این فرم نمایشی است. از اطلاعات نمونه استفاده کنید.':'نیاز پروژه را به‌همراه اطلاعات تماس ثبت کنید. در این نسخه، درخواست به CRM محلی تیوان وارد می‌شود.',breadcrumb:['/iran','مشاوره در سراسر ایران']})+
 `<section class="wrap ent-section ent-request-layout"><form class="ent-form ent-request" id="ent-request-form" method="post" action="/request">
  <noscript><p>برای ثبت درخواست در میز کار محلی، جاوااسکریپت را فعال کنید.</p></noscript>
  <div class="ent-form-grid">
   <label>نوع درخواست<select name="type" required>${options(Object.entries(leadTypes),type)}</select></label>
   <label>کاربری پروژه<select name="kind" required><option value="">انتخاب کنید</option>${options(estimateKinds,query.get('kind'))}</select></label>
   <label>نام و نام خانوادگی<input name="name" required maxlength="80" autocomplete="name"></label>
   <label>موبایل برای تماس<input name="phone" required type="tel" maxlength="18" dir="ltr" autocomplete="tel-national" placeholder="۰۹۱۲۰۰۰۰۰۰۰"></label>
   <label>نام شرکت یا مجموعه<input name="company" maxlength="110" autocomplete="organization"></label>
   <label>استان پروژه<select name="province" required><option value="">انتخاب کنید</option>${options(provinceOptions,province)}</select></label>
   <label>شهر<input name="city" maxlength="70" value="${encode(city?.name)}" autocomplete="address-level2"></label>
   <label>متراژ مفید (متر مربع)<input name="area" maxlength="8" inputmode="decimal" value="${encode(query.get('area'))}"></label>
   <label>بودجه تقریبی (میلیون تومان)<input name="budget" maxlength="10" inputmode="decimal" value="${encode(query.get('budget'))}"></label>
   <label>زمان موردنظر برای شروع<select name="timeline"><option value="">هنوز مشخص نیست</option><option>کمتر از یک ماه</option><option>یک تا سه ماه</option><option>بیش از سه ماه</option></select></label>
  </div>
  <label>شرح نیاز و اقلام موردنظر<textarea name="details" required rows="5" maxlength="1400" placeholder="منو، ظرفیت، نیاز نصب یا فهرست اقلام و تعداد را بنویسید.">${product?encode('استعلام '+product.name+' ('+product.model+')'):''}</textarea></label>
  ${itemIds.map(id=>`<input type="hidden" name="item" value="${id}">`).join('')}
  <label class="ent-check"><input type="checkbox" name="consent" required> با ذخیرهٔ اطلاعات برای پیگیری همین درخواست موافقم.</label>
  <button class="btn primary" type="submit">ثبت درخواست و دریافت کد</button>
  <div class="ent-form-status" role="status" tabindex="-1"></div></form>
  <aside class="ent-request-aside">${items.length?`<h2>اقلام این درخواست</h2><ul class="ent-request-items">${items.map(item=>`<li><a href="/product/${item.id}">${item.name}</a></li>`).join('')}</ul>`:''}<p class="ent-label">گفت‌وگو با تیوان</p><h2>اطلاعات لازم برای پیگیری</h2><ul><li>نوع کسب‌وکار و ظرفیت برنامه‌ریزی‌شده</li><li>ابعاد و زیرساخت محل نصب</li><li>زمان‌بندی تأمین و بودجهٔ تقریبی</li></ul><p>${presentation?'برای امتحان فرم از شماره و نام نمونه استفاده کنید.':'برای تماس برگشتی، شمارهٔ همراه را در فرم وارد کنید. این نسخه روی همین دستگاه اجرا می‌شود و ارسال پیام بیرونی ندارد.'}</p>${publicPhone?anchor('tel:'+publicPhone,'تماس مستقیم با تیوان','primary'):''}${anchor('/iran','انتخاب از روی نقشه')}${anchor('/catalog','مرور کاتالوگ هلدینگ')}</aside>
 </section>`;
}

function wholesale(){
 return hero({tag:'همکاری تجاری و فروش عمده',title:'کانال تأمین برای خریدهای سازمانی',description:'برای فروشندگان تجهیزات، مجریان پروژه و مجموعه‌های چندشعبه‌ای، نیاز تأمین و تکرار سفارش به‌صورت پروژه‌ای بررسی می‌شود.',photo:'ultra-wash',actions:`<div class="actions">${anchor('/request?type=wholesale','ثبت درخواست همکاری','primary')}${anchor('/catalog','کاتالوگ دیجیتال','glass')}</div>`})+
 section('چه مواردی را بررسی می‌کنیم؟',checklist([
 ['خرید عمده و چند شعبه','تعداد موردنیاز هر مدل، برنامه تحویل مرحله‌ای و شرایط مدنظر استعلام.'],
 ['همکاری با عاملان فروش','گروه کالایی، منطقه هدف و مسیر پیشنهادی تأمین و پشتیبانی.'],
 ['مجریان تجهیز','فهرست اقلام، تطبیق فنی با پروژه و هماهنگی درخواست پیش‌فاکتور.']
 ])+anchor('/request?type=wholesale','ارسال شرح همکاری','primary'));
}

function catalog(){
 return hero({tag:'کاتالوگ دیجیتال هلدینگ',title:'مرجع تجهیزات تیوان',description:`${fa(seed.length)} مدل نمونه در ${fa(categories.length)} دسته؛ برای انتخاب اولیه، مقایسهٔ مشخصات و تهیهٔ فهرست خرید.`,actions:`<div class="actions">${anchor('/shop','فروشگاه و فیلترها','primary')}<button type="button" class="btn outline" id="ent-print">چاپ / ذخیره PDF</button></div>`})+
 `<section class="wrap ent-section ent-catalog"><label>جست‌وجو در کاتالوگ دیجیتال<input id="ent-catalog-search" type="search" placeholder="نام یا کد مدل"></label><p id="ent-catalog-count" aria-live="polite">${fa(seed.length)} مدل</p>
 <nav class="ent-catalog-index" aria-label="فهرست دسته‌ها">${categories.map(([category],i)=>`<a href="#family-${i}">${category}</a>`).join('')}</nav>
 ${categories.map(([category],i)=>`<section id="family-${i}" data-family><h2>${category}</h2><div class="ent-catalog-rows">${seed.filter(p=>p.cat===i).map(p=>`<article data-catalog-row data-search="${encode(p.name+' '+p.model+' '+p.capacity)}"><a href="/product/${p.id}">${p.name}</a><bdi>${p.model}</bdi><span>${p.capacity}</span><small>${fa(p.w)} × ${fa(p.d)} × ${fa(p.h)} سانتی‌متر</small></article>`).join('')}</div></section>`).join('')}</section>`;
}

export const enterpriseRoutes=['holding','portfolio','iran','estimate','request','wholesale','catalog','crm',
 ...Object.keys(divisions).map(key=>'solutions/'+key),...Object.keys(cities).map(key=>'cities/'+key)];

export function enterprisePage(path,query=new URLSearchParams()){
 const [,page,key]=path.split('/');
 switch(page){
  case 'holding': return holding();
  case 'portfolio': return portfolio();
  case 'iran': return iran(query);
  case 'estimate': return estimate(query);
  case 'request': return request(query);
  case 'wholesale': return wholesale();
  case 'catalog': return catalog();
  case 'solutions':return Object.hasOwn(divisions,key)?division(key):null;
  case 'cities':return Object.hasOwn(cities,key)?city(key):null;
  case 'crm':return hero({tag:'میز کار فروش تیوان',title:'CRM و پیگیری فرصت‌ها',description:'مدیریت متقاضیان، درخواست‌های دریافتی و فرصت‌های فروش روی همین دستگاه.'})+
   `<section class="wrap ent-section" id="ent-crm"><p role="status">در حال بارگذاری میز کار…</p></section>`;
  default:return null;
 }
}

export function enterpriseHome(){
 return `<section class="ent-home-band" aria-labelledby="ent-home-title"><div class="wrap">
  <div><p class="ent-label">هلدینگ صنعتی تیوان</p><h2 id="ent-home-title">از تجربهٔ همکاری سازمانی تا تجهیز بخش خصوصی</h2></div>
  <div><p>برای رستوران، کافی‌شاپ، فست‌فود، هتل و کترینگ، از نیازسنجی و انتخاب تجهیزات شروع کنید و برنامهٔ تأمین و تحویل را با متراژ و بودجه بسنجید.</p><div class="actions">${anchor('/holding','معرفی هلدینگ','primary')}${anchor('/portfolio','رزومه و پروژه‌ها','glass')}</div></div>
 </div></section>`;
}

export function nationalHome(){
 return `<section class="ent-national-home" aria-labelledby="ent-national-home"><div class="wrap">
  <div><p class="ent-label">مشاوره در سراسر ایران</p><h2 id="ent-national-home">پروژهٔ شما در کدام استان است؟</h2><p>استان محل تجهیز را روی نقشه انتخاب کنید یا مستقیماً برآورد متراژ و بودجه را آغاز کنید.</p></div>
  <div class="actions">${anchor('/iran','نقشهٔ ۳۱ استان','primary')}${anchor('/estimate','برآورد راه‌اندازی')}</div>
 </div></section>`;
}
