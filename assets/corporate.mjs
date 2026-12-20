document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(const stage of document.querySelectorAll('.scene-card,.portal-hero')){
 stage.addEventListener('pointermove',e=>{
  if(reduced||e.pointerType!=='mouse')return;
  const p=stage.getBoundingClientRect();
  stage.style.setProperty('--drift-x',((e.clientX-p.left)/p.width-.5)*14+'px');
  stage.style.setProperty('--drift-y',((e.clientY-p.top)/p.height-.5)*10+'px');
 });
 stage.addEventListener('pointerleave',()=>{stage.style.removeProperty('--drift-x');stage.style.removeProperty('--drift-y')});
}
const relief=document.querySelector('[data-relief]');
if(relief){
 const box=relief.closest('.relief-box');
 const btn=box.querySelector('[data-enable]');
 const tools=box.querySelector('.relief-tools');
 box.querySelector('[data-restore]').addEventListener('click',()=>{
  delete relief.dataset.loaded;btn.hidden=false;tools.hidden=true;btn.focus();
 });
 btn.addEventListener('click',async()=>{
  btn.disabled=true;btn.textContent='Загрузка высот…';
  try{
   if(!relief.querySelector('canvas')){const {setup}=await import('./relief.mjs');await setup(relief,relief.dataset.relief);}
   relief.dataset.loaded='true';btn.hidden=true;tools.hidden=false;relief.querySelector('canvas').focus()
  }catch{btn.textContent='Повторить загрузку 3D';return}
  finally{btn.disabled=false;}
  btn.textContent='Открыть 3D-рельеф';
 });
}
const brief=document.querySelector('#sector-brief');
if(brief){
 const pick=brief.elements.sector;
 const params=new URLSearchParams(location.search);
 const key=params.get('sector');
 if([...pick.options].some(o=>o.value===key))pick.value=key;
 const field=document.querySelector('#service-field'), service=brief.elements.service;
 const options=JSON.parse(document.querySelector('#service-options').textContent);
 function chooseService(wanted){
  const rows=Object.hasOwn(options,pick.value)?options[pick.value]:[];
  service.replaceChildren(new Option('Пока не выбрана',''),...rows.map(y=>new Option(y.name,y.id)));
  if(rows.some(x=>x.id===wanted))service.value=wanted;
  field.hidden=!rows.length;service.disabled=!rows.length;
 }
 chooseService(params.get('service'));
 pick.addEventListener('change',()=>chooseService(''));
 const out=document.querySelector('#brief-out'), result=document.querySelector('#brief-text'), status=document.querySelector('#brief-status');
 brief.addEventListener('submit',e=>{
  e.preventDefault();if(!brief.elements.goal.value.trim()){brief.elements.goal.focus();status.textContent='Опишите задачу перед подготовкой черновика.';return}
  result.value=['Запрос VALTENOR', 'Направление: '+pick.selectedOptions[0].textContent,
    service.value&&'Услуга: '+service.selectedOptions[0].textContent,
    brief.elements.place.value.trim()&&'Место: '+brief.elements.place.value.trim(),
    brief.elements.time.value.trim()&&'Срок: '+brief.elements.time.value.trim(),
    'Задача: '+brief.elements.goal.value.trim()].filter(Boolean).join('\n');
  out.hidden=false;status.textContent='Черновик готов. Он не был отправлен.';result.focus();
 });
 document.querySelector('#brief-copy').onclick=async()=>{try{await navigator.clipboard.writeText(result.value);status.textContent='Черновик скопирован.'}catch{result.select();status.textContent='Выделено для ручного копирования.'}};
}
const review=document.querySelector('#review-form');
if(review){
 const out=document.querySelector('#review-out'),field=document.querySelector('#review-text'),status=document.querySelector('#review-status');
 review.addEventListener('submit',e=>{
  e.preventDefault();
  const message=review.elements.review.value.trim();
  if(!message){status.textContent='Напишите несколько слов об опыте.';review.elements.review.focus();return}
  field.value='Отзыв о VALTENOR\nНаправление: '+review.elements.sector.value+'\n\n'+message;
  out.hidden=false;status.textContent='Черновик готов. Он не отправлен и не опубликован.';field.focus();
 });
 document.querySelector('#review-copy').onclick=async()=>{try{await navigator.clipboard.writeText(field.value);status.textContent='Отзыв скопирован.'}catch{field.select();status.textContent='Текст выделен. Его можно скопировать вручную.'}};
}
