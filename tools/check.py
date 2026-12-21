from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json,re,html as H
LANGS=['ru','en','tr']
lang_of=lambda path:next((l for l in LANGS[1:] if path==f'/{l}' or path.startswith(f'/{l}/')),'ru')
dist=Path('dist')
pages={p.parent.as_posix().replace('dist','',1) or '/':p for p in dist.rglob('index.html')}
class Scan(HTMLParser):
 def __init__(self):
  super().__init__();self.urls=[];self.ids=set();self.photos=[];self.choices=[];self.switch=[];self.lang=None
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t=='html':self.lang=a.get('lang')
  if t=='a' and a.get('hreflang'):self.switch.append((a['hreflang'],a['href']))
  if a.get('class')=='place-photo':self.photos.append(a)
  if a.get('class')=='place-choice':self.choices.append(a)
  if a.get('id'):
   assert a['id'] not in self.ids,a['id'];self.ids.add(a['id'])
  for k in ('href','src'):
   if a.get(k): self.urls.append((a[k],bool(a.get('hreflang'))))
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
assert len(pages)==35*len(LANGS),len(pages)
for name,s in parsed.items():
 L=lang_of(name);assert s.lang==L,(name,s.lang)
 base=name[len(L)+1:] if L!='ru' else name
 want=[(l,(('' if l=='ru' else '/'+l)+(base if base!='/' else '')).rstrip('/')+'/') for l in LANGS]
 assert [(l,h) for l,h in s.switch]==want,(name,s.switch,want)
 if L!='ru':
  text=pages[name].read_text(encoding='utf-8').replace('title="Русский"','')
  assert not re.search('[А-Яа-яЁё]',text),('Russian text left on',name,re.search('.{40}[А-Яа-яЁё].{40}',text))
maps=0
photos={}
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
 maps+=1
assert maps==11*len(LANGS),maps
assert len({len(v) for v in photos.values()})==1
assert (dist/'assets/vendor/leaflet.js').is_file()
print(f'{len(pages)} pages; all internal href, anchors and static assets resolve; {maps} valid route maps ({maps//len(LANGS)} per language) with {len(photos["ru"])} gallery images')
labels={'ru':('Что подготовить','Формат результата'),'en':('What to prepare','What you receive'),'tr':('Neler hazırlanmalı','Sonucun biçimi')}
for L in LANGS:
 root=dist if L=='ru' else dist/L;pre='' if L=='ru' else '/'+L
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
print(f'15 service pages per language ({", ".join(LANGS)}) with scope, input checklist, outcome and preselected inquiry; no Russian left on EN/TR pages')
