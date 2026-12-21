import {services as ruServices,customerReviews} from './services.mjs';
import {tours as ruTours,n2,bestMonths} from './data.mjs';
import {sectors as ruSectors} from './sectors.mjs';
import {route as ruRoute,geo} from './atlas-details.mjs';
import {places as ruPlaces} from './places.mjs';
import {langs,defaultLang,langNames,ui,rtl} from './i18n.mjs';
import * as en from './content/en.mjs';
import * as tr from './content/tr.mjs';
import * as de from './content/de.mjs';
import * as fr from './content/fr.mjs';
import * as ar from './content/ar.mjs';
import legal,{privacyDate} from './content/legal.mjs';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// The first language in i18n.mjs is served at the site root, the others under /<lang>/.
// SITE is the public address used in canonical links, the sitemap, structured data and link-preview covers.
// Its host is also written to dist/CNAME, which keeps the custom domain attached on GitHub Pages: every
// deploy replaces the gh-pages branch with dist/, so a CNAME missing from dist/ would detach the domain.
const SITE='https://valtenor-projects.com';
const A='/assets/';
const V=f=>A+f+'?v='+createHash('sha1').update(readFileSync('dist/assets/'+f)).digest('hex').slice(0,8);
const prefix=lang=>lang===defaultLang?'':'/'+lang;
const mark=`<svg class=brand-mark viewBox="0 0 48 48" width=40 height=40 aria-hidden=true focusable=false><g class=bm-dial><path class=bm-ring fill=none stroke="#e9eed8" stroke-opacity=".62" stroke-width=".9" d="M28.16 4.44A20 20 0 1 1 19.84 4.44" pathLength=100></path><path class=bm-scale fill=none stroke="#e9eed8" stroke-opacity=".38" stroke-width=".45" stroke-linecap=round d="M28.30 7.97L28.56 7.00M32.30 9.62L32.80 8.76M38.38 15.70L39.24 15.20M40.03 19.70L41.00 19.44M39.30 24.00L41.60 24.00M40.03 28.30L41.00 28.56M38.38 32.30L39.24 32.80M35.74 35.74L36.45 36.45M32.30 38.38L32.80 39.24M28.30 40.03L28.56 41.00M19.70 40.03L19.44 41.00M15.70 38.38L15.20 39.24M12.26 35.74L11.55 36.45M9.62 32.30L8.76 32.80M7.97 28.30L7.00 28.56M8.70 24.00L6.40 24.00M7.97 19.70L7.00 19.44M9.62 15.70L8.76 15.20M15.70 9.62L15.20 8.76M19.70 7.97L19.44 7.00" pathLength=100></path></g><path class=bm-v fill="#eef1e2" stroke="#eef1e2" stroke-width=".3" d="M14.2 13H17.4L24.6 30.9L32.9 13H33.9L24.3 35.2H23.7Z" pathLength=100></path><path class=bm-serif fill=none stroke="#eef1e2" stroke-width=".8" d="M13.2 13H18.8M31.8 13H34.8" pathLength=100></path><circle class=bm-pulse cx=24 cy=38.9 r=.95 fill=none stroke="#dfe9bb" stroke-width=".5" opacity=0></circle><circle class=bm-dot cx=24 cy=38.9 r=.95 fill="#dfe9bb"></circle><g class=bm-star-turn><path class=bm-star fill="#dfe9bb" d="M24 .4 24.8 3.7 26.8 4.5 24.8 5.3 24 8.6 23.2 5.3 21.2 4.5 23.2 3.7Z"></path></g></svg>`;
// The wordmark, one letter per element so the letters can rise in one after another.
const wordmark=`<span class=wordmark><span class=wm-word>${[...'VALTENOR'].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join('')}</span><small>İSTANBUL</small></span>`;
const legalName='VALTENOR İNŞAAT TURİZM SANAYİ ANONİM ŞİRKETİ';
const legalAddress='YEŞİLPINAR MAH. ŞEHİT METİN KAYA SK. VİALAND NO: 11 A İÇ KAPI NO: 225 EYÜPSULTAN/ İSTANBUL';
const addressMap='https://www.google.com/maps/search/?api=1&amp;query=Vialand+No+11+A+225+Eyupsultan+Istanbul';
const attr=v=>String(v).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const gmaps=x=>{const q=geo[x.id].map(p=>p.join(','));let u='https://www.google.com/maps/dir/?api=1&origin='+q[0]+'&destination='+q[q.length-1];if(q.length>2)u+='&waypoints='+q.slice(1,-1).join('%7C');return u.replace(/&/g,'&amp;')};
const mapPoints=x=>JSON.stringify(x.stops.map((n,i)=>({n,p:geo[x.id][i]})));
// Structured data (schema.org) for search engines: the company appears on every page, each page adds its own items.
const org={'@type':'TravelAgency','@id':SITE+'/#org',name:'VALTENOR',legalName,url:SITE+'/',logo:SITE+'/assets/logo.svg',image:SITE+'/assets/istanbul.webp',address:{'@type':'PostalAddress',streetAddress:'Yeşilpınar Mah. Şehit Metin Kaya Sk. Vialand No: 11 A, İç Kapı No: 225',addressLocality:'Eyüpsultan',addressRegion:'İstanbul',addressCountry:'TR'},hasMap:addressMap.replace(/&amp;/g,'&'),areaServed:'Worldwide'};
const sitemap=[];
// Where the subject sits across each wide hero photo (0 = left edge, 100 = right edge). On a narrow, tall
// screen only a slice of the photo fits; object-position then keeps this part of it in view.
const focus={business:76,cappadocia:76,'clinic-selection':61,'company-setup':57,construction:76,'delivery-plan':43,development:67,dolomites:64,'freight-documents':29,georgia:79,iceland:64,istanbul:76,kenya:61,kyoto:81,logistics:67,'market-entry':39,medical:57,morocco:76,norway:81,oman:79,'pickup-delivery':50,'site-control':21,'site-feasibility':57,tender:33,uzbekistan:64,'visit-planning':57};
const fx=name=>` style="--fx:${focus[name]??50}%"`;
// One branded link-preview cover per page; tools/og.py draws them from this list into dist/assets/og/.
const covers=[];
const plain=s=>s.replace(/<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/[ \t]+/g,' ').replace(/ ?\n ?/g,'\n').trim();

// Language-independent facts (ids, colours, prices, coordinates, images) come from the Russian sources;
// text is overlaid from content/<lang>.mjs.
const kindOf={'Горы':'mountains','Культура':'culture','Экспедиция':'expedition','Сафари':'safari'};
const ruShort=['Доломиты','Каппадокия','Юг Исландии','Киото','Джебель-Ахдар','Стамбул','Казбеги','Марокко','Лофотены','Масаи-Мара','Самарканд'];
const overlay=c=>({
 tours:ruTours.map(x=>({...x,...c.tours[x.id]})),
 route:id=>{const [start,level,bring,days]=c.routes[id];return {start,level,bring,days:days.split('|')}},
 places:c.places,
 sectors:ruSectors.map(s=>({...s,...c.sectors.find(y=>y.id===s.id)})),
 services:c.services,
 extras:c.extras
});
const content={
 ru:{tours:ruTours.map((x,i)=>({...x,short:ruShort[i]})),route:ruRoute,places:ruPlaces,sectors:ruSectors,services:ruServices},
 en:overlay(en),
 tr:overlay(tr),
 de:overlay(de),
 fr:overlay(fr),
 ar:overlay(ar)
};

