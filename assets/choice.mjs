// Style the picker while retaining the native select as the form's data source.
let closeCurrent,serial=0;
const lang=document.documentElement.lang||'en', chooseText=JSON.parse(document.getElementById('i18n')?.textContent||'{}').choose||'—';
for(const select of document.querySelectorAll('select:not([multiple])')) {
 if(select.size>1) continue;
 const id='choice-'+ ++serial;
 const label=select.labels?.[0];
 const labelText=select.getAttribute('aria-label')||[...(label?.childNodes||[])].filter(n=>n!==select).map(n=>n.textContent).join(' ').trim()||select.name;
 const control=document.createElement('span');
 control.className='choice-control';
 control.setAttribute('role','combobox');
 control.setAttribute('aria-haspopup','listbox');
 control.setAttribute('aria-controls',id+'-options');
 control.setAttribute('aria-expanded','false');
 const a11y=document.createElement('span'),value=document.createElement('span'),chevron=document.createElement('span');
 a11y.className='choice-sr';a11y.id=id+'-label';a11y.textContent=labelText;
 value.className='choice-value';value.id=id+'-value';
 chevron.className='choice-chevron';chevron.setAttribute('aria-hidden','true');
 control.setAttribute('aria-labelledby',a11y.id+' '+value.id);
 control.append(a11y,value,chevron);
 if(select.required)control.setAttribute('aria-required','true');
 const list=document.createElement('div');
 list.className='choice-list';
 list.setAttribute('role','listbox');list.setAttribute('aria-label',labelText);
 list.id=id+'-options';list.hidden=true;
 document.body.append(list);
 let active=-1,prefix='',lastKey=0;
 const option=i=>select.options[i];
 const available=()=>Array.from(select.options).flatMap((o,i)=>!o.hidden&&!o.disabled&&!o.closest('optgroup')?.disabled?[i]:[]);
 function sync(){
  value.textContent=select.selectedOptions[0]?.textContent?.trim()||chooseText;
  control.tabIndex=select.disabled?-1:0;
  control.setAttribute('aria-disabled',String(select.disabled));
 }
 function position(){
  if(list.hidden)return;
  const r=control.getBoundingClientRect(),w=document.documentElement.clientWidth,h=window.innerHeight,gap=7;
  if(r.bottom<0||r.top>h){close();return}
  const width=Math.min(w-16,Math.max(r.width,Math.min(w-16,245)));
  const left=Math.min(Math.max(8,r.left),w-8-width);
  const below=h-r.bottom-gap-8,above=r.top-gap-8;
  const up=below<Math.min(list.scrollHeight,250)&&above>below;
  list.style.left=left+'px';list.style.width=width+'px';
  list.style.maxHeight=Math.min(334,Math.max(40,up?above:below))+'px';
  list.style.top=up?'auto':r.bottom+gap+'px';
  list.style.bottom=up?h-r.top+gap+'px':'auto';
  list.dataset.side=up?'up':'down';
 }
 function menu(){
  const nodes=available().map(i=>{
   const row=document.createElement('div');row.className='choice-option';row.setAttribute('role','option');
   row.id=id+'-item-'+i;row.dataset.index=i;row.setAttribute('aria-selected',String(i===select.selectedIndex));
   const text=document.createElement('span');text.textContent=option(i).textContent.trim();
   const tick=document.createElement('span');tick.className='choice-check';tick.setAttribute('aria-hidden','true');
   row.append(text,tick);return row;
  });list.replaceChildren(...nodes);
 }
 function highlight(i,follow=true){
  const row=list.querySelector('[data-index="'+i+'"]');
  if(!row)return;
  list.querySelector('[data-active]')?.removeAttribute('data-active');
  row.dataset.active='';active=i;control.setAttribute('aria-activedescendant',row.id);
  if(follow){
   const l=list.getBoundingClientRect(),a=row.getBoundingClientRect();
   if(a.top<l.top+4)list.scrollTop+=a.top-l.top-5;
   else if(a.bottom>l.bottom-4)list.scrollTop+=a.bottom-l.bottom+5;
  }
 }
 function close(){
  if(list.hidden)return;
  list.hidden=true;prefix='';active=-1;
  control.setAttribute('aria-expanded','false');control.removeAttribute('aria-activedescendant');
  if(closeCurrent===close)closeCurrent=null;
  window.removeEventListener('resize',position);window.removeEventListener('scroll',position,true);
  document.removeEventListener('pointerdown',external,true);
 }
 function external(e){if(!control.contains(e.target)&&!list.contains(e.target))close()}
 function open(initial=select.selectedIndex){
  const options=available();
  if(select.disabled||!options.length||!list.hidden)return;
  closeCurrent?.();closeCurrent=close;
  sync();menu();list.hidden=false;list.style.setProperty('--choice-accent',getComputedStyle(control).getPropertyValue('--accent').trim()||'#dce9ba');
  control.setAttribute('aria-expanded','true');
  position();highlight(options.includes(initial)?initial:options[0]);
  window.addEventListener('resize',position);window.addEventListener('scroll',position,true);
  document.addEventListener('pointerdown',external,true);
 }
 function choose(i){
  if(!available().includes(i))return;
  const changed=select.selectedIndex!==i;
  select.selectedIndex=i;close();sync();control.focus({preventScroll:true});
  if(changed){select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));}
 }
 control.addEventListener('click',e=>{e.preventDefault();if(!select.disabled){control.focus({preventScroll:true});if(list.hidden)open();else close();}});
 control.addEventListener('blur',()=>close());
 list.addEventListener('mousedown',e=>e.preventDefault());
 list.addEventListener('click',e=>{const row=e.target.closest('[data-index]');if(row)choose(+row.dataset.index)});
 control.addEventListener('keydown',e=>{
  if(select.disabled)return;
  const key=e.key,opts=available();
  if(!opts.length)return;
  if(key==='Tab'){close();return}
  if(key==='Escape'&&!list.hidden){e.preventDefault();close();return}
  if(key==='Enter'||key===' '){e.preventDefault();if(list.hidden)open();else choose(active);return}
  if(['ArrowDown','ArrowUp','Home','End'].includes(key)){
   e.preventDefault();
   if(list.hidden&&key.startsWith('Arrow')){open();return}
   if(list.hidden)open();
   const pos=opts.indexOf(active),i=key==='Home'?0:key==='End'?opts.length-1:Math.max(0,Math.min(opts.length-1,pos+(key==='ArrowDown'?1:-1)));
   highlight(opts[i]);return;
  }
  if(key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   if(list.hidden)open();
   const now=performance.now();
   prefix=now-lastKey>650?key:prefix+key;lastKey=now;
   const term=prefix.toLocaleLowerCase(lang);
   const match=opts.find(j=>option(j).label.trim().toLocaleLowerCase(lang).startsWith(term));
   if(match!==undefined){e.preventDefault();highlight(match)}
  }
 });
 select.addEventListener('change',sync);
 select.addEventListener('invalid',e=>{e.preventDefault();control.focus();open()});
 select.form?.addEventListener('reset',()=>setTimeout(sync,0));
 window.addEventListener('pageshow',sync);
 new MutationObserver(()=>{sync();if(!list.hidden){close();}}).observe(select,{childList:true,subtree:true,attributes:true,attributeFilter:['selected','disabled','hidden','label']});
 select.after(control);select.hidden=true;sync();
}

