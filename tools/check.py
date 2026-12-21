from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json,re,html as H
# Published languages: the first is served at the site root, the others under /<lang>/ (see i18n.mjs).
LANGS=['en','tr','de','fr','ar'];DEFAULT=LANGS[0]
SITE='https://valtenor-projects.com'
lang_of=lambda path:next((l for l in LANGS[1:] if path==f'/{l}' or path.startswith(f'/{l}/')),DEFAULT)
prefix=lambda l:'' if l==DEFAULT else '/'+l
dist=Path('dist')
everything={p.parent.as_posix().replace('dist','',1) or '/':p for p in dist.rglob('index.html')}
# Forwarding pages for old /en/ links are checked separately from the real pages.
stubs={k:p for k,p in everything.items() if 'http-equiv=refresh' in p.read_text(encoding='utf-8')}
pages={k:p for k,p in everything.items() if k not in stubs}
class Scan(HTMLParser):
 def __init__(self):
  super().__init__();self.urls=[];self.ids=set();self.photos=[];self.choices=[];self.switch=[];self.lang=None
  self.canonical=[];self.alternates=[];self.ld=[];self.title='';self.desc=None;self._in=None
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t=='html':self.lang=a.get('lang')
  if t=='a' and a.get('hreflang'):self.switch.append((a['hreflang'],a['href']))
  if t=='link' and a.get('rel')=='canonical':self.canonical.append(a['href'])
  if t=='link' and a.get('rel')=='alternate':self.alternates.append((a['hreflang'],a['href']))
  if t=='meta' and a.get('name')=='description':self.desc=a.get('content')
  if t=='script' and a.get('type')=='application/ld+json':self._in='ld';self.ld.append('')
  if t=='title':self._in='title'
  if a.get('class')=='place-photo':self.photos.append(a)
  if a.get('class')=='place-choice':self.choices.append(a)
  if a.get('id'):
   assert a['id'] not in self.ids,a['id'];self.ids.add(a['id'])
  for k in ('href','src'):
   if a.get(k): self.urls.append((a[k],bool(a.get('hreflang'))))
 def handle_endtag(self,t):self._in=None
 def handle_data(self,d):
  if self._in=='ld':self.ld[-1]+=d
  elif self._in=='title':self.title+=d
parsed={}
for name,p in pages.items():
 s=Scan();s.feed(p.read_text(encoding='utf-8'));parsed[name]=s
for name,s in parsed.items():
 for ref,switch in s.urls:
  u=urlsplit(ref)
  if u.scheme or u.netloc:continue
  if u.path and not u.path.startswith('/assets/') and not switch:
   assert lang_of(u.path)==lang_of(name),('link leaves the page language',name,ref)
  if not u.path:k=name
  else:
   assert u.path.startswith('/'),(name,ref)
   actual=dist/u.path.lstrip('/')
   if actual.is_dir():k=u.path.rstrip('/') or '/'
   else:
    assert actual.is_file(),(name,ref);continue
  assert k in parsed,(name,ref,k)
  if u.fragment: assert u.fragment in parsed[k].ids,(name,ref)
assert len(pages)==36*len(LANGS),len(pages)
for name,s in parsed.items():
 L=lang_of(name);assert s.lang==L,(name,s.lang)
 base=name[len(prefix(L)):] or '/'
 base=base if base.endswith('/') else base+'/'
 want=[(l,prefix(l)+base) for l in LANGS]
 assert s.switch==want*3,(name,s.switch,want)  # header, phone menu sheet and footer each carry one switcher
 assert f'href="{prefix(L)}/privacy/"' in pages[name].read_text(encoding='utf-8'),('no privacy link in the footer',name)
 text=pages[name].read_text(encoding='utf-8')
 # Link previews: a branded 1200x630 JPEG cover per page (drawn by tools/og.py), named for this language and page.
 og=re.search(r'<meta property="og:image" content="([^"]+)">',text).group(1)
 assert og.startswith(SITE+'/assets/og/'+L+'-') and og.endswith('.jpg'),(name,og)
 assert (dist/og[len(SITE+'/'):]).is_file(),('missing cover, run python tools/og.py',name,og)
 assert 'twitter:image' in text and 'apple-touch-icon' in text,name
 assert not re.search('[А-Яа-яЁё]',text),('Russian text on',name,re.search('.{40}[А-Яа-яЁё].{40}',text))
 # search engine tags
 assert s.canonical==[SITE+prefix(L)+base],(name,s.canonical)
 want_alt=[(l,SITE+h) for l,h in want]+[('x-default',SITE+base)]
 assert s.alternates==want_alt,(name,s.alternates,want_alt)
 assert s.title.strip() and s.desc and len(s.desc)>=50,(name,s.title,s.desc)
 assert len(s.ld)==1,name
 graph=json.loads(s.ld[0])['@graph']
 assert graph[0]['@type']=='TravelAgency' and graph[0]['address']['addressLocality']=='Eyüpsultan',name
titles=[s.title for s in parsed.values()]
assert len(set(titles))==len(titles),'duplicate <title>'
for name,p in stubs.items():
 assert name.startswith('/en'),name
 target=name[3:] or '/'
 target=target if target.endswith('/') else target+'/'
 assert f'url={target}"' in p.read_text(encoding='utf-8') and (target.rstrip('/') or '/') in pages,(name,target)
