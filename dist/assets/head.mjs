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