// Dates. The browser's own date field writes its hint in the visitor's system language (for example
// "дд.мм.гггг"), whatever the page language, so it is replaced by a calendar in the page language.
// The native input stays hidden as the form's value (YYYY-MM-DD); without JavaScript it is shown as is.
const T=JSON.parse(document.getElementById('i18n')?.textContent||'{}');
const locale={en:'en-GB',tr:'tr-TR',de:'de-DE',fr:'fr-FR',ar:'ar-u-nu-latn'}[lang]||lang;
const rtl=document.documentElement.dir==='rtl',weekStart=lang==='ar'?6:1;
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const cap=s=>s.charAt(0).toLocaleUpperCase(lang)+s.slice(1);
const longDate=new Intl.DateTimeFormat(locale,{day:'numeric',month:'long',year:'numeric'});
const monthYear=new Intl.DateTimeFormat(locale,{month:'long',year:'numeric'});
const dayName=new Intl.DateTimeFormat(locale,{weekday:lang==='ar'?'narrow':'short'});
const el=(tag,cls,attrs={})=>{const n=document.createElement(tag);if(cls)n.className=cls;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
const svg=(cls,body)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 16 16');s.setAttribute('aria-hidden','true');if(cls)s.setAttribute('class',cls);s.innerHTML=body;return s};
for(const input of document.querySelectorAll('input[type=date]')){
 const id='date-'+ ++serial,label=input.labels?.[0];
 const labelText=input.getAttribute('aria-label')||[...(label?.childNodes||[])].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim()||input.name;
 const control=el('button','choice-control date-control',{type:'button','aria-haspopup':'dialog','aria-expanded':'false','aria-controls':id+'-pop','aria-labelledby':id+'-label '+id+'-value'});
 const a11y=el('span','choice-sr',{id:id+'-label'}),value=el('span','choice-value',{id:id+'-value'});
 a11y.textContent=labelText;
 control.append(a11y,value,svg('date-icon','<rect x="1.5" y="2.5" width="13" height="12" rx="2"/><path d="M1.5 6.5h13M5 1v3M11 1v3"/>'));
 const pop=el('div','date-pop',{id:id+'-pop',role:'dialog','aria-label':labelText});pop.hidden=true;
 const head=el('div','date-head'),prev=el('button','date-nav',{type:'button','data-step':'-1','aria-label':T.prevMonth||'‹'}),next=el('button','date-nav',{type:'button','data-step':'1','aria-label':T.nextMonth||'›'});
 const month=el('strong','date-month',{'aria-live':'polite'}),week=el('div','date-week',{'aria-hidden':'true'}),grid=el('div','date-grid');
 const chev='<path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5"/>';
 prev.append(svg('',chev));next.append(svg('',chev));head.append(prev,month,next);
 const foot=el('div','date-foot'),todayBtn=el('button','date-today',{type:'button'}),clear=el('button','date-clear',{type:'button'});
 todayBtn.textContent=T.todayBtn||'';clear.textContent=T.clearDate||'';foot.append(todayBtn,clear);
 for(let i=0;i<7;i++){const d=(weekStart+i)%7,s=el('span');s.textContent=dayName.format(new Date(2024,0,1+(d+6)%7)).replace('.','');week.append(s)}
 pop.append(head,week,grid,foot);document.body.append(pop);
 let view,active;
 const today=()=>iso(new Date());
 const min=()=>input.min||today(),max=()=>input.max||'';
 const allowed=v=>v>=min()&&(!max()||v<=max());
 function sync(){value.textContent=input.value?longDate.format(parse(input.value)):(T.pickDate||'—');control.classList.toggle('is-empty',!input.value);clear.hidden=!input.value}
 function render(){
  const y=view.getFullYear(),m=view.getMonth(),lead=(new Date(y,m,1).getDay()-weekStart+7)%7,days=new Date(y,m+1,0).getDate(),now=today();
  month.textContent=cap(monthYear.format(view));
  const cells=[];for(let i=0;i<lead;i++)cells.push(el('span'));
  for(let d=1;d<=days;d++){
   const date=new Date(y,m,d),v=iso(date),b=el('button','date-day',{type:'button','data-date':v,'aria-label':longDate.format(date)});
   b.textContent=d;b.tabIndex=v===iso(active)?0:-1;
   if(v===input.value)b.setAttribute('aria-pressed','true');
   if(v===now)b.setAttribute('aria-current','date');
   if(!allowed(v))b.disabled=true;
   cells.push(b);
  }
  grid.replaceChildren(...cells);
  prev.disabled=iso(new Date(y,m,0))<min();next.disabled=!!max()&&iso(new Date(y,m+1,1))>max();
  todayBtn.disabled=!allowed(now);
 }
 function show(date,focus=true){
  let v=iso(date);if(v<min())date=parse(min());else if(max()&&v>max())date=parse(max());
  active=date;
  if(!view||view.getFullYear()!==date.getFullYear()||view.getMonth()!==date.getMonth())view=new Date(date.getFullYear(),date.getMonth(),1);
  render();if(focus)grid.querySelector('[tabindex="0"]')?.focus({preventScroll:true});
 }
 function position(){
  if(pop.hidden)return;
  const r=control.getBoundingClientRect(),w=document.documentElement.clientWidth,h=window.innerHeight,gap=7,width=Math.min(w-16,316);
  if(r.bottom<0||r.top>h){close();return}
  const left=Math.min(Math.max(8,rtl?r.right-width:r.left),w-8-width),below=h-r.bottom-gap-8,up=below<pop.offsetHeight&&r.top-gap-8>below;
  pop.style.width=width+'px';pop.style.left=left+'px';
  pop.style.top=up?'auto':r.bottom+gap+'px';pop.style.bottom=up?h-r.top+gap+'px':'auto';pop.dataset.side=up?'up':'down';
 }
 function external(e){if(!control.contains(e.target)&&!pop.contains(e.target))close()}
 function open(){
  if(!pop.hidden)return;
  closeCurrent?.();closeCurrent=close;
  pop.style.setProperty('--choice-accent',getComputedStyle(control).getPropertyValue('--accent').trim()||'#dce9ba');
  view=null;sync();pop.hidden=false;control.setAttribute('aria-expanded','true');
  show(parse(input.value)||parse(today()));position();
  window.addEventListener('resize',position);window.addEventListener('scroll',position,true);document.addEventListener('pointerdown',external,true);
 }
 function close(focus=false){
  if(pop.hidden)return;
  pop.hidden=true;control.setAttribute('aria-expanded','false');
  if(closeCurrent===close)closeCurrent=null;
  window.removeEventListener('resize',position);window.removeEventListener('scroll',position,true);document.removeEventListener('pointerdown',external,true);
  if(focus)control.focus({preventScroll:true});
 }
 function choose(v){
  const changed=input.value!==v;input.value=v;sync();close(true);
  if(changed){input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}))}
 }
 control.addEventListener('click',()=>{if(pop.hidden)open();else close()});
 control.addEventListener('keydown',e=>{if((e.key==='ArrowDown'||e.key==='ArrowUp')&&pop.hidden){e.preventDefault();open()}});
 pop.addEventListener('click',e=>{
  const day=e.target.closest('.date-day'),nav=e.target.closest('.date-nav');
  if(day&&!day.disabled)choose(day.dataset.date);
  else if(nav&&!nav.disabled){const s=+nav.dataset.step;view=new Date(view.getFullYear(),view.getMonth()+s,1);active=new Date(view.getFullYear(),view.getMonth(),Math.min(active.getDate(),new Date(view.getFullYear(),view.getMonth()+1,0).getDate()));show(active,false);if(nav.disabled)(s<0?next:prev).focus()}
  else if(e.target===todayBtn)choose(today());
  else if(e.target===clear)choose('');
 });
 pop.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();close(true);return}
  if(!e.target.classList.contains('date-day'))return;
  const step={ArrowLeft:rtl?1:-1,ArrowRight:rtl?-1:1,ArrowUp:-7,ArrowDown:7}[e.key],d=active;
  let to=null;
  if(step)to=new Date(d.getFullYear(),d.getMonth(),d.getDate()+step);
  else if(e.key==='Home')to=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()-weekStart+7)%7);
  else if(e.key==='End')to=new Date(d.getFullYear(),d.getMonth(),d.getDate()+6-(d.getDay()-weekStart+7)%7);
  else if(e.key==='PageUp'||e.key==='PageDown'){const n=(e.key==='PageUp'?-1:1)*(e.shiftKey?12:1);to=new Date(d.getFullYear(),d.getMonth()+n,Math.min(d.getDate(),new Date(d.getFullYear(),d.getMonth()+n+1,0).getDate()))}
  if(to){e.preventDefault();show(to)}
 });
 pop.addEventListener('focusout',e=>{if(e.relatedTarget&&!pop.contains(e.relatedTarget)&&e.relatedTarget!==control)close()});
 input.addEventListener('change',sync);
 window.addEventListener('pageshow',sync);
 input.before(control);input.hidden=true;sync();
}