function build(lang){
// Keys a language does not define yet (Russian lacks the newer sections) fall back to English.
const T={...ui.en,...ui[lang],client:{...ui.en.client,...ui[lang].client}},C=content[lang],{sectors,services,places}=C;
const L=legal[lang];
const tours=C.tours.map(x=>{const kind=kindOf[ruTours.find(r=>r.id===x.id).tag];return {...x,kind,tag:T.kinds[kind]}});
const P=path=>prefix(lang)+path;
let here='/';
const countryTitle=c=>{const s=lang==='tr'?c.toLocaleLowerCase('tr'):c.replace(/İ/g,'i').toLowerCase();return s.charAt(0).toLocaleUpperCase(lang)+s.slice(1)};
const crumbs=(...items)=>({'@type':'BreadcrumbList',itemListElement:[['VALTENOR','/'],...items].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:SITE+P(path)}))});
const service=(name,description,image,type)=>({'@type':'Service',name,description,image:SITE+A+image+'.webp',...(type?{serviceType:type}:{}),provider:{'@id':org['@id']},areaServed:{'@type':'Country',name:'Türkiye'}});
// Language choice. The header carries a compact picker (a <details> menu, so it also works without
// JavaScript) listing each language by its own name; the phone menu and the footer show a row of codes.
const globe='<svg viewBox="0 0 16 16" aria-hidden=true><circle cx=8 cy=8 r=6.5 fill=none stroke=currentColor /><ellipse cx=8 cy=8 rx=2.8 ry=6.5 fill=none stroke=currentColor /><path d="M1.5 8h13" stroke=currentColor /></svg>';
const switcher=pick=>{const items=langs.map(l=>`<a href="${prefix(l)+here}" hreflang=${l} lang=${l} title="${langNames[l]}"${l===lang?' aria-current=true':''}>${pick?`<span>${langNames[l]}</span><b>${l.toUpperCase()}</b>`:l.toUpperCase()}</a>`).join('');
 return pick?`<details class=lang-pick><summary aria-label="${T.language}: ${langNames[lang]}">${globe}<span>${lang.toUpperCase()}</span><i class=chev aria-hidden=true></i></summary><div class=lang-menu role=group aria-label="${T.language}">${items}</div></details>`
  :`<div class=lang-switch role=group aria-label="${T.language}">${items}</div>`};
