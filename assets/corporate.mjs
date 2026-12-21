document.documentElement.classList.add('js');
const T=JSON.parse(document.getElementById('i18n')?.textContent||'{}');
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
const gallery=document.querySelector('.feature-scene');
if(gallery){
 const view=gallery.querySelector('.place-view');
 const photos=[...view.querySelectorAll('.place-photo')];
 const choices=[...gallery.querySelectorAll('.place-choice')];
 const toggle=gallery.querySelector('.place-toggle');
 const mapHost=gallery.querySelector('.route-map');
 const stops=JSON.parse(mapHost.dataset.points);
 let current=0, start=null, mapStarted=false;
 function showMap(open){
  mapHost.hidden=!open;
  view.hidden=open;
  gallery.querySelector('.map-note').hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.firstElementChild.hidden=open;
  toggle.lastElementChild.hidden=!open;
  if(open&&!mapStarted){
   mapStarted=true;
   draw();
  }
 }
 function select(index,instant=false){
  if(view.hidden)showMap(false);
  current=(index+photos.length)%photos.length;
  view.classList.toggle('instant',instant);
  photos.forEach((photo,i)=>{
   photo.setAttribute('aria-hidden',String(i!==current));
   choices[i].setAttribute('aria-pressed',String(i===current));
  });
  view.querySelector('.place-count span').textContent=String(current+1).padStart(2,'0');
  view.querySelector('.place-name').textContent=stops[choices[current].dataset.stop].n;
 }
 toggle.addEventListener('click',()=>showMap(mapHost.hidden));
 choices.forEach((button,i)=>button.addEventListener('click',e=>select(i,e.detail===0)));
 for(const button of view.querySelectorAll('[data-step]')){
  button.addEventListener('click',e=>select(current+Number(button.dataset.step),e.detail===0));
 }
 gallery.addEventListener('keydown',e=>{
  if(view.hidden||e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  select(current+(e.key==='ArrowRight'?1:-1),true);
  if(e.target.closest('.place-choice'))choices[current].focus({preventScroll:true});
 });
 view.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
  view.setPointerCapture(e.pointerId);
  start={id:e.pointerId,x:e.clientX,y:e.clientY};
 });
 view.addEventListener('pointerup',e=>{
  if(start?.id!==e.pointerId)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;
  start=null;
  if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.5)select(current+(dx<0?1:-1));
 });
 view.addEventListener('lostpointercapture',()=>{start=null});

 const loadLeaflet=()=>window.L?Promise.resolve(window.L):new Promise((resolve,reject)=>{
  const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/vendor/leaflet.css';document.head.append(css);
  const js=document.createElement('script');js.src='/assets/vendor/leaflet.js';js.onload=()=>resolve(window.L);js.onerror=reject;document.head.append(js);
 });
 const draw=async()=>{
  try{
   const L=await loadLeaflet(), points=stops.map(s=>s.p);
   const accent=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#dfe9bb';
   const touch=matchMedia('(pointer:coarse)').matches;
   mapHost.replaceChildren();
   const map=L.map(mapHost,{scrollWheelZoom:false,dragging:!touch,tap:false,zoomControl:false});
   L.control.zoom({zoomInTitle:T.zoomIn,zoomOutTitle:T.zoomOut}).addTo(map);
   map.attributionControl.setPrefix(false);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
   L.polyline(points,{color:'#101713',weight:6,opacity:.35,interactive:false}).addTo(map);
   L.polyline(points,{color:accent,weight:3,dashArray:'2 9',lineCap:'round',interactive:false}).addTo(map);
   const markers=stops.map((s,i)=>L.marker(s.p,{title:s.n,alt:s.n,riseOnHover:true,icon:L.divIcon()})
    .on('click',()=>{
     select(choices.findIndex(button=>Number(button.dataset.stop)===i));
     toggle.focus({preventScroll:true});
    }).addTo(map));
   // Places a few km apart can overlap at a wide zoom: nudge later pins sideways so every number stays readable,
   // and put each Russian label on the side that is free of other pins.
   const layout=()=>{
    const placed=[];
    markers.forEach(m=>{
     const at=map.latLngToContainerPoint(m.getLatLng());let dx=0;
     while(placed.some(p=>Math.hypot(p.x-(at.x+dx),p.y-at.y)<30))dx+=32;
     placed.push({x:at.x+dx,y:at.y,dx});
    });
    // Try right, left, top, bottom; keep the first spot that covers no pin, no earlier label and stays inside the map.
    const W=mapHost.clientWidth,H=mapHost.clientHeight,labels=[];
    const pinBox=p=>[p.x-16,p.y-16,p.x+16,p.y+16];
    const overlap=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
    markers.forEach((m,i)=>{
     const me=placed[i],w=stops[i].n.length*7.4+20,h=24;
     const options={
      right:{box:[me.x+20,me.y-h/2,me.x+20+w,me.y+h/2],anchor:[me.dx+17,0]},
      left:{box:[me.x-20-w,me.y-h/2,me.x-20,me.y+h/2],anchor:[me.dx-17,0]},
      top:{box:[me.x-w/2,me.y-22-h,me.x+w/2,me.y-22],anchor:[me.dx,-17]},
      bottom:{box:[me.x-w/2,me.y+22,me.x+w/2,me.y+22+h],anchor:[me.dx,17]}
     };
     const cost=box=>placed.reduce((s,p,j)=>s+(j===i?0:overlap(box,pinBox(p))*4),0)+labels.reduce((s,l)=>s+overlap(box,l)*2,0)
      +(w*h-overlap(box,[4,4,W-4,H-4]));
     let side='right',best=Infinity;
     for(const [name,o] of Object.entries(options)){const c=cost(o.box);if(c<best-.5){best=c;side=name}}
     labels.push(options[side].box);
     m.unbindTooltip();
     m.setIcon(L.divIcon({className:'stop-pin',html:'<span>'+(i+1)+'</span>',iconSize:[30,30],iconAnchor:[15-me.dx,15],tooltipAnchor:options[side].anchor}));
     m.bindTooltip(stops[i].n,{permanent:true,direction:side,className:'stop-label',interactive:false});
    });
   };
   map.on('zoomend',layout);
   const fit=()=>{
    if(mapHost.hidden)return;
    map.invalidateSize({animate:false});
    map.fitBounds(L.latLngBounds(points),{paddingTopLeft:[48,72],paddingBottomRight:[48,42],maxZoom:14,animate:false});
    layout();
   };
   fit();
   if('ResizeObserver' in window)new ResizeObserver(fit).observe(mapHost);
  }catch{
   const p=document.createElement('p');p.className='map-fallback';p.textContent=T.mapFailed;mapHost.replaceChildren(p);
  }
 };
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
  service.replaceChildren(new Option(T.notChosen,''),...rows.map(y=>new Option(y.name,y.id)));
  if(rows.some(x=>x.id===wanted))service.value=wanted;
  field.hidden=!rows.length;service.disabled=!rows.length;
 }
 chooseService(params.get('service'));
 // Answers carried over from a quick request on another page.
 for(const k of ['time','goal']){const v=params.get(k);if(v)brief.elements[k].value=v.slice(0,1000)}
 pick.addEventListener('change',()=>chooseService(''));
 const out=document.querySelector('#brief-out'), result=document.querySelector('#brief-text'), status=document.querySelector('#brief-status');
 brief.addEventListener('submit',e=>{
  e.preventDefault();if(!brief.elements.goal.value.trim()){brief.elements.goal.focus();status.textContent=T.describeTask;return}
  result.value=[T.bRequest, T.bSector+pick.selectedOptions[0].textContent,
    service.value&&T.bService+service.selectedOptions[0].textContent,
    brief.elements.place.value.trim()&&T.bPlace+brief.elements.place.value.trim(),
    brief.elements.time.value.trim()&&T.bTime+brief.elements.time.value.trim(),
    T.bTask+brief.elements.goal.value.trim()].filter(Boolean).join('\n');
  out.hidden=false;status.textContent=T.draftReady;result.focus();
 });
 document.querySelector('#brief-copy').onclick=async()=>{try{await navigator.clipboard.writeText(result.value);status.textContent=T.draftCopied}catch{result.select();status.textContent=T.selectedForCopy}};
}
// Quick request: the hint in the text box writes out an example for the chosen area, one letter at a time.
const composer=document.querySelector('.composer');
if(composer){
 const note=composer.elements.goal, examples=JSON.parse(note.dataset.examples), ids=Object.keys(examples);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let k=0,timer=0;
 const chosen=()=>{const v=composer.elements.sector?.value;return Object.hasOwn(examples,v)?v:''};
 const current=()=>examples[chosen()||ids[k]];
 const write=(text,i=0)=>{
  clearTimeout(timer);
  if(still||note.value||document.activeElement===note){note.placeholder=text;return}
  note.placeholder=text.slice(0,i);
  if(i<text.length)timer=setTimeout(()=>write(text,i+1),28+Math.random()*36);
  else if(!chosen()&&ids.length>1)timer=setTimeout(()=>{k=(k+1)%ids.length;write(current())},2600);
 };
 new IntersectionObserver((entries,o)=>{if(entries[0].isIntersecting){o.disconnect();write(current())}}).observe(composer);
 composer.addEventListener('change',e=>{if(e.target.name==='sector')write(current())});
 note.addEventListener('focus',()=>{clearTimeout(timer);note.placeholder=current()});
 note.addEventListener('blur',()=>{if(!note.value)write(current())});
}
const review=document.querySelector('#review-form');
if(review){
 const out=document.querySelector('#review-out'),field=document.querySelector('#review-text'),status=document.querySelector('#review-status');
 review.addEventListener('submit',e=>{
  e.preventDefault();
  const message=review.elements.review.value.trim();
  if(!message){status.textContent=T.fewWords;review.elements.review.focus();return}
  field.value=T.reviewHead+'\n'+T.bSector+review.elements.sector.value+'\n\n'+message;
  out.hidden=false;status.textContent=T.reviewReady;field.focus();
 });
 document.querySelector('#review-copy').onclick=async()=>{try{await navigator.clipboard.writeText(field.value);status.textContent=T.reviewCopied}catch{field.select();status.textContent=T.reviewSelected}};
}

// About: the six areas as tabs (arrow keys, Home and End move between them). Without JavaScript all panels show.
const xp=document.querySelector('.xp');
if(xp){
 const tabs=[...xp.querySelectorAll('[role=tab]')],panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
 const select=(i,focus)=>{
  tabs.forEach((t,k)=>{const on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;panels[k].hidden=!on});
  if(focus){tabs[i].focus();tabs[i].scrollIntoView({block:'nearest',inline:'nearest'})}
 };
 select(0);
 tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>{xp.classList.add('is-live');select(i)});
  t.addEventListener('keydown',e=>{
   const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
   const to=k?(i+k+tabs.length)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;
   if(to<0)return;
   e.preventDefault();xp.classList.add('is-live');select(to,true);
  });
 });
}