assert len(stubs) in (0,36),len(stubs)
sitemap=re.findall(r'<loc>([^<]+)</loc>',(dist/'sitemap.xml').read_text(encoding='utf-8'))
assert sorted(sitemap)==sorted(SITE+n+('/' if n!='/' else '') for n in pages),'sitemap does not match the pages'
assert f'Sitemap: {SITE}/sitemap.xml' in (dist/'robots.txt').read_text(encoding='utf-8')
maps=0
photos={}
trips=0
for name,p in pages.items():
 m=re.search(r'class=route-map data-points="([^"]+)"',p.read_text(encoding='utf-8'))
 if not m: continue
 pts=json.loads(H.unescape(m.group(1)))
 assert len(pts)>=2 and all(-90<=a<=90 and -180<=b<=180 for a,b in (x['p'] for x in pts)),name
 s=parsed[name]
 assert len(s.photos)==len(s.choices)==3,name
 assert {int(b['data-stop']) for b in s.choices}==set(range(len(pts))),name
 for i,(img,button) in enumerate(zip(s.photos,s.choices)):
  url=urlsplit(img['src']).path
  seen=photos.setdefault(lang_of(name),set())
  assert img['alt'] and url not in seen and url.startswith('/assets/places/'),(name,url)
  assert img['aria-hidden']==str(i!=0).lower() and button['aria-pressed']==str(i==0).lower(),name
  seen.add(url)
 trip=[x for x in json.loads(s.ld[0])['@graph'] if x['@type']=='TouristTrip']
 assert len(trip)==1 and trip[0]['offers']['price']>0 and len(trip[0]['itinerary']['itemListElement'])==len(pts),name
 trips+=1
 maps+=1
assert maps==trips==11*len(LANGS),maps
assert len({len(v) for v in photos.values()})==1
assert (dist/'assets/vendor/leaflet.js').is_file()
print(f'{len(pages)} pages ({", ".join(LANGS)}); all internal href, anchors and static assets resolve; {maps} valid route maps ({maps//len(LANGS)} per language) with {len(photos[DEFAULT])} gallery images')
# Page not found: /404.html (English) and /<lang>/404.html, never indexed; their links resolve like any page's.
for L in LANGS:
 f=dist/('404.html' if L==DEFAULT else L+'/404.html');text=f.read_text(encoding='utf-8');s=Scan();s.feed(text)
 assert s.lang==L and '<meta name=robots content=noindex>' in text and not s.canonical and not s.alternates,f
 assert not re.search('[А-Яа-яЁё]',text),f
 for ref,switch in s.urls:
  u=urlsplit(ref)
  if u.scheme or u.netloc:continue
  if not u.path:continue  # same-page anchors (#top) are checked by the browser tests
  if not u.path.startswith('/assets/') and not switch:assert lang_of(u.path)==L,(f,ref)
  k=u.path.rstrip('/') or '/'
  assert (dist/u.path.lstrip('/')).is_file() or k in parsed,(f,ref)
  if u.fragment:assert u.fragment in parsed[k].ids,(f,ref)
assert 'location.replace' in (dist/'404.html').read_text(encoding='utf-8')
assert (dist/'CNAME').read_text().strip()==urlsplit(SITE).netloc,'dist/CNAME must hold the site domain'
print(f'search: unique titles, descriptions, canonical + hreflang on every page, schema.org data parses, {len(sitemap)} URLs in sitemap.xml, robots.txt, {len(stubs)} old /en/ links forward; 404 page in every language; CNAME '+urlsplit(SITE).netloc)
labels={'ru':('Что подготовить','Формат результата'),'en':('What to prepare','What you receive'),'tr':('Neler hazırlanmalı','Sonucun biçimi'),'de':('Was Sie vorbereiten sollten','Was Sie erhalten'),'fr':('Ce qu’il faut préparer','Ce que vous recevez'),'ar':('ما ينبغي تجهيزه','ما تحصل عليه')}
for L in LANGS:
 root=dist/prefix(L).lstrip('/');pre=prefix(L)
 for sector in ['business','development','construction','logistics','medical']:
  sector_page=root/sector
  pages_of_services=list(sector_page.glob('*/index.html'))
  assert len(pages_of_services)==3
  overview=(sector_page/'index.html').read_text(encoding='utf-8')
  for service in pages_of_services:
   assert f'href="{pre}/{sector}/{service.parent.name}/"' in overview
   html=service.read_text(encoding='utf-8')
   assert f'?sector={sector}&amp;service={service.parent.name}#brief' in html
   assert labels[L][0] in html and labels[L][1] in html,(L,service)
print(f'15 service pages per language with scope, input checklist, outcome and preselected inquiry; no Russian text on any page')
# Content sections: every route has four highlights, a stay note and the included list; the travel page has a
# season row per route; home and about carry the four figures; every sector page explains its four stages.
for L in LANGS:
 root=dist/prefix(L).lstrip('/')
 travel=(root/'travel/index.html').read_text(encoding='utf-8')
 assert travel.count('class=season-row')==11 and 'class="section included"' in travel,L
 for route in re.findall(r'class=season-row href="[^"]*/([a-z]+)/"',travel):
  html=(root/route/'index.html').read_text(encoding='utf-8')
  hl=re.search(r'class="section highlights".*?</section>',html,re.S)
  assert hl and hl.group(0).count('<li>')==4 and 'class=stay' in hl.group(0),(L,route)
  assert 'class="section included"' in html and html.count('class=word ')>=1,(L,route)
 for page in ['index.html','about/index.html']:
  assert re.search(r'(<li><b class=stat-num style="--to:\d+"><span>\d+</span></b><span>[^<]+</span></li>){4}',(root/page).read_text(encoding='utf-8')),(L,page)
 for sector in ['business','development','construction','logistics','medical']:
  assert (root/sector/'index.html').read_text(encoding='utf-8').count('class="numbered four timeline"')==1,(L,sector)
print('content: 11 routes with highlights, stay and inclusions per language; season calendar; figures on home and about; stages on every sector page')
