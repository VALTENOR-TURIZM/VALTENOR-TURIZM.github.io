// Masthead behaviour, on every page:
// - frosted bar once the page leaves the top; tucked away while scrolling down, back on the way up;
// - a highlight in the capsule nav that rests on the current section and glides to the hovered link;
// - the phone menu: a full-screen <dialog> (focus stays inside, Esc closes, focus returns to the button).
const head=document.querySelector('.masthead');
if(head){
 const root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)');

 let lastY=scrollY,queued=false;
 const sync=()=>{
  queued=false;
  const y=Math.max(0,scrollY),dy=y-lastY;
  head.classList.toggle('is-solid',y>8);
  if(Math.abs(dy)>8||y<=8){
   head.classList.toggle('is-away',dy>0&&y>head.offsetHeight*1.5&&!still.matches&&!root.classList.contains('menu-open')&&!head.contains(document.activeElement));
   lastY=y;
  }
 };
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(sync)}},{passive:true});
 head.addEventListener('focusin',()=>head.classList.remove('is-away'));
 sync();

 const nav=head.querySelector('.head-nav'),glow=nav?.querySelector('.nav-glow');
 if(glow){
  const current=nav.querySelector('a[aria-current]');
  // The glow spans the capsule; clip-path cuts it to one link, so moving it never touches layout.
  const place=(a,instant)=>{
   if(!a||!a.offsetWidth){glow.style.opacity='0';return}
   const left=a.offsetLeft-4,right=nav.clientWidth-8-left-a.offsetWidth,shape=`inset(0 ${right}px 0 ${left}px round 999px)`;
   if(instant||glow.style.opacity!=='1'){glow.style.transition='none';glow.style.clipPath=shape;glow.offsetWidth;glow.style.transition=''}
   else glow.style.clipPath=shape;
   glow.style.opacity='1';
  };
  const rest=()=>place(current,true);
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){
   for(const a of nav.querySelectorAll('a'))a.addEventListener('pointerenter',()=>place(a));
   nav.addEventListener('pointerleave',()=>place(current));
  }
  nav.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))place(e.target)});
  nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget))place(current)});
  rest();
  document.fonts?.ready.then(rest);
  addEventListener('resize',rest);
 }

 const sheet=document.getElementById('menu-sheet'),button=head.querySelector('.menu-btn');
 if(sheet&&button&&typeof sheet.showModal==='function'){
  const close=sheet.querySelector('.sheet-close');
  let timer;
  const show=()=>{
   clearTimeout(timer);
   if(!sheet.open)sheet.showModal();
   close.focus();
   root.classList.add('menu-open');
   button.setAttribute('aria-expanded','true');
   requestAnimationFrame(()=>requestAnimationFrame(()=>sheet.classList.add('is-open')));
  };
  const hide=then=>{
   if(!sheet.open)return;
   sheet.classList.remove('is-open');
   root.classList.remove('menu-open');
   button.setAttribute('aria-expanded','false');
   clearTimeout(timer);
   timer=setTimeout(()=>{sheet.close();then?.()},still.matches?0:220);
  };
  button.addEventListener('click',show);
  close.addEventListener('click',()=>hide());
  sheet.addEventListener('cancel',e=>{e.preventDefault();hide()});
  // A link to a section of this same page: let the sheet leave first, then scroll there.
  sheet.addEventListener('click',e=>{
   const a=e.target.closest('a[href]');
   if(!a)return;
   const url=new URL(a.href,location.href),target=url.hash&&url.pathname===location.pathname&&document.querySelector(url.hash);
   if(!target)return;
   e.preventDefault();
   hide(()=>{history.pushState(null,'',url.hash);target.scrollIntoView({behavior:still.matches?'auto':'smooth'})});
  });
  matchMedia('(min-width: 1081px)').addEventListener('change',e=>{if(e.matches)hide()});
  // Coming back through the history cache must not land on an open sheet.
  addEventListener('pageshow',e=>{if(e.persisted&&sheet.open){clearTimeout(timer);sheet.classList.remove('is-open');sheet.close();root.classList.remove('menu-open');button.setAttribute('aria-expanded','false')}});
 }
}

// Logo curtain (styles in corporate.css; the early script in <head> sets html.veil-intro or html.veil-arrive).
// Lifts after the entrance or, after a page change, after a short beat. Following a link to another page of
// the site lowers it first, then navigates. Pages are fetched ahead on hover so the change stays quick.
{
 const root=document.documentElement,veil=document.getElementById('veil'),still=matchMedia('(prefers-reduced-motion: reduce)');
 const clear=()=>root.classList.remove('veil','veil-intro','veil-arrive','veil-out','leaving','leaving-in');
 let lifted=false;
 const lift=()=>{if(lifted)return;lifted=true;root.classList.add('veil-out');setTimeout(clear,950)};
 if(veil&&root.classList.contains('veil')){
  if(root.classList.contains('veil-intro')){veil.addEventListener('click',lift);addEventListener('keydown',lift,{once:true});setTimeout(lift,1750)}
  else setTimeout(lift,650); // the logo stays readable for a moment on the new page
 }
 const internal=a=>{
  if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return null;
  const url=new URL(a.href,location.href);
  if(url.origin!==location.origin||!/\/$|\.html$/.test(url.pathname))return null;
  return url;
 };
 document.addEventListener('click',e=>{
  if(!veil||still.matches||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const url=internal(e.target.closest('a[href]'));
  if(!url||(url.pathname===location.pathname&&url.search===location.search))return;
  e.preventDefault();
  try{sessionStorage.setItem('vt','1')}catch{}
  clear();root.classList.add('leaving');
  requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('leaving-in')));
  setTimeout(()=>{location.href=url.href},640);
 });
 addEventListener('pageshow',e=>{if(e.persisted)clear()});
 const fetched=new Set([location.pathname]);
 const ahead=e=>{
  const url=internal(e.target.closest?.('a[href]'));
  if(!url||fetched.has(url.pathname))return;
  fetched.add(url.pathname);
  const link=document.createElement('link');link.rel='prefetch';link.href=url.pathname;document.head.append(link);
 };
 document.addEventListener('pointerover',ahead,{passive:true});
 document.addEventListener('touchstart',ahead,{passive:true});
}

// Language picker: a <details> menu in the header. Close it on Escape (focus returns to its button),
// on a click elsewhere and when focus moves out of it.
for(const pick of document.querySelectorAll('.lang-pick')){
  const summary=pick.querySelector('summary');
  document.addEventListener('click',e=>{if(pick.open&&!pick.contains(e.target))pick.open=false});
  pick.addEventListener('keydown',e=>{if(e.key==='Escape'&&pick.open){e.preventDefault();pick.open=false;summary.focus()}});
  pick.addEventListener('focusout',e=>{if(pick.open&&e.relatedTarget&&!pick.contains(e.relatedTarget))pick.open=false});
}
