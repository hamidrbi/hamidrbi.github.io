import {setupLiveFire} from './live-fire.4.4.1-mobile.js';
import {enterpriseHome,nationalHome} from './enterprise.4.4.1-mobile.js';
import {guides} from './guides.4.4.1-mobile.js';
import {activities,marketSections,departmentSections,arrivals,packages,budgetSection,gallery,photography,setupUltra} from './ultra.4.4.1-mobile.js';
import {categoryImages} from './commerce.4.4.1-mobile.js';
import {categories, fa} from './catalog.4.4.1-mobile.js';

const arrow = '<span aria-hidden="true">↖</span>';
const photo = (name, alt, width, height, eager = false) => `<img src="/assets/${name}.webp" alt="${alt}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const cta = (href, text, style = 'primary') => `<a href="${href}" class="btn ${style}">${text}${arrow}</a>`;
const heroCta = (href, text, style = 'primary') => `<a href="${href}" class="btn ${style}"><span>${text}</span><span class="hero-desktop-arrow" aria-hidden="true">↖</span><svg class="hero-mobile-arrow" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg></a>`;
const label = text => `<p class="v2-label">${text}</p>`;
const title = (id, text) => `<h2 id="${id}" class="v2-title">${text}</h2>`;
const catalogImage = index => photo(categoryImages[index], '', 351, 440);
const featured = [
 ['1', 'vulcan', 'VULCAN 06', 'فر ترکیبی ولکان', 'شش سینی برای پخت با بخار و هوای داغ.', 764, 508],
 ['4', 'cat-1', 'POLAR 1200', 'یخچال ایستاده پلار', 'فضای برودتی برای ذخیره‌سازی مواد اولیه.', 351, 439],
 ['16', 'cat-5', 'CREMA 02', 'اسپرسوساز کرما', 'دو گروپ برای سرو هم‌زمان در بار قهوه.', 350, 440]
];
const solutions = [
 ['رستوران', 'از دریافت مواد تا سرو', 'یک خط پخت پیوسته با ایستگاه آماده‌سازی و مسیر جداگانه برای برگشت ظروف.', [0,4,6]],
 ['فست‌فود', 'آماده برای ساعت اوج', 'جانمایی سرخ‌کن، خط گرم و نگهداری سرد با تمرکز بر رفت‌وآمد کمتر بین ایستگاه‌ها.', [3,4,1]],
 ['کافی‌شاپ', 'هر ابزار در دسترس باریستا', 'چیدمان بار حول اسپرسوساز، آماده‌سازی و فضای دسترسی به مواد سرد.', [5,2,1]],
 ['آشپزخانه مرکزی', 'برنامه‌ریزی برای تولید حجمی', 'هماهنگی ظرفیت پخت و برودت با گردش مواد و برنامهٔ شست‌وشو.', [0,1,6]]
];

export function home(info,products) {
 return `<div class="v2-home ultra-home">
 <section class="v2-hero v2-dark" aria-labelledby="tivan-title">
   <div class="v2-hero-photo" data-drift><picture><source media="(max-width:760px)" srcset="/assets/hero-mobile.webp" width="695" height="1024">${photo('hero','نمای مفهومی خط پخت و هود استیل در آشپزخانه صنعتی',1536,1024,true)}</picture><div class="cinema-fire-layer" data-live-fire-layer aria-hidden="true"></div></div><a class="cinema-scroll-cue" href="#tivan-title" aria-label="پیمایش به معرفی تیوان"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m-5-5 5 5 5-5"/></svg></a>
   <div class="wrap v2-hero-inner">
     <div class="v2-hero-copy">${label('تجهیزات آشپزخانه صنعتی تیوان')}<h1 id="tivan-title" tabindex="-1">تجربه پروژه‌های بزرگ،<br><span class="ent-slogan-clause">برای کسب‌وکارهای سراسر ایران</span></h1><p>هلدینگ صنعتی تیوان، از معرفی و انتخاب تجهیزات تا بررسی چیدمان و تأمین آشپزخانهٔ حرفه‌ای.</p>
     <div class="actions hero-actions">${heroCta('/shop','دیدن تجهیزات')}${heroCta('/studio','طراحی چیدمان','glass')}${heroCta('/request','تماس و مشاوره','glass')}</div></div>
     <div class="v2-hero-foot"><a href="#tivan-intro"><span aria-hidden="true">↓</span> کشف تیوان</a><small>تصویر مفهومی آشپزخانه صنعتی</small></div>
   </div>
 </section>
 <section class="v2-index" aria-label="دسترسی سریع به بخش‌های اصلی"><nav class="wrap" aria-label="راهنمای صفحه اصلی"><a href="#equipment">دسته‌بندی‌ها</a><a href="#tivan-feature">محصولات شاخص</a><a href="#market-cafe">حوزه‌های تخصصی</a><a href="#pack-cafe">پکیج‌ها</a><a href="#tivan-projects">پروژه‌های نمونه</a><a href="#tivan-studio"><bdi>Kitchen Studio</bdi></a></nav></section>
 <section class="wrap v2-pad v2-intro" id="tivan-intro" aria-labelledby="intro-title">
   <div>${label('دربارهٔ تیوان')}${title('intro-title','هر آشپزخانه،<br>یک جریان کار.')}</div>
   <div class="v2-intro-copy"><p>تیوان تجهیزات آشپزخانه صنعتی را معرفی و عرضه می‌کند. از یک دستگاه برای تکمیل خط موجود تا انتخاب تجهیزات برای یک فضای تازه، ظرفیت، ابعاد و نیاز تأسیساتی کنار هم بررسی می‌شوند.</p>${cta('/about','آشنایی با تیوان','outline')}</div>
 </section>
 ${enterpriseHome()}
 ${activities(products)}
 <section class="v2-catalog v2-pad" id="equipment" aria-labelledby="equipment-title"><div class="wrap">
   <div class="v2-section-head"><div>${label('دسته‌بندی تجهیزات')}${title('equipment-title','برای هر ایستگاه کاری')}</div>${cta('/shop','کاتالوگ کامل','outline')}</div>
   <div class="v2-category-grid">${[5,4,3,10].map(i=>`<a class="v2-category" href="/shop?cat=${i}">${catalogImage(i)}<span>${categories[i][0]}${arrow}</span></a>`).join('')}</div>
   <div class="v2-category-links">${categories.map((_,i)=>i).filter(i=>![5,4,3,10].includes(i)).map(i=>`<a href="/shop?cat=${i}">${categories[i][0]}${arrow}</a>`).join('')}</div>
 </div></section>
 ${marketSections(products)}
 ${departmentSections()}
 <section class="v2-feature v2-dark" id="tivan-feature" aria-labelledby="feature-title"><div class="wrap v2-feature-inner">
   <div class="v2-feature-copy">${label('محصول شاخص · مدل نمونه')}<bdi class="v2-model">VULCAN / 06</bdi>${title('feature-title','بخار و حرارت،<br>در یک محفظه.')}<p>فر ترکیبی شش‌سینی برای آشپزخانه‌ای که به هر دو شیوهٔ پخت با بخار و هوای داغ نیاز دارد.</p><dl class="v2-feature-facts" aria-label="مشخصات نمونه"><div><dt>ظرفیت</dt><dd>۶ سینی</dd></div><div><dt>توان نمونه</dt><dd>۱۰٫۸ کیلووات</dd></div></dl>${cta('/product/1','جزئیات فر ولکان','glass')}</div>
   <figure class="v2-feature-visual" data-reveal>${photo('vulcan','تصویر نمونه فر ترکیبی استیل با محفظهٔ روشن',764,508)}<figcaption>تصویر مفهومی محصول</figcaption></figure>
 </div></section>
 ${arrivals(products)}
 <section class="wrap v2-pad v2-selection" aria-labelledby="selection-title">
   <div class="v2-section-head"><div>${label('منتخب کاتالوگ نمونه')}${title('selection-title','سه دستگاه، سه نقش')}</div>${cta('/compare','ابزار مقایسه','outline')}</div>
   <div class="v2-lineup">${featured.map(([id,image,model,name,desc,width,height])=>`<a href="/product/${id}" class="v2-lineup-item"><div class="v2-lineup-photo">${photo(image,'',width,height)}</div><div class="v2-lineup-copy"><bdi>${model}</bdi><h3>${name}</h3><p>${desc}</p></div>${arrow}</a>`).join('')}</div>
 </section>
 <section class="v2-material v2-dark" aria-labelledby="material-title">
   <div class="v2-material-photo" data-drift>${photo('detail','نمای مفهومی ولوم‌های فلزی و استیل برس‌خورده',764,508)}</div>
   <div class="wrap v2-material-inner"><div>${label('کیفیت ساخت')}${title('material-title','جزئیات، زیر دست.')}<p>در زمان انتخاب، اتصال قطعات، دسترسی برای نظافت و کیفیت سطح را بررسی کنید. این جزئیات در استفادهٔ روزانه اهمیت دارند.</p></div><small>نمای مفهومی جزئیات بدنه</small></div>
 </section>
 <section class="wrap v2-pad v2-engineering" aria-labelledby="engineering-title">
   <div>${label('خدمات مهندسی')}${title('engineering-title','طرح یک شیفت کاری')}<p>منو، تعداد سرو، فضای موجود و انشعاب‌ها نقطهٔ شروع انتخاب تجهیزات‌اند.</p>${cta('/contact','درخواست بررسی نیاز','outline')}</div>
   <dl class="v2-services"><div><dt>جانمایی خط تولید</dt><dd>مسیر آماده‌سازی، پخت، سرو و شست‌وشو را روی پلان اولیه دنبال کنید.</dd></div><div><dt>ساخت سفارشی استیل</dt><dd>ابعاد میز، سینک و قفسه را با محل نصب و فضای دسترسی تطبیق دهید.</dd></div><div><dt>برنامه‌ریزی تأمین و نصب</dt><dd>پیش از انتخاب نهایی، نیاز برق و گاز، تهویه و مسیر ورود دستگاه را کنترل کنید.</dd></div></dl>
 </section>
 <section class="v2-solutions v2-pad" id="tivan-solutions" aria-labelledby="solutions-title"><div class="wrap">
   ${label('پیشنهادهای تجهیز کسب‌وکار')}${title('solutions-title','تجهیزات پیشنهادی برای منوی شما')}
   <div class="v2-solution-list">${solutions.map(([type,heading,desc,ids],index)=>`<details ${index===0?'open':''}><summary><span>${type}</span><span class="v2-toggle" aria-hidden="true"></span></summary><div class="v2-solution-body"><div><h3>${heading}</h3><p>${desc}</p></div><div class="v2-solution-links">${ids.map(i=>cta('/shop?cat='+i,categories[i][0],'outline')).join('')}</div></div></details>`).join('')}</div>
 </div></section>
 ${packages(products)}
 <section class="v2-studio v2-dark v2-pad" id="tivan-studio" aria-labelledby="studio-title"><div class="wrap v2-studio-inner">
   <div>${label('<bdi>Kitchen Studio</bdi>')}${title('studio-title','پیش از خرید،<br>چیدمان را بسنجید.')}<p>نوع آشپزخانه، متراژ و بودجه را وارد کنید. پیشنهاد تجهیزات را ببینید و جای آن‌ها را روی پلان دوبعدی تغییر دهید.</p>${cta('/studio','باز کردن استودیو')}</div>
   <figure class="v2-plan" aria-label="نقشه شماتیک نمونه با چهار ایستگاه کاری"><div class="v2-plan-sheet" aria-hidden="true"><span>خط گرم</span><span>آماده‌سازی</span><span>برودت</span><span>شست‌وشو</span></div><figcaption>نمونهٔ شماتیک پلان اولیه</figcaption></figure>
 </div></section>
 ${budgetSection()}
 ${gallery()}
 ${photography()}
 <section class="wrap v2-pad v2-process" aria-labelledby="process-title">
   ${label('مراحل اجرا')}${title('process-title','از نیازسنجی تا تحویل')}
   <ol>${[
    ['نیازسنجی','منو، حجم سرو و محدودیت فضا را مشخص کنید.'],
    ['چیدمان اولیه','ارتباط ایستگاه‌ها و فضای عبور را روی پلان بررسی کنید.'],
    ['انتخاب تجهیزات','ظرفیت، ابعاد نصب و حدود بودجه را کنار هم بگذارید.'],
    ['هماهنگی تحویل','زمان تأمین و پیش‌نیازهای نصب را در پیش‌فاکتور روشن کنید.']
   ].map(([heading,desc],i)=>`<li><span>${fa(i+1)}</span><h3>${heading}</h3><p>${desc}</p></li>`).join('')}</ol>
 </section>
 <section class="v2-aftercare" aria-labelledby="aftercare-title"><div class="wrap v2-aftercare-inner">
   <div>${label('هماهنگی نصب و پشتیبانی')}${title('aftercare-title','برای روزهای بعد از نصب')}<p>شرایط خدمات را برای همان مدل، پیش از ثبت سفارش، کتبی بررسی کنید.</p>${cta('/contact','سؤال دربارهٔ خدمات','outline')}</div>
   <ul class="v2-aftercare-checklist"><li><b>نصب</b><span>ابعاد ورودی، محل انشعاب و شرایط تحویل</span></li><li><b>گارانتی</b><span>مدت و محدودهٔ پوشش دستگاه</span></li><li><b>قطعات</b><span>امکان تأمین قطعات مصرفی و یدکی</span></li><li><b>سرویس</b><span>دوره‌های نگهداری و مسیر پیگیری</span></li></ul>
 </div></section>
 <section class="v2-guide v2-pad" aria-labelledby="guide-title"><div class="wrap">
   <div class="v2-section-head"><div>${label('مجله تخصصی و راهنمای خرید')}${title('guide-title','پیش از انتخاب، بررسی کنید.')}</div>${cta('/guide','راهنمای کامل','outline')}</div>
   <div class="v2-guide-list">${guides.map(guide=>`<article><h3><a href="/guide#${guide.id}">${guide.title}</a></h3><p>${guide.intro}</p><a class="ultra-story-link" href="/guide#${guide.id}">خواندن راهنما <span aria-hidden="true">↖</span></a></article>`).join('')}</div>
 </div></section>
 <section class="wrap v2-pad v2-faq" aria-labelledby="faq-title">
   <div>${label('پرسش‌های متداول')}${title('faq-title','پیش از سفارش')}</div>
   <div class="v2-faq-list">${[
    ['آیا قیمت و موجودی کاتالوگ قطعی است؟','قیمت و موجودی در این نسخه نمونه است. برای خرید، قیمت، زمان تحویل و شرایط خدمات همان مدل را در پیش‌فاکتور بررسی کنید.'],
    ['برای شروع مشاوره چه اطلاعاتی نیاز است؟','منو، تعداد سرو در ساعت اوج، ابعاد فضا، محل انشعاب‌ها و حدود بودجه را آماده کنید.'],
    info.at(-1)
   ].map(([question,answer])=>`<details><summary>${question}<span class="v2-toggle" aria-hidden="true"></span></summary><p>${answer}</p></details>`).join('')}</div>
 </section>
 ${nationalHome()}
 <section class="v2-consult v2-dark" aria-labelledby="consult-title"><div class="wrap">
   <div>${label('مشاوره تجهیز آشپزخانه')}${title('consult-title','برای فضای شما<br>چه تجهیزاتی لازم است؟')}<p>نوع کار، ظرفیت و ابعاد را در فرم مشاوره ثبت کنید. فرم این نسخه آزمایشی است و درخواست را در همین مرورگر ذخیره می‌کند.</p></div><div class="actions ultra-contact-actions">${cta('/request','درخواست مشاوره تخصصی')}${cta('/contact','فرم آزمایشی فروشگاه','glass')}<button class="btn glass" type="button" data-act="group-open">فهرست استعلام گروهی</button>${cta('/shop','انتخاب از کاتالوگ','glass')}</div>
 </div></section>
 </div>`;
}

export function setupHome() {
 setupUltra();
 setupMobileCinema();
 setupLiveFire();
 const motion = matchMedia('(prefers-reduced-motion: no-preference)');
 const wide = matchMedia('(min-width: 761px)');
 const elements = [...document.querySelectorAll('[data-drift]')];
 let pending = false;

 function update() {
  pending = false;
  if (!motion.matches || !wide.matches) {
   for (const layer of elements) layer.style.setProperty('--drift', '0px');
   return;
  }
  const visible = elements.map(layer=>({layer, bounds:layer.parentElement.getBoundingClientRect()}))
   .filter(({bounds})=>bounds.bottom>0 && bounds.top<innerHeight);
  for (const {layer,bounds} of visible) {
   const offset=Math.max(-20,Math.min(44,-bounds.top*.085));
   layer.style.setProperty('--drift',offset+'px');
  }
 }

 function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(update);
 }

 addEventListener('scroll',()=>{if(motion.matches&&wide.matches)schedule();},{passive:true});
 addEventListener('resize', schedule, {passive:true});
 motion.addEventListener('change', schedule);
 schedule();

 if (!motion.matches || !('IntersectionObserver' in window)) return;
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   entry.target.classList.add('v2-in-frame');
   observer.unobserve(entry.target);
  }
 }, {threshold:.25});
 document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
}

function setupMobileCinema() {
 const hero = document.querySelector('.v2-hero');
 const copy = hero.querySelector('.v2-hero-copy');
 const header = document.querySelector('#header');
 const notice = document.querySelector('.presentation-notice');
 const preference = matchMedia('(max-width: 760px) and (prefers-reduced-motion: no-preference)');
 const pieces = [copy.querySelector('h1'), ...copy.querySelectorAll('p:not(.v2-label), .hero-actions')];
 let frame = 0;
 let observer;

 function draw() {
  frame = 0;
  if (!preference.matches) return;
  const {top, bottom} = hero.getBoundingClientRect();
  const viewport = document.documentElement.clientHeight;
  const opening = top > Math.max(0, header.offsetHeight + (notice?.offsetHeight ?? 0) - 24);
  document.body.classList.toggle('cinema-opening-view', opening);
  if (bottom <= 0) return;
  const copyTop = copy.getBoundingClientRect().top;

  const lead = (viewport - copyTop - 12) / Math.min(190, viewport * .28);
  const clamp = value => Math.min(1, Math.max(0, value));
  const progress = clamp(lead);
  hero.style.setProperty('--cinema-shade', clamp(lead * .9));
  copy.style.setProperty('--cinema-label', progress);
  pieces.forEach((element, index) => {
   const value = clamp(lead - index * .29);
   element.style.setProperty('--cinema-opacity', value);
   element.style.setProperty('--cinema-offset', (1 - value) * 22 + 'px');
  });
 }

 function schedule() {
  if (!frame) frame = requestAnimationFrame(draw);
 }

 function measure() {
  const chromeHeight = header.offsetHeight + (notice?.offsetHeight ?? 0);
  hero.style.setProperty('--cinema-chrome', chromeHeight + 'px');
  schedule();
 }

 function sync() {
  observer?.disconnect();
  removeEventListener('scroll', schedule);
  removeEventListener('resize', measure);
  cancelAnimationFrame(frame);
  frame = 0;
  hero.classList.toggle('cinema-on', preference.matches);
  if (!preference.matches) {
   document.body.classList.remove('cinema-opening-view');
   return;
  }
  observer = new ResizeObserver(measure);
  observer.observe(header);
  if (notice) observer.observe(notice);
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', measure, {passive:true});
  measure();
 }
 if (!('ResizeObserver' in window) || !CSS.supports('position', 'sticky')) return;
 preference.addEventListener('change', sync);
 sync();
}
