// Style the picker while retaining the native select as the form's data source.
let closeCurrent,serial=0;
const lang=document.documentElement.lang||'ru', chooseText=JSON.parse(document.getElementById('i18n')?.textContent||'{}').choose||'—';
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
