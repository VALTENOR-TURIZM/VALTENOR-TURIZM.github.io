// Scroll entrances shared by every page (styles in motion.css). A block that starts below the fold is
// hidden until it scrolls into view, then enters once; the children of a group enter one after another.
// Content already on screen, pages without JavaScript and visitors who prefer reduced motion see
// everything immediately.
const singles=[
 '.section-top','.method>div:first-child','.method .lede','.faq>div:first-child','.request>div:first-child',
 '.program>.eyebrow','.program>h2','.corp-intro>div:first-child','.sector-process>div:first-child',
 '.action-panel>div','.composer','.faq-aside','.stay','.hub-copy','.hub-media','.related-nav h2','.feature-scene','.who-text',
 '.photo-band','.xp','.approach-side','.approach-copy>p','.voice-head','.review-card'
].join();
const groups=[
 '.world-grid','.sector-grid','.showcase-grid','.steps','.trip-facts','.detail-grid','.daylist',
 '.faq>div:last-child','.service-checklists','.brief-list','.numbered','.stats','.season-list',
 '.included-lists ul','.name-grid','.link-cards','.mini-steps','.foot-cols','.foot-word','.approach-points','.review-row'
].join();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
 const fold=innerHeight;
 // Once an entrance has played, drop its transition and delay so hover effects keep their own timing.
 const settle=el=>setTimeout(()=>{el.classList.remove('reveal');el.style.removeProperty('--i')},1700);
 const io=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){io.unobserve(e.target);e.target.classList.remove('reveal-pending');settle(e.target)}
 },{threshold:.15,rootMargin:'0px 0px -6% 0px'});
 const hide=(el,i=0)=>{
  // Cards parked to the side in a horizontal scroller (the featured journeys on phones) are left visible.
  const r=el.getBoundingClientRect();
  if(r.top<=fold||r.left>=innerWidth||el.parentElement.closest('.reveal-pending'))return;
  el.style.setProperty('--i',Math.min(i,7));
  el.classList.add('reveal','reveal-pending');
  io.observe(el);
 };
 for(const group of document.querySelectorAll(groups))[...group.children].forEach(hide);
 for(const el of document.querySelectorAll(singles))hide(el);
}
