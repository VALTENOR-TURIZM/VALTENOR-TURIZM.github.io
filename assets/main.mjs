import {tours,price,n2,duration} from './data.mjs';
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), canHover=matchMedia('(hover:hover) and (pointer:fine)');
document.documentElement.classList.add('js');
const loader=$('#loader');if(loader){const close=()=>loader.classList.add('off');setTimeout(close,830);window.addEventListener('pageshow',e=>{if(e.persisted)close()})}
const hero=$('#hero'), dialog=$('#explore-dialog');
if(hero){
 const images=$$('.backdrops img'),track=$('.film-track'),buttons=$$('.filmcard'),progress=$('.progress span');
 let index=0, active=0,pending=0,inflight=false,playing=!reduced.matches,last=0,elapsed=0,seen=true,hover=false,touch=null,previews=new Map();
 const play=$('#play');
 function setPlay(){play.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'Пауза автопрокрутки':'Включить автопрокрутку')}
 setPlay();
 reduced.addEventListener('change',()=>{if(reduced.matches){playing=false;setPlay()}});
 function preload(i){
  if(previews.has(i))return previews.get(i);
  const pic=new Image();pic.src='/assets/'+tours[i].id+'.webp';
  const job=pic.decode().catch(()=>{}).then(()=>pic);previews.set(i,job);return job;
 }
 const fx=(el,frames,options)=>!reduced.matches&&el.animate(frames,options);
 async function go(next){
   next=(next+tours.length)%tours.length;
   if(next===index&&!inflight)return;
   if(inflight){pending=next+1;return}
   inflight=true;
   const t=tours[next], card=buttons[next],pic=await preload(next), mobile=innerWidth<760;
   const pos=card.getBoundingClientRect(), layer=images[1-active];layer.src=pic.src;
   if(!reduced.matches&&pos.width>0&&pos.bottom>0&&pos.top<innerHeight){
      const flight=document.createElement('img');flight.className='flight';flight.src=pic.src;flight.alt='';hero.append(flight);
      const box=hero.getBoundingClientRect(), w=hero.clientWidth,h=hero.clientHeight;
      fx(flight,[{transform:'translate('+pos.left+'px,'+pos.top+'px) scale('+pos.width/innerWidth+','+pos.height/innerHeight+')',borderRadius:'80px',opacity:.91},{transform:'translate('+box.left+'px,'+box.top+'px) scale('+w/innerWidth+','+h/innerHeight+')',borderRadius:'0px',opacity:.92,offset:.75},{transform:'translate('+box.left+'px,'+box.top+'px) scale('+w/innerWidth+','+h/innerHeight+')',borderRadius:'0px',opacity:0}],{duration:mobile?720:890,easing:'cubic-bezier(.21,.65,.26,1)'}).finished.catch(()=>{}).then(()=>flight.remove());
   }
   if(inflight) await new Promise(r=>setTimeout(r,reduced.matches?0:180));
   images[active].classList.remove('shown');layer.classList.add('shown');active=1-active;
   const initial=buttons.map(b=>b.getBoundingClientRect());
   [...buttons.slice(next),...buttons.slice(0,next)].forEach(b=>track.append(b));track.scrollLeft=0;
   buttons.forEach((b,i)=>{const rect=b.getBoundingClientRect();b.setAttribute('aria-pressed',String(i===next));b.dataset.current=i===next;fx(b,[{transform:'translateX('+(initial[i].x-rect.x)+'px)'},{transform:'translateX(0)'}],{duration:680,easing:'cubic-bezier(.2,.7,.2,1)'})});
   $('#hero-title').replaceChildren(...t.title.split(' ').flatMap((s,j)=>{const a=document.createElement('span');a.className='word';a.style.setProperty('--j',j);const b=document.createElement('b');b.textContent=s;a.append(b);return j?[document.createTextNode(' '),a]:[a]}));
   $('#hero-kicker').textContent=t.country+' / '+t.place.toUpperCase();$('#hero-desc').textContent=t.intro;$('#coords').textContent=t.coords;
   for(const e of [$('#hero-kicker'),$('#hero-desc'),$('#explore')]){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
   hero.style.setProperty('--accent',t.color);$('#count').textContent=n2(next+1)+' / '+n2(tours.length);
   index=next;elapsed=0;preload((index+1)%tours.length);
   setTimeout(()=>{inflight=false;if(pending){const p=pending-1;pending=0;go(p)}},reduced.matches?0:560);
 }
 buttons[0].dataset.current=true;
 const slide=(d)=>go(index+d);
 $('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);
 for(const b of buttons)b.onclick=()=>+b.dataset.index===index?openExplore():go(+b.dataset.index);
 play.onclick=()=>{playing=!playing;setPlay()};
 hero.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();slide(e.key==='ArrowLeft'?-1:1)}});
 hero.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.target.closest('button,a'))touch=[e.clientX,e.clientY]});
 hero.addEventListener('pointerup',e=>{if(touch){const dx=e.clientX-touch[0],dy=e.clientY-touch[1];if(Math.abs(dx)>51&&Math.abs(dx)>Math.abs(dy)*1.5)slide(dx<0?1:-1);touch=null}});
 hero.addEventListener('pointercancel',()=>{touch=null});
 hero.addEventListener('pointermove',e=>{if(canHover.matches&&!reduced.matches){hero.style.setProperty('--px',((e.clientX/innerWidth-.5)*-15)+'px');hero.style.setProperty('--py',((e.clientY/innerHeight-.5)*-11)+'px')}});
 track.addEventListener('mouseenter',()=>{hover=true});track.addEventListener('mouseleave',()=>{hover=false});
 new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:.35}).observe(hero);
 function tick(now){if(last&&playing&&!document.hidden&&seen&&!hover&&!dialog.open&&!inflight){elapsed+=Math.min(60,now-last);if(elapsed>=10500){elapsed=0;slide(1)}progress.style.transform='scaleX('+elapsed/10500+')'}last=now;requestAnimationFrame(tick)}
 requestAnimationFrame(tick);setTimeout(()=>preload(1),750);
 let opener;function openExplore(){const t=tours[index];opener=document.activeElement;$('#dialog-img').src='/assets/'+t.id+'.webp';$('#dialog-tag').textContent=t.country+' / '+t.tag;$('#dialog-title').textContent=t.place;$('#dialog-desc').textContent=t.intro;
 const meta=[['Маршрут',duration(t.days)],['Лучший сезон',t.season],['Размер группы',t.group+' человек'],['Стоимость',t.price?'от '+price(t.price)+' (ориентир)':'По запросу'],['Рейтинг','Оценок пока нет']];
 $('#dialog-meta').replaceChildren(...meta.map(([label,v])=>{const div=document.createElement('div');const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=v;div.append(dt,dd);return div}));
 $('#dialog-link').href='/'+t.id+'/';$('#dialog-request').href='/'+t.id+'/#request';dialog.showModal();}
 $('#explore').onclick=openExplore;$('.close',dialog).onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
}
const search=$('#search');if(search){
 const date=search.elements.date, form=$('#inquiry'), status=$('#filter-description');
 const today=new Date();const local=new Date(today.getTime()-today.getTimezoneOffset()*6e4).toISOString().slice(0,10);date.min=local;
 search.addEventListener('submit',e=>{e.preventDefault();const picked=search.elements.where.value,type=search.elements.type.value;let n=0;
 for(const c of $$('.world-card')){const t=tours.find(t=>t.id===c.dataset.world);c.hidden=!!((picked&&t.id!==picked)||(type&&t.tag!==type));if(!c.hidden)n++}
 status.textContent=n?'Подходящих программ: '+n+'. '+(date.value?'Наличие на выбранные даты нужно подтвердить. ':'')+'Размер группы уточняется у организатора.':'Совпадений нет. Попробуйте другой формат или направление.';
 form.elements.travelers.value=search.elements.people.value;form.elements.start.value=date.value;
 if(picked){form.elements.direction.value=tours.find(t=>t.id===picked).place;form.elements.direction.dispatchEvent(new Event('change',{bubbles:true}));}
 $('#atlas').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
 });
}
const form=$('#inquiry');if(form){
 const result=$('#inquiry-result'), status=$('#contact-status'), output=$('#inquiry-text');
 form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);
 output.value=['Запрос на путешествие VALTENOR','Направление: '+f.get('direction'),f.get('start')?'Дата начала: '+f.get('start'):'Даты: обсуждаются','Путешественников: '+f.get('travelers'),f.get('notes')?'Пожелания: '+f.get('notes'):''].filter(Boolean).join('\n');result.hidden=false;status.textContent='Запрос готов. Ничего не было отправлено.';output.focus();});
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(output.value);status.textContent='Запрос скопирован.'}catch{output.select();status.textContent='Текст выделен. Скопируйте его вручную.'}};
 $('#download').onclick=()=>{const link=document.createElement('a'); const url=URL.createObjectURL(new Blob([output.value],{type:'text/plain;charset=utf-8'}));link.href=url;link.download='valtenor-request.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000)};
}
const lazy=[]; // v2 loads geographic relief on explicit user action
if(!reduced.matches&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.remove('reveal-pending');io.unobserve(e.target)}},{threshold:.12});
 for(const el of $$('section .section-top,.steps,.trip-facts,.gallery')){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal','reveal-pending');io.observe(el)}}
 const dest=$('.destination');
 if(dest)window.addEventListener('scroll',()=>dest.style.setProperty('--scroll',Math.min(33,window.scrollY*.065)+'px'),{passive:true});
 for(const el of $$('.pill')){
  el.addEventListener('pointermove',e=>{if(!canHover.matches)return;const r=el.getBoundingClientRect();el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.10)+'px,'+((e.clientY-r.top-r.height/2)*.13)+'px)'});
  el.addEventListener('pointerleave',()=>{el.style.transform=''});
 }
}
if(!reduced.matches){
 for(const a of $$('a.world-link'))a.addEventListener('click',e=>{
  if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const card=a.closest('.world-card'),src=$('img',card).src,target=a.href, rect=$('.scene-media',card).getBoundingClientRect();
  e.preventDefault();
  const img=new Image();img.src=src;img.alt='';img.className='flight';img.style.zIndex=20;
  document.body.append(img);
  const fx=img.animate([{transform:'translate('+rect.left+'px,'+rect.top+'px) scale('+rect.width/innerWidth+','+rect.height/innerHeight+')',borderRadius:'30px',opacity:.92},{transform:'none',borderRadius:0,opacity:1}],{duration:570,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  fx.finished.then(()=>location.assign(target)).catch(()=>location.assign(target));
 });
 window.addEventListener('pageshow',e=>{if(e.persisted)$$('.flight').forEach(el=>el.remove())});
}
