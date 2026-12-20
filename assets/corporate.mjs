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
const mapHost=document.querySelector('.route-map');
if(mapHost){
 const loadLeaflet=()=>window.L?Promise.resolve(window.L):new Promise((resolve,reject)=>{
  const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/vendor/leaflet.css';document.head.append(css);
  const js=document.createElement('script');js.src='/assets/vendor/leaflet.js';js.onload=()=>resolve(window.L);js.onerror=reject;document.head.append(js);
 });
 const draw=async()=>{
  try{
   const L=await loadLeaflet(), stops=JSON.parse(mapHost.dataset.points), points=stops.map(s=>s.p);
   const accent=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#dfe9bb';
   const touch=matchMedia('(pointer:coarse)').matches;
   mapHost.replaceChildren();
   const map=L.map(mapHost,{scrollWheelZoom:false,dragging:!touch,tap:false});
   map.attributionControl.setPrefix(false);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
   L.polyline(points,{color:'#101713',weight:6,opacity:.35,interactive:false}).addTo(map);
   L.polyline(points,{color:accent,weight:3,dashArray:'2 9',lineCap:'round',interactive:false}).addTo(map);
   const markers=stops.map(s=>L.marker(s.p,{title:s.n,alt:s.n,riseOnHover:true}).addTo(map));
   // Places a few km apart can overlap at a wide zoom: nudge later pins sideways so every number stays readable,
   // and put each Russian label on the side that is free of other pins.
   const layout=()=>{
    const placed=[];
    markers.forEach(m=>{
     const at=map.latLngToContainerPoint(m.getLatLng());let dx=0;
     while(placed.some(p=>Math.hypot(p.x-(at.x+dx),p.y-at.y)<30))dx+=32;
     placed.push({x:at.x+dx,y:at.y,dx});
    });
    const width=mapHost.clientWidth;
    markers.forEach((m,i)=>{
     const me=placed[i];
     const busyRight=placed.some((p,j)=>j!==i&&p.x>me.x&&p.x-me.x<170&&Math.abs(p.y-me.y)<26)||me.x>width-150;
     const side=busyRight?'left':'right';
     m.unbindTooltip();
     m.setIcon(L.divIcon({className:'stop-pin',html:'<span>'+(i+1)+'</span>',iconSize:[30,30],iconAnchor:[15-me.dx,15],tooltipAnchor:[me.dx+(side==='right'?17:-17),0]}));
     m.bindTooltip(stops[i].n,{permanent:true,direction:side,className:'stop-label',interactive:false});
    });
   };
   map.on('zoomend',layout);
   map.fitBounds(L.latLngBounds(points),{padding:[56,56],maxZoom:14,animate:false});
   layout();
  }catch{
   const p=document.createElement('p');p.className='map-fallback';p.textContent='Не удалось загрузить карту. Откройте маршрут в Google Картах.';mapHost.replaceChildren(p);
  }
 };
 if('IntersectionObserver' in window){const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();draw()}},{rootMargin:'400px 0px'});io.observe(mapHost)}else draw();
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