// Site header: brand, a capsule nav that marks the current section, a request link and the language switch.
// On phones the nav and request link move into a full-screen sheet (a <dialog>) opened by the Menu button.
const masthead=()=>{
 const isRoute=tours.some(t=>here==='/'+t.id+'/'),inSector=sectors.some(s=>s.id!=='travel'&&here.startsWith('/'+s.id+'/'));
 const items=[[P('/#sectors'),T.navSectors,inSector,false],[P('/travel/'),T.navTravel,isRoute||here==='/travel/',here==='/travel/'],[P('/about/'),T.navAbout,here==='/about/',true],[P('/contact/'),T.navContact,here==='/contact/',true]];
 const cta=requestHref();
 const links=sheet=>items.map(([href,text,on,exact],i)=>`<a href="${href}"${on?` aria-current=${exact?'page':'true'}`:''}>${sheet?`<span class=sheet-num>${n2(i+1)}</span><span class=sheet-word>${text}</span><span class=sheet-go aria-hidden=true>↗</span>`:text}</a>`).join('');
 const brand=`<a class="brand" href="${P('/')}" aria-label="${T.home}">${mark}${wordmark}</a>`;
 const lines=`<span class=menu-lines aria-hidden=true><i></i><i></i></span>`;
 return `<header class=masthead><div class=head-in>${brand}<nav class=head-nav aria-label="${T.menu}"><span class=nav-glow aria-hidden=true></span>${links(false)}</nav><div class=head-end><a class=head-cta href="${cta}"><span>${T.headCta}</span><span class=head-go aria-hidden=true>↗</span></a>${switcher(true)}<button class=menu-btn type=button aria-expanded=false aria-controls=menu-sheet>${lines}<span class=menu-word>${T.menuBtn}</span></button></div></div></header>`
  +`<dialog class=menu-sheet id=menu-sheet aria-label="${T.menu}"><div class=sheet-top>${brand}<button class="menu-btn sheet-close" type=button>${lines}<span class=menu-word>${T.close}</span></button></div><nav class=sheet-nav aria-label="${T.menu}">${links(true)}</nav><div class=sheet-foot><a class="pill sheet-cta" href="${cta}">${T.headCta}<span aria-hidden=true>↗</span></a><div class=sheet-office><span class=eyebrow>${T.addressEyebrow}</span><p>${legalAddress}</p></div>${switcher()}</div></dialog>`;
};
// Where "Start a request" leads from this page: the route's own request form, else the contact brief.
const requestHref=()=>tours.some(t=>here==='/'+t.id+'/')||here==='/travel/'?'#request':here==='/contact/'?'#brief':P('/contact/')+'#brief';
// Footer: brand and request, the areas, a few journeys, the company and its registered address, then a
// full-width VALTENOR signature and a closing line with the copyright, Istanbul's coordinates and the language switch.
const foot=()=>{
 const links=items=>`<ul>${items.map(([href,text])=>`<li><a href="${href}">${text}</a></li>`).join('')}</ul>`;
 const journeys=['istanbul','cappadocia','kyoto','kenya','iceland'].map(id=>tours.find(t=>t.id===id));
 return `<footer class=site-foot><div class=foot-in><div class=foot-cols>`
  +`<div class=foot-brand><a class="brand" href="${P('/')}" aria-label="${T.home}">${mark}${wordmark}</a><p>${T.footNote}</p><a class=foot-cta href="${requestHref()}"><span>${T.headCta}</span><span class=head-go aria-hidden=true>↗</span></a></div>`
  +`<nav class=foot-links aria-label="${T.navSectors}"><h2>${T.navSectors}</h2>${links(sectors.map(s=>[P('/'+s.id+'/'),s.name]))}</nav>`
  +`<nav class=foot-links aria-label="${T.navTravel}"><h2>${T.navTravel}</h2>${links([...journeys.map(x=>[P('/'+x.id+'/'),x.place]),[P('/travel/#atlas'),T.atlasTitle+' ↗']])}</nav>`
  +`<div class="foot-links foot-company"><h2>${T.footCompany}</h2>${links([[P('/about/'),T.navAbout],[P('/contact/'),T.navContact],[P('/privacy/'),L.privacyNav]])}<address><span>${T.addressEyebrow}</span>${legalAddress}</address><a class=foot-map href="${addressMap}" target=_blank rel="noopener noreferrer">${T.mapAddress} ↗</a></div>`
  +`</div><div class=foot-word aria-hidden=true>${[...'VALTENOR'].map(c=>`<span>${c}</span>`).join('')}</div>`
  +`<div class=foot-bottom><span>© ${new Date().getFullYear()} ${legalName}</span><span class=foot-geo>${T.cityName} · <span dir=ltr>${tours.find(t=>t.id==='istanbul').coords}</span></span>${switcher()}<a class=to-top href="#top">${T.toTop}<span aria-hidden=true>↑</span></a></div>`
  +`</div></footer>`;
};
const shell=(title,desc,body,page='',meta={})=>`<!doctype html><html lang=${lang}${rtl.includes(lang)?' dir=rtl':''}><head><meta charset=utf-8>${meta.early||''}<meta name=viewport content="width=device-width,initial-scale=1"><title>${title}</title><meta name=description content="${attr(desc)}">${meta.noindex?'<meta name=robots content=noindex>':`<meta name=robots content="index,follow,max-image-preview:large"><link rel=canonical href="${SITE+P(here)}">${langs.map(l=>`<link rel=alternate hreflang=${l} href="${SITE+prefix(l)+here}">`).join('')}<link rel=alternate hreflang=x-default href="${SITE+here}">`}<meta name=theme-color content="#111511"><meta property="og:type" content="website"><meta property="og:site_name" content="VALTENOR">${meta.noindex?'':`<meta property="og:url" content="${SITE+P(here)}">`}<meta property="og:title" content="${attr(title)}"><meta property="og:description" content="${attr(desc)}"><meta property="og:image" content="${SITE+A+meta.og}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${attr(meta.ogAlt)}"><meta property="og:locale" content="${(T.ogLocale||T.locale).replace('-','_')}">${langs.filter(l=>l!==lang).map(l=>`<meta property="og:locale:alternate" content="${(ui[l].ogLocale||ui[l].locale).replace('-','_')}">`).join('')}<meta name=twitter:card content=summary_large_image><meta name=twitter:image content="${SITE+A+meta.og}"><script type=application/ld+json>${json({'@context':'https://schema.org','@graph':[org,...(meta.ld||[])]})}</script><link rel=icon href="${V('logo.svg')}"><link rel=apple-touch-icon href="/assets/apple-touch-icon.png"><script>/* Logo curtain: full entrance on the first page of a visit, a short one after moving between pages. */try{var d=document.documentElement,s=sessionStorage;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){if(s.getItem('vt'))d.classList.add('veil','veil-arrive');else if(!s.getItem('seen'))d.classList.add('veil','veil-intro')}s.removeItem('vt');s.setItem('seen','1')}catch(e){}</script><link rel=preload href="/assets/fonts/jost-latin.woff2" as=font type=font/woff2 crossorigin>${rtl.includes(lang)?'<link rel=preload href="/assets/fonts/noto-kufi-arabic.woff2" as=font type=font/woff2 crossorigin>':''}<link rel=stylesheet href="${V('style.css')}"><link rel=stylesheet href="${V('corporate.css')}"><link rel=stylesheet href="${V('service-guide.css')}"><link rel=stylesheet href="${V('choice.css')}"><link rel=stylesheet href="${V('motion.css')}">${rtl.includes(lang)?`<link rel=stylesheet href="${V('rtl.css')}">`:''}</head><body id=top data-page="${page}"${page?` style="--accent:${tours.find(t=>t.id===page)?.color||sectors.find(x=>x.id===page.split('/')[0])?.tone||"#dfe9bb"}"`:''}><div id=veil aria-hidden=true><div class=veil-box><span class=brand>${mark}${wordmark}</span><i class=veil-line></i></div></div>${masthead()}${body}<script id=i18n type=application/json>${json(T.client)}</script><script type=module src="${V('main.mjs')}"></script><script type=module src="${V('corporate.mjs')}"></script><script type=module src="${V('choice.mjs')}"></script><script type=module src="${V('motion.mjs')}"></script><script type=module src="${V('head.mjs')}"></script></body></html>`;
// Writes one page; `here` is set first so the language switcher in nav() links to this same page.
function out(path,title,desc,body,page='',meta={}){
 here=path;sitemap.push({lang,path});
 const dir='dist'+prefix(lang)+path;mkdirSync(dir,{recursive:true});
 const html=body(),og='og/'+lang+'-'+(path==='/'?'home':path.slice(1,-1).replace(/\//g,'-'))+'.jpg';
 // The cover repeats what the page opens with: the atlas heading on /travel/ (its hero is a slideshow), else the hero.
 const m=html.match(/id=atlas><div class=section-top><div><div class=eyebrow>([^<]*)<\/div><h2>([\s\S]*?)<\/h2><\/div><p>([\s\S]*?)<\/p>/)||html.match(/class="?eyebrow[^>]*>((?:[^<]|<\/?span[^>]*>)*)<\/div><h1[^>]*>([\s\S]*?)<\/h1>(?:<p[^>]*>([\s\S]*?)<\/p>)?/)||[];
 const cover={file:og,lang,dir:rtl.includes(lang)?'rtl':'ltr',photo:(meta.image||A+'istanbul.webp').slice(A.length),kicker:plain(m[1]||''),title:plain(m[2]||'VALTENOR'),lead:plain(m[3]||desc),accent:tours.find(t=>t.id===page)?.color||sectors.find(x=>x.id===page.split('/')[0])?.tone||'#dfe9bb'};
 covers.push(cover);
 const doc=shell(title,desc,html,page,{...meta,og,ogAlt:cover.title.replace(/\n/g,' ')+' | VALTENOR İstanbul'});
 // Right-to-left pages point their arrows the other way (these glyphs are not mirrored by the browser).
 writeFileSync(dir+'index.html',rtl.includes(lang)?doc.replace(/→/g,'←').replace(/↗/g,'↖'):doc);
}
const amount=x=>x.price?T.from(T.price(x.price)):T.onRequest;
const form=t=>`<section class="request section" id=request><div><div class=eyebrow>${T.formEyebrow}</div><h2>${T.formTitle}</h2><p>${T.formLead}</p></div><form id="inquiry" novalidate><label>${T.direction}<select name=direction required>${tours.map(x=>`<option ${x.id===t?.id?'selected':''}>${x.place}</option>`).join('')}</select></label><div class=pair><label>${T.startDate}<input type=date name=start></label><label>${T.travelers}<input type=number min=1 max=24 value=2 name=travelers required></label></div><label>${T.wishes}<textarea name=notes maxlength=700 placeholder="${T.wishesPh}" rows=3></textarea></label><button class=pill type=submit>${T.prepare} <span>↗</span></button><div id=inquiry-result hidden><textarea readonly aria-label="${T.yourRequest}" id=inquiry-text rows=5></textarea><div class=pair><button class=secondary type=button id=copy>${T.copy}</button><button class=secondary type=button id=download>${T.download}</button></div></div><small id=contact-status role=status>${T.formNote}</small></form></section>`;
const method=`<section class="method section" id=method><div><div class=eyebrow>${T.methodEyebrow}</div><h2>${T.methodTitle}</h2></div><div><p class=lede>${T.methodLede}</p><div class=steps>${T.steps.map(([h,p],i)=>`<article><span>${n2(i+1)}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></div></section>`;
const modal=`<dialog id=explore-dialog aria-labelledby=dialog-title><button class="round close" aria-label="${T.close}">×</button><img id=dialog-img alt="" width=1920 height=1080><div class=dialog-body><div id=dialog-tag class=eyebrow></div><h2 id=dialog-title></h2><p id=dialog-desc></p><dl id=dialog-meta></dl><div class=dialog-actions><a class=pill id=dialog-link>${T.fullRoute} <span>↗</span></a><a class=secondary id=dialog-request>${T.prepare}</a></div></div></dialog>`;
// Content blocks shared by several pages. Their scroll entrances are added by motion.mjs.
const head=(eyebrow,title,lead='')=>`<div class=section-top><div><div class=eyebrow>${eyebrow}</div><h2>${title}</h2></div>${lead?`<p>${lead}</p>`:''}</div>`;
const numbered=(items,cls='')=>`<ol class="numbered ${cls}">${items.map(([h,p],i)=>`<li><span>${n2(i+1)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
const countries=new Set(ruTours.map(t=>t.country)).size,serviceCount=Object.values(services).flat().length;
const stats=()=>`<ul class=stats aria-label="${T.statsLabel}">${[countries,tours.length,sectors.length,serviceCount].map((n,i)=>`<li><b class=stat-num style="--to:${n}"><span>${n}</span></b><span>${T.stats[i]}</span></li>`).join('')}</ul>`;
const included=()=>`<section class="section included" id=included>${head(T.includedEyebrow,T.includedTitle)}<div class=included-lists><div><h3>${T.includedShort}</h3><ul class=yes>${T.included.map(t=>`<li>${t}</li>`).join('')}</ul></div><div><h3>${T.notIncludedTitle}</h3><ul class=no>${T.notIncluded.map(t=>`<li>${t}</li>`).join('')}</ul></div></div></section>`;
// Destination names split into words so the route headline can rise in word by word (CSS only, no script needed).
const words=t=>t.split(' ').map((w,j)=>`<span class=word style="--j:${j}"><b>${w}</b></span>`).join(' ');
function placeGallery(x){
 const slides=places[x.id].map(([stop,detail,alt],i)=>({stop,name:x.stops[stop],detail,alt,src:V(`places/${x.id}-${i+1}.webp`)}));
 const icon=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
 const arrow=icon('M4 12h16m-7-7 7 7-7 7');
 return `<section id=places class=feature-scene aria-labelledby=places-title>
 <div class=map-box>
  <div class=place-view>
   ${slides.map(({src,alt},i)=>`<img class=place-photo src="${src}" alt="${attr(alt)}" width=1536 height=1024 loading=lazy draggable=false aria-hidden="${!!i}">`).join('')}
   <div class=place-caption aria-live=polite aria-atomic=true>
    <span class=place-count><span>01</span><span>${n2(slides.length)}</span></span>
    <span class=place-name>${slides[0].name}</span>
   </div>
   <div class=place-controls>
    <button type=button class=round aria-label="${T.prevSlide}" data-step="-1">${arrow}</button>
    <button type=button class=round aria-label="${T.nextSlide}" data-step="1">${arrow}</button>
   </div>
  </div>
  <div class=route-map data-points="${attr(mapPoints(x))}" role=region aria-label="${attr(T.mapOf+x.place)}" hidden><p class=map-fallback>${T.mapLoading}</p></div>
  <button type=button class=place-toggle aria-expanded=false>
   <span>${icon('m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16')}${T.map}</span>
   <span hidden>${icon('M3 4h18v16H3zm0 12 5-5 4 4 3-3 6 6M15 8h.1')}${T.toSlides}</span>
  </button>
 </div>
 <div class=map-side>
  <h3 class=eyebrow id=places-title>${T.keyPlaces}</h3>
  <ol class=stop-list>${slides.map(({src,stop,name,detail},i)=>`
   <li><button class=place-choice type=button data-stop="${stop}" aria-pressed="${!i}">
    <img src="${src}" width=84 height=62 alt="" loading=lazy>
    <span>${name}<small>${detail}</small></span>
   </button></li>`).join('')}
  </ol>
  <p class=map-note hidden>${T.mapNote}</p>
  <a class=secondary href="${gmaps(x)}" target=_blank rel="noopener noreferrer">${T.gmaps}</a>
 </div>
</section>`;
}

// Travel catalogue. The carousel and search script read the localized tour list from #tours-data.
const tourData=tours.map(x=>({id:x.id,fx:(focus[x.id]??50)+'%',url:P('/'+x.id+'/'),country:x.country,title:x.title,place:x.place,tag:x.tag,kind:x.kind,color:x.color,coords:x.coords,intro:x.intro,season:x.season,duration:T.duration(x.days),group:T.people(x.group),price:x.price?T.fromDialog(T.price(x.price)):T.onRequest}));
const cards=tours.map((x,i)=>`<button type=button class="filmcard" data-index=${i} aria-pressed=${!i} aria-label="${attr(x.country+': '+x.place)}"><img src="${A+x.id}-card.webp" alt="" width=480 height=540 loading=${i<4?'eager':'lazy'}><span class=film-info><small>${x.country}</small><strong>${x.short}</strong><small>${T.duration(x.days)}</small></span></button>`).join('');
// Travel cards: a portrait photo with the copy over it. The world-card and world-link classes keep the filter,
// the photo zoom and the opening transition of main.mjs and corporate.mjs working.
const travelCard=(x,i)=>`<article class="world-card trip-card" data-world="${x.id}" style="--accent:${x.color}"><a class="world-link scene-card" href="${P('/'+x.id+'/')}"><div class=scene-media><img src="${A+x.id}.webp" srcset="${A+x.id}-card.webp 480w, ${A+x.id}.webp 1920w" sizes="(max-width:699px) 75vw, 30vw" alt="" width=480 height=540 loading=lazy></div><div class=trip-top><span class=trip-kind>${x.tag}</span><span class=trip-index>${n2(i+1)}</span></div><div class=world-copy><span class=eyebrow>${x.country}</span><div class=trip-title><h3>${x.place}</h3><span class=trip-go aria-hidden=true>↗</span></div><div class=trip-more><p>${x.intro}</p></div><div class=world-meta><span>${T.duration(x.days)}</span><span>${amount(x)}</span></div></div></a></article>`;
// Quick request: option chips (area or service, then timing) and a few words; the contact form opens with them filled in.
// A plain GET form, so it also works without JavaScript; corporate.mjs types example requests into the hint.
const composer=({sector,service,options}={})=>`<form class=composer novalidate action="${P('/contact/')}#brief" method=get aria-label="${attr(T.composeLabel)}">${sector?`<input type=hidden name=sector value="${sector}">`:''}${service?`<input type=hidden name=service value="${service}">`:''}${options?`<fieldset><legend>${options.legend}</legend><div class=chips>${options.items.map(([v,t])=>`<label class=chip><input type=radio name=${options.name} value="${attr(v)}"><span>${t}</span></label>`).join('')}</div></fieldset>`:''}<fieldset><legend>${T.composeWhen}</legend><div class=chips>${T.times.map(t=>`<label class=chip><input type=radio name=time value="${attr(t)}"><span>${t}</span></label>`).join('')}</div></fieldset><label class=compose-note><span>${T.composeNote}</span><textarea name=goal rows=2 maxlength=1000 placeholder="${attr(T.examples[sector||'travel'])}" data-examples="${attr(JSON.stringify(sector?{[sector]:T.examples[sector]}:T.examples))}"></textarea></label><div class=compose-foot><button class=pill type=submit>${T.composeSend} <span aria-hidden=true>↗</span></button><small>${T.composeHint}</small></div></form>`;
const faqAside=href=>`<div class=faq-aside><div class=eyebrow>${T.faqAsideEyebrow}</div><p>${T.faqAsideText}</p><a class=secondary href="${href}">${T.faqAsideLink}</a></div>`;
// Photo link cards for neighbouring areas and services; a card without an image gets the compass pattern.
const linkCard=({href,img,label,name,tone})=>`<a class="link-card scene-card${img?'':' link-card-all'}" href="${href}"${tone?` style="--accent:${tone}"`:''}>${img?`<img src="${A+img}.webp" alt="" width=1920 height=1080 loading=lazy>`:''}<span class=link-copy><span class=eyebrow>${label}</span><b>${name}</b></span><span class=trip-go aria-hidden=true>↗</span></a>`;
// Last card of the atlas: a route made to order, leading to the request form.
const customCard=`<article class="world-card trip-card trip-custom"><a class=trip-custom-link href="#request"><div class=trip-top><span class=trip-kind>${T.customKind}</span></div><div class=world-copy><span class=eyebrow>${T.customEyebrow}</span><div class=trip-title><h3>${T.customTitle}</h3><span class=trip-go aria-hidden=true>↗</span></div><p>${T.customText}</p></div></a></article>`;
const travelCards=tours.map(travelCard).join('');
// Short names trimmed to three letters so the columns line up (English gives "Sept").
const monthName=(m,style)=>new Intl.DateTimeFormat(T.locale,{month:style}).format(new Date(2026,m-1,1)).replace('.','').slice(0,T.monthChars??3);
const seasons=`<section class="section seasons" id=seasons>${head(T.calendarEyebrow,T.calendarTitle,T.calendarLead)}<div class=season-list><div class=season-head aria-hidden=true><span></span><div class=months>${[...Array(12)].map((_,i)=>`<span><b>${monthName(i+1,'short')}</b><i>${monthName(i+1,'narrow')}</i></span>`).join('')}</div></div>${tours.map(x=>`<a class=season-row href="${P('/'+x.id+'/')}" style="--accent:${x.color}"><span class=season-name>${x.place}<small>${T.calendarSeason}: ${x.season}</small></span><span class=season-bars aria-hidden=true>${[...Array(12)].map((_,i)=>`<i${bestMonths[x.id].includes(i+1)?' class=on':''} style="--m:${i}"></i>`).join('')}</span></a>`).join('')}</div></section>`;
const first=tours[0];
const catalogue={'@type':'ItemList',name:T.seoTravel.split(' | ')[0],itemListElement:tours.map((x,i)=>({'@type':'ListItem',position:i+1,url:SITE+P('/'+x.id+'/'),name:x.place}))};
out('/travel/',T.seoTravel,T.travelDesc,()=>`<main><section class=hero id=hero aria-label="${T.carousel}"><div class=backdrops><img class=shown${fx('dolomites')} src="${A}dolomites.webp" alt="" fetchpriority=high width=1920 height=1080><img alt="" width=1920 height=1080></div><div class=shade></div><div class=hero-grain></div><div class=hero-inner><div id=hero-copy class=hero-copy><div class="eyebrow hero-kicker" id=hero-kicker>${first.country} / ${first.place.toLocaleUpperCase(T.locale)}</div><h1 id=hero-title>${first.title.replace(' ','<br>')}</h1><p id=hero-desc>${first.intro}</p><button id=explore class=pill type=button>${T.explore} <span>↗</span></button></div><div class=film-deck><div class=film-label><span>${T.atlasLabel}</span><span>${T.routesCount(tours.length)}</span></div><div class=film-track>${cards}</div><div class=hero-controls><span id=count aria-live=off>01 / ${n2(tours.length)}</span><div class=progress><span></span></div><button class=round id=prev aria-label="${T.prevDest}">‹</button><button class=round id=next aria-label="${T.nextDest}">›</button><button class=round id=play aria-label="${T.pause}">Ⅱ</button></div></div></div><div class=hero-bottom><a href="#atlas">${T.catalog} <span>↓</span></a><span id=coords dir=ltr>${first.coords}</span></div></section>
<section class="search-wrap" aria-label="${T.searchLabel}"><form id=search novalidate><label>${T.where}<select name=where><option value="">${T.allDest}</option>${tours.map(t=>`<option value="${t.id}">${t.place}</option>`).join('')}</select></label><label>${T.fromDate}<input name=date type=date aria-label="${T.startDate}"></label><label>${T.travelers}<input type=number name=people min=1 max=24 value=2></label><label>${T.format}<select name=type><option value="">${T.anyFormat}</option>${Object.entries(T.kinds).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><button class=search-btn type=submit aria-label="${T.findTrip}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" width=24><circle cx=10 cy=10 r=6></circle><path d="m14.8 14.8 5 5"></path></svg></button></form></section>
<section class="atlas section" id=atlas><div class=section-top><div><div class=eyebrow>${T.atlasEyebrow}</div><h2>${T.atlasTitle}</h2></div><p>${T.atlasLead}</p></div><p id=filter-description role=status></p><div class="world-grid trip-grid">${travelCards}${customCard}</div></section>${seasons}${included()}${method}${form()}</main>${modal}${foot()}<script id=tours-data type=application/json>${json(tourData)}</script>`,'',{image:A+'dolomites.webp',ld:[crumbs([T.travelTitle,'/travel/']),catalogue]});

for(const x of tours){
 const r=C.route(x.id),url=SITE+P('/'+x.id+'/');
 const trip={'@type':'TouristTrip',name:x.place,description:x.intro,url,image:SITE+A+x.id+'.webp',provider:{'@id':org['@id']},
  itinerary:{'@type':'ItemList',numberOfItems:x.stops.length,itemListElement:x.stops.map((name,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'TouristAttraction',name,geo:{'@type':'GeoCoordinates',latitude:geo[x.id][i][0],longitude:geo[x.id][i][1]}}}))},
  ...(x.price?{offers:{'@type':'Offer',price:x.price,priceCurrency:'EUR',url}}:{})};
 out('/'+x.id+'/',T.seoRoute(x.place,countryTitle(x.country)),x.price?T.routeDesc(x.intro,x.days,T.from(T.price(x.price))):x.intro,()=>`<main><section class="destination" style="--accent:${x.color}"><img class=dest-image${fx(x.id)} src="${A+x.id}.webp" alt="${attr(x.place)}" width=1920 height=1080 fetchpriority=high><div class=shade></div><div class=dest-hero><a class=back href="${P('/travel/#atlas')}">${T.backAll}</a><div class=eyebrow>${x.country} / <span dir=ltr>${x.coords}</span></div><h1>${words(x.place)}</h1><p>${x.intro}</p><a class=pill href="#request">${T.prepare} <span>↗</span></a></div></section>
<section class="section expedition"><div class=section-top><div><div class=eyebrow>${T.aboutRoute}</div><h2>${T.profile}</h2></div><p>${x.note}</p></div><dl class=trip-facts><div><dt>${T.factDuration}</dt><dd>${T.duration(x.days)}</dd></div><div><dt>${T.factSeason}</dt><dd>${x.season}</dd></div><div><dt>${T.factGroup}</dt><dd>${T.people(x.group)}</dd></div><div><dt>${T.factPrice}</dt><dd>${amount(x)}</dd></div></dl><div class=detail-grid><article><h3>${T.startFinish}</h3><p>${r.start}</p></article><article><h3>${T.level}</h3><p>${r.level}</p></article><article><h3>${T.bring}</h3><p>${r.bring}</p></article></div>${placeGallery(x)}</section>
${C.extras?.[x.id]?`<section class="section highlights">${head(T.highlightsEyebrow,T.highlightsTitle)}${numbered(C.extras[x.id].highlights,'four')}<div class=stay><div class=eyebrow>${T.stayTitle}</div><p>${C.extras[x.id].stay}</p></div></section>`:''}
<section class="section program"><div class=eyebrow>${T.programEyebrow}</div><h2>${T.programTitle}</h2><ol class=daylist>${r.days.map((m,j)=>`<li><span>${T.day} ${n2(j+1)}</span><p>${m}</p></li>`).join('')}</ol></section>
${included()}
<section class="section faq"><div><div class=eyebrow>${T.tripFaqEyebrow}</div><h2>${T.tripFaqTitle}</h2>${faqAside('#request')}</div><div>${T.tripFaq.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>${form(x)}</main>${foot()}`,x.id,{image:A+x.id+'.webp',ld:[crumbs([T.travelTitle,'/travel/'],[x.place,'/'+x.id+'/']),trip]});
}

const deck=s=>`<a class="sector-tile scene-card tone-${s.id}" href="${P('/'+s.id+'/')}" style="--tone:${s.tone}"><img src="${A+s.asset}.webp" alt="" width=1920 height=1080 loading=lazy><div class=tile-veil></div><div class=tile-copy><div class=eyebrow>${s.short}</div><h3>${s.name}</h3><p>${s.desc}</p><span class=tile-action>${T.openSector}</span></div></a>`;
const sectorHero=(eyebrow,title,desc,img,link,text)=>`<section class="sector-hero portal-hero"><img class=portal-photo${fx(img)} src="${A+img}.webp" alt="" width=1920 height=1080 fetchpriority=high><div class=portal-veil></div><div class=portal-content><div class=eyebrow>${eyebrow}</div><h1>${title}</h1><p>${desc}</p>${link?`<a class=pill href="${link}">${text}</a>`:''}</div></section>`;
const wrapped=body=>`<main id=main>${body}</main>${foot()}`;
const serviceURL=(s,y)=>P(`/${s.id}/${y.id}/`);
const svcCard=(s,y,i)=>`<article class="world-card trip-card service-card" style="--accent:${s.tone}"><a class="world-link scene-card" href="${serviceURL(s,y)}"><div class=scene-media><img src="${A+y.asset}.webp" alt="" width=1920 height=1080 loading=lazy></div><div class=trip-top><span class=trip-kind>${s.short}</span><span class=trip-index>${n2(i+1)}</span></div><div class=world-copy><div class=trip-title><h3>${y.name}</h3><span class=trip-go aria-hidden=true>↗</span></div><div class=trip-more><p>${y.lead}</p></div><div class=world-meta><span>${T.serviceTerms}</span></div></div></a></article>`;
// Published only once real, consented client reviews are added to services.mjs.
// About page: a full-width photo of the city, the six areas as a switcher, and the client reviews section.
const aboutBand=()=>{const [,name,alt]=places.istanbul[1];return `<figure class=photo-band><img src="${V('places/istanbul-2.webp')}" alt="${attr(alt)}" width=1536 height=1024 loading=lazy><figcaption><span class=eyebrow>${T.cityName}</span>${name}</figcaption></figure>`};
const expertise=()=>{
 const items=s=>s.id==='travel'?['istanbul','cappadocia','kyoto'].map(id=>tours.find(t=>t.id===id)).map(x=>[P('/'+x.id+'/'),x.place]):services[s.id].map(y=>[serviceURL(s,y),y.name]);
 return `<section class="section expertise" id=expertise>${head(T.expertEyebrow,T.expertTitle,T.expertLead)}<div class=xp><div class=xp-tabs role=tablist aria-label="${T.expertLabel}">${sectors.map((s,i)=>`<button type=button role=tab id=xp-tab-${s.id} aria-controls=xp-${s.id} aria-selected=${i?'false':'true'} tabindex=${i?-1:0} style="--tone:${s.tone}"><span class=xp-num>${n2(i+1)}</span><span class=xp-name>${s.name}</span><span class=xp-slogan>${s.slogan}</span></button>`).join('')}</div>`
  +`<div class=xp-panels>${sectors.map((s,i)=>`<article class=xp-panel id=xp-${s.id} role=tabpanel aria-labelledby=xp-tab-${s.id} style="--accent:${s.tone}"><figure class=xp-media><img src="${A+s.asset}.webp" alt="" width=1920 height=1080 loading=lazy${fx(s.asset)}></figure><div class=xp-copy><span class=eyebrow>${n2(i+1)} / ${n2(sectors.length)} · ${s.short}</span><h3>${s.name}</h3><p>${s.desc}</p><h4>${s.id==='travel'?T.expertRoutes:T.expertServices}</h4><ul>${items(s).map(([href,name])=>`<li><a href="${href}">${name}<span aria-hidden=true>↗</span></a></li>`).join('')}</ul><a class=secondary href="${P('/'+s.id+'/')}">${T.expertOpen}</a></div></article>`).join('')}</div></div></section>`;
};
// Real reviews only (customerReviews in services.mjs, added with each client's consent); until then the section
// invites past clients to write one. The form prepares a text to send; nothing is published automatically.
const reviewsAbout=()=>`<section class="section voice about-voice" id=reviews><div class=voice-head><div class=eyebrow>${T.reviewsAboutEyebrow}</div><h2>${customerReviews.length?T.reviews:T.reviewsAboutTitle}</h2><p>${T.reviewsAboutText}</p></div>${customerReviews.length?`<div class=review-row>${customerReviews.map(r=>`<figure><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.attribution)}</figcaption></figure>`).join('')}</div>`:''}<form id=review-form class=review-card novalidate><label>${T.area}<select name=sector>${sectors.map(y=>`<option>${y.name}</option>`).join('')}</select></label><label>${T.yourReview}<textarea name=review rows=4 maxlength=1000 required placeholder="${T.reviewPh}"></textarea></label><button type=submit class=pill>${T.draft} <span aria-hidden=true>↗</span></button><div id=review-out hidden><textarea id=review-text readonly rows=5 aria-label="${T.reviewCopyLabel}"></textarea><button class=secondary type=button id=review-copy>${T.copy}</button></div><p id=review-status class=fine role=status>${T.reviewNote}</p></form></section>`;
const reviews=()=>!customerReviews.length?'':`<section class="section voice" id=reviews><div><div class=eyebrow>${T.reviewsEyebrow}</div><h2>${T.reviews}</h2><p>${T.reviewsLead}</p><div class=review-grid>${customerReviews.map(r=>`<figure><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.attribution)}</figcaption></figure>`).join('')}</div></div><details class=review-box><summary>${T.writeReview}</summary><form id=review-form novalidate><label>${T.area}<select name=sector>${sectors.map(y=>`<option>${y.name}</option>`).join('')}</select></label><label>${T.yourReview}<textarea name=review rows=4 maxlength=1000 required placeholder="${T.reviewPh}"></textarea></label><button type=submit class=pill>${T.draft}</button><div id=review-out hidden><textarea id=review-text readonly rows=5 aria-label="${T.reviewCopyLabel}"></textarea><button class=secondary type=button id=review-copy>${T.copy}</button></div><p id=review-status class=fine role=status>${T.reviewNote}</p></form></details></section>`;

out('/',T.seoHome,T.homeDesc,()=>wrapped(`
<section class="corporate-hero portal-hero"><img class=portal-photo${fx('istanbul')} src="${A}istanbul.webp" alt="" width="1920" height="1080" fetchpriority=high><div class=portal-veil></div><div class=portal-content><div class=eyebrow>${T.homeEyebrow}</div><h1>${T.homeH1}</h1><p>${T.homeLead}</p><div class=hero-actions><a class=pill href="#sectors">${T.chooseSector}</a><a class=hero-quiet href="${P('/contact/#brief')}">${T.prepare}</a>${customerReviews.length?`<a class=hero-quiet href="#reviews">${T.reviews}</a>`:''}</div></div><div class=portal-caption>${T.homeCaption}</div></section>
<div class=marquee role=region aria-label="${T.destinations}"><div class=marquee-track>${[0,1].map(copy=>`<ul${copy?' aria-hidden=true':''}>${tours.map(x=>`<li><a href="${P('/'+x.id+'/')}"${copy?' tabindex=-1':''}>${x.place}</a></li>`).join('')}</ul>`).join('')}</div></div>
<section class="section showcase" aria-label="${T.showcaseLabel}"><div class=section-top><div><div class=eyebrow>${T.startEyebrow}</div><h2>${T.startTitle}</h2></div><p>${T.startLead}</p></div><div class=showcase-grid><a class="showcase-card scene-card" href="${P('/travel/#atlas')}"><img src="${A}kenya.webp" loading=lazy alt="" width=1920 height=1080><div><div class=eyebrow>${T.card1Eyebrow}</div><h3>${T.card1Title}</h3><p>${T.card1Text}</p><span class=details-label>${T.card1Link}</span></div></a><a class="showcase-card scene-card" href="${P('/business/#scope')}"><img src="${A}business.webp" loading=lazy alt="" width=1920 height=1080><div><div class=eyebrow>${T.card2Eyebrow}</div><h3>${T.card2Title}</h3><p>${T.card2Text}</p><span class=details-label>${T.card2Link}</span></div></a></div></section>
<section class="section featured">${head(T.featuredEyebrow,T.featuredTitle,T.featuredLead)}<div class="world-grid trip-grid featured-grid">${['istanbul','kyoto','kenya'].map((id,i)=>travelCard(tours.find(t=>t.id===id),i)).join('')}</div><a class=secondary href="${P('/travel/#atlas')}">${T.featuredLink}</a></section>
<section class="section why">${head(T.whyEyebrow,T.whyTitle)}${numbered(T.why,'four')}${stats()}</section>
<section class="section divisions" id=sectors><div class=section-top><div><div class=eyebrow>${T.sectorsEyebrow}</div><h2>${T.sectorsTitle}</h2></div><p>${T.sectorsLead}</p></div><div class=sector-grid>${sectors.map(deck).join('')}</div></section>
<section class="section process">${head(T.processEyebrow,T.processTitle)}${numbered(T.process,'four timeline')}</section>
<section class="section hub"><div class=hub-copy><div class=eyebrow>${T.hubEyebrow}</div><h2>${T.hubTitle}</h2><p>${T.hubText}</p></div><figure class=hub-media><img src="${V('places/istanbul-1.webp')}" alt="${attr(T.hubAlt)}" width=1536 height=1024 loading=lazy></figure></section>
${customerReviews.length?reviews():reviewsAbout()}
<section class="section action-panel"><div><div class=eyebrow>${T.nextEyebrow}</div><h2>${T.nextTitle}</h2><p>${T.nextLead}</p><div class=panel-office><span class=eyebrow>${T.addressEyebrow}</span><p>${legalAddress}</p><a class=secondary href="${addressMap}" target=_blank rel="noopener noreferrer">${T.openMap}</a></div></div>${composer({options:{legend:T.area,name:'sector',items:sectors.map(y=>[y.id,y.short])}})}</section>`),'',{ld:[{'@type':'WebSite','@id':SITE+'/#site',name:'VALTENOR',url:SITE+'/',inLanguage:langs,publisher:{'@id':org['@id']}}]});

for(const s of sectors.filter(s=>s.id!=='travel')){
 out('/'+s.id+'/',T.seoSector(s.name),s.desc,()=>wrapped(`${sectorHero(s.name,s.slogan,s.desc,s.asset,'#scope',T.discuss)}
 <section class="section sector-overview" id=scope><div class=section-top><div><div class=eyebrow>${s.name}</div><h2>${T.discuss}</h2></div><p>${T.discussLead}</p></div><div class="world-grid trip-grid service-grid">${services[s.id].map((y,i)=>svcCard(s,y,i)).join('')}</div></section>
 <section class="section sector-process"><div><div class=eyebrow>${T.briefEyebrow}</div><h2>${T.briefTitle}</h2><dl class=brief-list><div><dt>${T.provide}</dt><dd>${s.inputs}</dd></div><div><dt>${T.agree}</dt><dd>${T.agreeText}</dd></div><div><dt>${T.receive}</dt><dd>${s.deliverable}</dd></div></dl></div>${composer({sector:s.id,options:{legend:T.service,name:'service',items:services[s.id].map(y=>[y.id,y.name])}})}</section>
 <section class="section process">${head(T.sectorProcessEyebrow,T.sectorProcessTitle)}${numbered(T.sectorSteps,'four timeline')}</section>
 <section class="section faq"><div><div class=eyebrow>${T.faqEyebrow}</div><h2>${T.faqTitle}</h2>${faqAside(P('/contact/')+'?sector='+s.id+'#brief')}</div><div>${s.faq.map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
 <aside class="section related-nav"><h2>${T.otherSectors}</h2><div class=link-cards>${sectors.filter(y=>y.id!==s.id).map(y=>linkCard({href:P('/'+y.id+'/'),img:y.asset,label:y.short,name:y.name,tone:y.tone})).join('')}</div></aside>`),s.id,{image:A+s.asset+'.webp',ld:[crumbs([s.name,'/'+s.id+'/']),service(s.name,s.desc,s.asset)]});
 for(const y of services[s.id]){
  out(`/${s.id}/${y.id}/`,T.seoService(y.name),y.lead,()=>wrapped(`${sectorHero(s.name,y.name,y.lead,y.asset,'#service-coverage',T.details)}
  <section class="section sector-overview" id=service-coverage><a class=back href="${P('/'+s.id+'/#scope')}">${T.allServices}${s.name}</a><div class=section-top><div><div class=eyebrow>${T.forWhomEyebrow}</div><h2>${T.forWhom}</h2></div><p>${y.fit}</p></div><div class="service-checklists"><article><h3>${T.discuss}</h3><ol>${y.scope.map(t=>`<li>${t}</li>`).join('')}</ol></article><article><h3>${T.prepareList}</h3><ul>${y.inputs.map(t=>`<li>${t}</li>`).join('')}</ul></article></div></section>
  <section class="section sector-process"><div><div class=eyebrow>${T.startEyebrow2}</div><h2>${T.startTitle2}</h2><dl class=brief-list><div><dt>${T.inputs}</dt><dd>${T.inputsText}</dd></div><div><dt>${T.approval}</dt><dd>${T.approvalText}</dd></div><div><dt>${T.resultFormat}</dt><dd>${y.result}</dd></div></dl></div>${composer({sector:s.id,service:y.id})}</section>
  <section class="section faq"><div><div class=eyebrow>${T.termsEyebrow}</div><h2>${T.termsTitle}</h2>${faqAside(P('/contact/')+'?sector='+s.id+'&amp;service='+y.id+'#brief')}</div><div><details open><summary>${y.question}</summary><p>${y.answer}</p></details><details><summary>${T.costQ}</summary><p>${T.costA}</p></details></div></section>
  <aside class="section related-nav"><h2>${T.moreInSection}</h2><div class=link-cards>${services[s.id].filter(z=>z!==y).map(z=>linkCard({href:serviceURL(s,z),img:z.asset,label:s.short,name:z.name,tone:s.tone})).join('')}${linkCard({href:P('/'+s.id+'/')+'#scope',label:s.name,name:T.allServicesCard,tone:s.tone})}</div></aside>`),s.id+'/'+y.id,{image:A+y.asset+'.webp',ld:[crumbs([s.name,'/'+s.id+'/'],[y.name,`/${s.id}/${y.id}/`]),service(y.name,y.lead,y.asset,s.name)]});
 }
}

out('/about/',T.aboutTitle+' | VALTENOR İstanbul',T.aboutDesc,()=>wrapped(`${sectorHero(T.aboutEyebrow,T.aboutH1,T.aboutLead,'istanbul',P('/contact/'),T.contactsAndRequest)}
 <section class="section corp-intro who"><div><div class=eyebrow>${T.whoEyebrow}</div><h2>${T.whoTitle}</h2></div><div><p class=who-text>${T.whoText}</p>${stats()}</div></section>
 ${aboutBand()}
 ${expertise()}
 <section class="section approach"><div class=approach-side><div class=eyebrow>${T.approachEyebrow}</div><h2>${T.approachTitle}</h2><figure class=approach-media><img src="${A}company-setup.webp" alt="${attr(T.approachAlt)}" width=1920 height=1080 loading=lazy${fx('company-setup')}></figure></div><div class=approach-copy>${T.approachText.map(t=>`<p>${t}</p>`).join('')}<ol class=approach-points>${T.approachPoints.map(([b,t],i)=>`<li><span class=eyebrow>${n2(i+1)}</span><h3>${b}</h3><p>${t}</p></li>`).join('')}</ol></div></section>
 <section class="section name-section">${head(T.nameEyebrow,T.nameTitle)}<ul class=name-grid>${T.nameParts.map(([word,label,text])=>`<li><b>${word}</b><span class=eyebrow>${label}</span><p>${text}</p></li>`).join('')}</ul></section>
 ${reviewsAbout()}
 <section class="section corp-intro"><div><div class=eyebrow>${T.legalEyebrow}</div><h2>${T.legalTitle}</h2></div><div><dl class=brief-list><div><dt>${T.legalName}</dt><dd>${legalName}</dd></div><div><dt>${T.legalAddress}</dt><dd>${legalAddress}</dd></div></dl><p>${T.legalNote}</p></div></section>
 <section class="section corp-intro" id=visuals><div><h2>${T.visualsTitle}</h2></div><div><p>${T.visualsP1}</p><p>${T.visualsP2('<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>')}</p></div></section>`),'about',{ld:[crumbs([T.aboutTitle,'/about/'])]});

const serviceOptions=Object.fromEntries(Object.entries(services).map(([key,rows])=>[key,rows.map(({id,name})=>({id,name}))]));
out('/contact/',T.contactTitle+' | VALTENOR İstanbul',T.contactDesc,()=>wrapped(`${sectorHero(T.contactEyebrow,T.contactH1,T.contactLead,'istanbul','#brief',T.toForm)}
 <section class="section sector-process" id=brief><div><div class=eyebrow>${T.addressEyebrow}</div><h2>${T.addressTitle}</h2><p>${legalAddress}</p><a class=secondary href="${addressMap}" target=_blank rel="noopener noreferrer">${T.openMap}</a><div class=next-steps><div class=eyebrow>${T.processEyebrow}</div><ol class=mini-steps>${T.process.map(([h,t],i)=>`<li><span>${n2(i+1)}</span><div><b>${h}</b><p>${t}</p></div></li>`).join('')}</ol></div></div>
 <form id=sector-brief novalidate><label>${T.area}<select name=sector>${sectors.map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select></label><label id=service-field hidden>${T.service}<select name=service aria-label="${T.service}"></select></label><label>${T.place}<input name=place maxlength=120></label><label>${T.when}<input name=time maxlength=120></label><label>${T.goal}<textarea name=goal maxlength=1000 rows=5 required placeholder="${T.goalPh}"></textarea></label><button class=pill type=submit>${T.makeDraft}</button><div id=brief-out hidden><textarea readonly id=brief-text aria-label="${T.draftLabel}" rows=7></textarea><button class=secondary type=button id=brief-copy>${T.copy}</button></div><small id=brief-status role=status>${T.noSend}</small><script id=service-options type=application/json>${json(serviceOptions)}</script></form></section>`),'contact',{ld:[crumbs([T.contactTitle,'/contact/'])]});

// Privacy notice: contents and the date beside numbered sections (styles: .legal in corporate.css; text in content/legal.mjs).
const notice=L.sections({name:`<bdi>${legalName}</bdi>`,address:`<bdi>${legalAddress}</bdi>`},`<a href="${P('/contact/')}">${L.contactLink}</a>`);
const noticeDate=new Intl.DateTimeFormat(lang==='ar'?'ar-u-nu-latn':T.locale,{day:'numeric',month:'long',year:'numeric'}).format(new Date(privacyDate+'T12:00:00Z'));
out('/privacy/',L.privacyTitle+' | VALTENOR İstanbul',L.privacyDesc,()=>wrapped(`${sectorHero(L.privacyEyebrow,L.privacyH1,L.privacyLead,'company-setup','#notice',L.privacyCta)}
 <section class="section legal" id=notice><div class=legal-side><div class=eyebrow>${L.privacyEyebrow}</div><h2>${L.privacyTitle}</h2><p class=legal-date>${L.updated}: <time datetime=${privacyDate}>${noticeDate}</time></p><nav class=legal-toc aria-label="${attr(L.contents)}"><ol>${notice.map(([h],i)=>`<li><a href="#p${i+1}"><span>${n2(i+1)}</span>${h}</a></li>`).join('')}</ol></nav></div>
 <div class=legal-body>${notice.map(([h,ps],i)=>`<article id=p${i+1}><h3><span>${n2(i+1)}</span>${h}</h3>${ps.map(p=>`<p>${p}</p>`).join('')}</article>`).join('')}</div></section>`),'privacy',{image:A+'company-setup.webp',ld:[crumbs([L.privacyTitle,'/privacy/'])]});

// Page not found. GitHub Pages answers every missing address with /404.html (English). When the address starts
// with another language's prefix, that page moves on to /<lang>/404.html, which puts the typed address back in
// the address bar. Neither is indexed or listed in the sitemap.
here='/';
const others=langs.filter(l=>l!==defaultLang);
const early=lang===defaultLang
 ?`<script>(function(){var m=location.pathname.match(/^\\/(${others.join('|')})(\\/|$)/);if(m){document.documentElement.style.visibility='hidden';location.replace('/'+m[1]+'/404.html?from='+encodeURIComponent(location.pathname+location.search+location.hash))}})()</script>`
 :`<script>try{var f=new URLSearchParams(location.search).get('from');if(f&&/^\\/[^\\/]/.test(f))history.replaceState(null,'',f)}catch(e){}</script>`;
const missing=wrapped(`${sectorHero(L.nfEyebrow,L.nfH1,L.nfLead,'norway',P('/'),L.nfHome)}
 <aside class="section related-nav"><h2>${L.nfNext}</h2><div class=link-cards>${sectors.map(y=>linkCard({href:P('/'+y.id+'/'),img:y.asset,label:y.short,name:y.name,tone:y.tone})).join('')}</div></aside>`);
const nf=shell(L.nfTitle+' | VALTENOR İstanbul',L.nfLead,missing,'',{og:'og/'+lang+'-home.jpg',ogAlt:'VALTENOR İstanbul',noindex:true,early});
writeFileSync(lang===defaultLang?'dist/404.html':`dist/${lang}/404.html`,rtl.includes(lang)?nf.replace(/→/g,'←').replace(/↗/g,'↖'):nf);
}

for(const lang of langs)build(lang);

// Links from the earlier version, when English lived under /en/, forward to the same page at the root.
if(defaultLang==='en')for(const {path} of sitemap.filter(p=>p.lang==='en')){
 const dir='dist/en'+path;mkdirSync(dir,{recursive:true});
 writeFileSync(dir+'index.html',`<!doctype html><html lang=en><head><meta charset=utf-8><meta name=robots content=noindex><title>VALTENOR</title><link rel=canonical href="${SITE+path}"><meta http-equiv=refresh content="0;url=${path}"><script>location.replace(${JSON.stringify(path)}+location.search+location.hash)</script></head><body><a href="${path}">VALTENOR</a></body></html>`);
}
const loc=(l,path)=>SITE+prefix(l)+path;
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap.map(({lang,path})=>`<url><loc>${loc(lang,path)}</loc>${langs.map(l=>`<xhtml:link rel="alternate" hreflang="${l}" href="${loc(l,path)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${loc(defaultLang,path)}"/></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('tools/og-covers.json',JSON.stringify({site:SITE.replace(/^https?:\/\//,''),mark,covers},null,1)+'\n');
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('dist/CNAME',new URL(SITE).host+'\n');
