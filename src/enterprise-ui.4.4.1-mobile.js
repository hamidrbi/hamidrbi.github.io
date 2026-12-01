import {presentation} from './presentation.4.4.1-mobile.js';
import {businesses,fa,money,normalize,numeric} from './catalog.4.4.1-mobile.js';
import {estimateSetup,leadStates,leadTypes,opportunityStages,provinces} from './enterprise-data.4.4.1-mobile.js';
import {encode,provinceCityLinks} from './enterprise.4.4.1-mobile.js';

const kinds={...businesses,hotel:'هتل'};
const decimal=value=>{
 const normalized=numeric(value??'').trim().replaceAll('٫','.');
 return /^\d+(?:\.\d+)?$/.test(normalized)?Number(normalized):NaN;
};
const optionList=(values,current)=>Object.entries(values).map(([key,label])=>`<option value="${key}"${key===current?' selected':''}>${label}</option>`).join('');
const dateLabel=date=>date?new Intl.DateTimeFormat('fa-IR-u-ca-persian',{dateStyle:'medium',timeZone:'Asia/Tehran'}).format(new Date(date.length===10?date+'T12:00:00Z':date)):'—';
const expandedAmount=value=>value==null?'':String(value/1e6);

async function api(){throw Error("Presentation mode");}
function setProvince(value){
 if(!Object.hasOwn(provinces,value))return;
 document.querySelector('#province-select').value=value;
 document.querySelector('#active-province').textContent=provinces[value];
 document.querySelector('#province-request').href='/request?province='+value;
 document.querySelector('#province-city').innerHTML=provinceCityLinks(value);
 document.querySelectorAll('[data-province]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.province===value)));
}
function setupMap(select){
 select.addEventListener('change',()=>setProvince(select.value));
 const svg=document.querySelector('.ent-map svg');
 svg.addEventListener('click',event=>setProvince(event.target.closest('[data-province]')?.dataset.province));
 svg.addEventListener('keydown',event=>{
  if(['Enter',' '].includes(event.key)&&event.target.matches('[data-province]')){
   event.preventDefault();setProvince(event.target.dataset.province);
  }
 });
}
function setupEstimator(form,getProducts){
 const inputQuery=new URLSearchParams(location.search);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const input=new FormData(form), kind=input.get('kind'), area=decimal(input.get('area')), budget=Math.round(decimal(input.get('budget'))*1e6);
  const result=estimateSetup(getProducts(),kind,area,budget), output=document.querySelector('#ent-estimate-result');
  if(!result){output.innerHTML='<h2>ورودی‌ها را بررسی کنید</h2><p>متراژ را بین ۸ تا ۱۰٬۰۰۰ متر مربع و بودجه را بین ۱ تا ۱٬۰۰۰٬۰۰۰ میلیون تومان وارد کنید.</p>';return;}
  const query=new URLSearchParams({type:'estimate',kind,area:String(area),budget:String(budget/1e6),items:result.items.map(p=>p.id).join(',')});
  for(const key of ['city','province'])if(inputQuery.has(key))query.set(key,inputQuery.get(key));
  output.innerHTML=`<h2>نتیجهٔ اولیه</h2><div class="ent-estimate-metrics">
   <div><small>تجهیزات پیشنهادی</small><strong>${money(result.equipment)}</strong></div>
   <div><small>ذخیرهٔ برنامه‌ریزی</small><strong>${money(result.reserve)}</strong></div>
   <div><small>مانده پس از ذخیره</small><strong>${money(result.remaining)}</strong></div></div>
   <p>سطح اشغال تجهیزات: ${fa(Math.round(result.used*100)/100)} از ${fa(Math.round(result.equipmentArea*100)/100)} متر مربع مفروض.</p>
   ${result.items.length?`<ul>${result.items.map(p=>`<li><a href="/product/${p.id}">${encode(p.name)}</a><span>${money(p.price)}</span></li>`).join('')}</ul>`:'<p>در این محدوده قلمی پیدا نشد. متراژ و بودجه را بازبینی کنید یا درخواست بررسی ثبت کنید.</p>'}
   <a class="btn primary" href="/request?${encode(query.toString())}">ثبت درخواست با این برآورد ↖</a>`;
 });
}
function setupRequest(form){
 let key=crypto.randomUUID();
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  const submit=form.querySelector('button[type=submit]'), status=form.querySelector('[role=status]');
  if(submit.disabled)return;
  if(presentation){
   status.textContent='این فرم نمایشی است. اطلاعات واردشده ارسال یا ذخیره نشد.';
   form.reset();status.focus();return;
  }
  const values=new FormData(form);
  const data={...Object.fromEntries(values),items:[...new Set(values.getAll('item'))],consent:values.has('consent'),key};
  delete data.item;
  submit.disabled=true;
  status.textContent='در حال ثبت درخواست…';
  try{
   const response=await api('/request','POST',data);
   status.innerHTML=`درخواست در میز کار محلی ثبت شد. کد پیگیری <bdi>${encode(response.id)}</bdi>`;
   form.reset();key=crypto.randomUUID();
  }catch(error){status.textContent=error.message==='Failed to fetch'?'ارتباط با سرور محلی برقرار نشد. دوباره تلاش کنید.':error.message;}
  finally{submit.disabled=false;status.focus();}
 });
}
function setupCatalog(input){
 const families=[...document.querySelectorAll('[data-family]')];
 const rows=families.flatMap(family=>[...family.querySelectorAll('[data-catalog-row]')]);
 input.addEventListener('input',()=>{
  const words=normalize(input.value).split(' ').filter(Boolean);
  let shown=0;
  for(const row of rows){
   const value=normalize(row.dataset.search);
   row.hidden=!words.every(word=>value.includes(word));
   if(!row.hidden)shown++;
  }
  families.forEach(family=>family.hidden=!family.querySelector('[data-catalog-row]:not([hidden])'));
  document.querySelector('#ent-catalog-count').textContent=fa(shown)+' مدل';
 });
 document.querySelector('#ent-print').addEventListener('click',()=>window.print());
}
const amountField=lead=>`<label>ارزش فرصت (میلیون تومان)<input name="amount" inputmode="decimal" maxlength="10" value="${expandedAmount(lead.amount)}"></label>`;
function leadCard(lead){
 const data=[kinds[lead.kind],provinces[lead.province],lead.city,lead.company].filter(Boolean).map(encode).join(' · ');
 return `<article class="ent-crm-card" data-record="${encode([lead.id,lead.name,lead.phone,lead.company,lead.city,provinces[lead.province],leadTypes[lead.type],lead.details,lead.note,lead.owner].join(' '))}" data-state="${lead.status}" data-stage="${lead.stage}">
  <div class="ent-crm-card-top"><div><p class="ent-label">${leadTypes[lead.type]}</p><h3>${encode(lead.name)}</h3><p>${data}</p></div>
  <div><bdi>${encode(lead.id)}</bdi><p>${dateLabel(lead.created)}</p><span class="ent-crm-pill">${leadStates[lead.status]}${lead.stage?' · '+opportunityStages[lead.stage]:''}</span></div></div>
  <div class="ent-crm-contact"><bdi>${encode(lead.phone)}</bdi>${lead.area?`<span>${fa(lead.area)} متر مربع</span>`:''}${lead.budget?`<span>${money(lead.budget)} بودجه</span>`:''}${lead.timeline?`<span>${encode(lead.timeline)}</span>`:''}${lead.followup?`<span>پیگیری: ${dateLabel(lead.followup)}</span>`:''}</div>
  <p class="ent-crm-brief">${encode(lead.details)}</p>
  ${lead.items.length?`<ul>${lead.items.map(p=>`<li><a href="/product/${p.id}">${encode(p.name)}</a></li>`).join('')}</ul>`:''}
  <details><summary>وضعیت، فرصت و یادداشت پیگیری</summary><form class="ent-form ent-crm-edit" data-lead-edit="${encode(lead.id)}">
   <div class="ent-form-grid"><label>وضعیت درخواست<select name="status">${optionList(leadStates,lead.status)}</select></label>
   <label>مرحله فرصت<select name="stage"><option value="">فرصت ایجاد نشده</option>${optionList(opportunityStages,lead.stage)}</select></label>
   ${amountField(lead)}<label>تاریخ پیگیری<input type="date" name="followup" value="${encode(lead.followup)}"></label>
   <label>مسئول پیگیری<input name="owner" maxlength="75" value="${encode(lead.owner)}"></label></div>
   <label>یادداشت داخلی<textarea name="note" rows="3" maxlength="1300">${encode(lead.note)}</textarea></label>
   <button class="btn primary" type="submit">ذخیره پیگیری</button></form></details></article>`;
}
function contactCard(person){
 return `<article class="ent-crm-card" data-record="${encode([person.name,person.company,person.city,person.phone,person.note].join(' '))}">
  <div class="ent-crm-card-top"><div><h3>${encode(person.name)}</h3><p>${[person.company,person.city].filter(Boolean).map(encode).join(' · ')}</p></div><div><bdi>${encode(person.phone)}</bdi><p>${fa(person.requests)} درخواست</p></div></div>
  <details><summary>ویرایش پرونده متقاضی</summary><form class="ent-form ent-crm-edit" data-contact-edit="${person.id}">
  <div class="ent-form-grid"><label>نام<input required name="name" maxlength="80" value="${encode(person.name)}"></label><label>شرکت<input name="company" maxlength="110" value="${encode(person.company)}"></label><label>شهر<input name="city" maxlength="70" value="${encode(person.city)}"></label></div>
  <label>یادداشت پرونده<textarea name="note" rows="3" maxlength="1300">${encode(person.note)}</textarea></label>
  <button type="submit" class="btn primary">ذخیره پرونده</button></form></details></article>`;
}
function setupCrm(root){
 let data, active='leads', search='', filter='';
 const tabs={leads:'درخواست‌ها',contacts:'متقاضیان',opportunities:'فرصت‌های فروش'};
 root.innerHTML=`<div class="ent-crm-metrics"></div><div class="ent-crm-bar">
 <div class="actions" role="group" aria-label="نمای میز کار">${Object.entries(tabs).map(([key,label])=>`<button type="button" class="btn outline" data-crm-tab="${key}" aria-pressed="${key===active}">${label}</button>`).join('')}</div>
 <a class="btn outline" href="/admin">مدیریت فروشگاه</a></div>
 <div class="ent-crm-controls"><label>جست‌وجو در میز کار<input type="search" id="crm-search" placeholder="نام، سازمان، شماره یا کد"></label><label id="crm-filter-label">وضعیت<select id="crm-filter"></select></label></div>
 <p id="crm-status" role="status" tabindex="-1"></p><div id="crm-list"></div>`;
 const list=root.querySelector('#crm-list'), status=root.querySelector('#crm-status'), select=root.querySelector('#crm-filter');
 const metrics=root.querySelector('.ent-crm-metrics');
 function applyFilter(){
  let visible=0;
  const words=normalize(search).split(' ').filter(Boolean);
  list.querySelectorAll('[data-record]').forEach(card=>{
   const value=normalize(card.dataset.record), property=active==='opportunities'?card.dataset.stage:card.dataset.state;
   card.hidden=(!words.every(word=>value.includes(word))||(filter&&property!==filter));
   if(!card.hidden)visible++;
  });
  const empty=list.querySelector('.ent-crm-empty');
  if(empty)empty.hidden=visible>0;
 }
 function display(){
  if(!data)return;
  const open=data.leads.filter(l=>l.status!=='closed');
  const opportunities=data.leads.filter(l=>l.stage);
  metrics.innerHTML=`<div><small>متقاضیان</small><strong>${fa(data.contacts.length)}</strong></div><div><small>درخواست‌های باز</small><strong>${fa(open.length)}</strong></div><div><small>فرصت‌های فروش</small><strong>${fa(opportunities.length)}</strong></div>`;
  root.querySelector('#crm-filter-label').hidden=active==='contacts';
  select.innerHTML='<option value="">همه وضعیت‌ها</option>'+optionList(active==='opportunities'?opportunityStages:leadStates,filter);
  list.innerHTML=(active==='contacts'?data.contacts.map(contactCard):(active==='opportunities'?opportunities:data.leads).map(leadCard)).join('')+'<p class="ent-crm-empty">موردی برای نمایش پیدا نشد.</p>';
  applyFilter();
 }
 async function load(){
  data=await api('/crm');
  display();
 }
 root.addEventListener('click',event=>{
  const tab=event.target.closest('[data-crm-tab]');
  if(!tab)return;
  active=tab.dataset.crmTab;filter='';
  root.querySelectorAll('[data-crm-tab]').forEach(button=>button.setAttribute('aria-pressed',String(button===tab)));
  display();
 });
 root.querySelector('#crm-search').addEventListener('input',event=>{search=event.target.value;applyFilter();});
 select.addEventListener('change',()=>{filter=select.value;applyFilter();});
 root.addEventListener('submit',async event=>{
  const form=event.target;
  if(!form.matches('[data-lead-edit],[data-contact-edit]'))return;
  event.preventDefault();
  const button=form.querySelector('button[type=submit]');
  if(button.disabled)return;
  button.disabled=true;
  try{
   const endpoint=form.dataset.leadEdit?'/crm/'+form.dataset.leadEdit:'/contact/'+form.dataset.contactEdit;
   await api(endpoint,'PATCH',Object.fromEntries(new FormData(form)));
   await load();
   status.textContent='تغییرات ذخیره شدند.';status.focus();
  }catch(error){status.textContent=error.message;}
  finally{button.disabled=false;}
 });
 load().catch(error=>{status.textContent=error.message;});
}

export function setupEnterprise(getProducts){
 const part=document.querySelector('#province-select,#ent-estimate-form,#ent-request-form,#ent-catalog-search,#ent-crm');
 if(!part)return;
 if(part.id==='province-select')setupMap(part);
 if(part.id==='ent-estimate-form')setupEstimator(part,getProducts);
 if(part.id==='ent-request-form')setupRequest(part);
 if(part.id==='ent-catalog-search')setupCatalog(part);
 if(!presentation&&part.id==='ent-crm')setupCrm(part);
}
