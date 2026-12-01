import {seed,categories} from './catalog.4.4.1-mobile.js';
import {cities,divisions,slogan} from './enterprise-data.4.4.1-mobile.js';

const pages={
 '/':['تجهیزات آشپزخانه صنعتی تیوان',slogan+'؛ معرفی و تأمین تجهیزات رستوران، کافی‌شاپ، فست‌فود، هتل و کترینگ.','hero'],
 '/shop':['فروشگاه تجهیزات آشپزخانه صنعتی','جست‌وجو و مقایسه مدل‌های نمونه بر اساس کاربری، نوع اتصال، ظرفیت، عرض و قیمت نمونه.','vulcan'],
 '/studio':['استودیو طراحی آشپزخانه صنعتی','طرح اولیهٔ آشپزخانه و برآورد تجهیزات با انتخاب نوع کاربری، متراژ و بودجه.','project'],
 '/projects':['طرح‌های مفهومی تجهیزات آشپزخانه صنعتی','سناریوهای طراحی برای چیدمان تجهیزات رستوران، کافی‌شاپ، فست‌فود و قنادی.','project'],
 '/guide':['راهنمای خرید تجهیزات آشپزخانه صنعتی','نکات انتخاب خط پخت، ظرفیت برودت، چیدمان کافی‌شاپ و تجهیزات پیتزا.','ultra-cafe'],
 '/about':['درباره تیوان','معرفی و فروش تجهیزات پخت، برودت، آماده‌سازی و بخش‌های آشپزخانه صنعتی.','detail'],
 '/holding':['هلدینگ صنعتی تیوان','معرفی توانمندی‌های هلدینگ صنعتی تیوان، سابقهٔ همکاری دولتی و توسعهٔ بازار بخش خصوصی در ایران.','hero'],
 '/portfolio':['رزومه و همکاری سازمانی هلدینگ تیوان','معرفی سابقهٔ همکاری با ارگان‌های دولتی و مرور نمونه‌های مستقل چیدمان آشپزخانه.','project'],
 '/wholesale':['فروش عمده و همکاری تجاری تجهیزات آشپزخانه','مسیر ارزیابی خرید عمده، فروشندگی، تأمین پروژه و تجهیز مجموعه‌های چندشعبه‌ای.','ultra-wash'],
 '/iran':['مشاوره تجهیز آشپزخانه در ۳۱ استان ایران','انتخاب استان روی نقشه و دسترسی به راهنماهای متمایز تجهیز در شهرهای هدف.','project'],
 '/estimate':['برآورد هزینه راه‌اندازی آشپزخانه صنعتی','برآورد تجهیزات بر اساس بودجه، متراژ مفید و نوع کسب‌وکار با قیمت‌های نمونه.','project'],
 '/request':['درخواست مشاوره و پیش‌فاکتور تیوان','ثبت نیاز تجهیز، استان، ظرفیت، بودجه و اطلاعات تماس برای پیگیری در میز کار محلی.','hero'],
 '/catalog':['کاتالوگ دیجیتال هلدینگ تیوان','مرور ۱۵۳ مدل نمونه و دسته‌های تجهیزات همراه با جست‌وجوی مدل و نمای چاپی.','vulcan'],
 '/contact':['فرم آزمایشی فروشگاه تیوان','ثبت آزمایشی درخواست فروشگاه در مرورگر.','hero'],
 '/admin':['مدیریت فروشگاه تیوان','میز کار محلی محصول، قیمت نمونه و سفارش آزمایشی.'],
 '/crm':['میز کار CRM تیوان','مدیریت محلی درخواست‌ها، متقاضیان و فرصت‌های فروش.'],
 '/favorites':['علاقه‌مندی‌های تیوان','مرور کالاهای ذخیره‌شده در مرورگر.'],
 '/compare':['مقایسه تجهیزات تیوان','مقایسه ابعاد، ظرفیت و نوع اتصال تجهیزات.'],
 '/cart':['سبد خرید تیوان','مرور اقلام و سفارش نمونهٔ فروشگاه.']
};
const restricted=new Set(['/about','/contact','/request','/crm','/admin','/favorites','/cart','/compare']);
export const legacyRoutes=['shop','studio','projects','guide','about','contact','favorites','compare','cart','admin',...seed.map(p=>'product/'+p.id)];
const byProduct=new Map(seed.map(p=>[p.id,p]));

export function metadata(path){
 const [,group,slug]=path.split('/');
 const product=group==='product'?byProduct.get(slug):null;
 const division=group==='solutions'&&Object.hasOwn(divisions,slug)?divisions[slug]:null;
 const city=group==='cities'&&Object.hasOwn(cities,slug)?cities[slug]:null;
 let data=Object.hasOwn(pages,path)?pages[path]:['صفحه پیدا نشد','صفحهٔ درخواستی در تیوان موجود نیست.'];
 if(product)data=[product.name,product.description,product.id==='1'?'vulcan':product.image];
 if(division)data=['تجهیز '+division.name+' | '+division.subtitle,division.description,division.image];
 if(city)data=[city.title,city.intro+' '+city.brief,city.image];
 const [heading,description,photo='hero']=data;
 return {
  heading, title:path==='/'?heading+' | TIVAN V4 NATIONAL ENTERPRISE':heading+' | هلدینگ تیوان',
  description,photo,private:restricted.has(path)||(!Object.hasOwn(pages,path)&&!product&&!division&&!city),
  canonical:path==='/about'?'/holding':path,
  product,
  parent:division?['/holding','هلدینگ تیوان']:city?['/iran','مشاوره در سراسر ایران']:product?['/shop',categories[product.cat][0]]:null
 };
}
