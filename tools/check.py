from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json
dist=Path('dist')
pages={p.parent.as_posix().replace('dist','',1) or '/':p for p in dist.rglob('index.html')}
class Scan(HTMLParser):
 def __init__(self):
  super().__init__();self.urls=[];self.ids=set();self.photos=[];self.choices=[]
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if a.get('class')=='place-photo':self.photos.append(a)
  if a.get('class')=='place-choice':self.choices.append(a)
  if a.get('id'):
   assert a['id'] not in self.ids,a['id'];self.ids.add(a['id'])
  for k in ('href','src'):
   if a.get(k): self.urls.append(a[k])
parsed={}
for name,p in pages.items():
 s=Scan();s.feed(p.read_text(encoding='utf-8'));parsed[name]=s
for name,s in parsed.items():
 for ref in s.urls:
  u=urlsplit(ref)
  if u.scheme or u.netloc:continue
  if not u.path:k=name
  else:
   assert u.path.startswith('/'),(name,ref)
   actual=dist/u.path.lstrip('/')
   if actual.is_dir():k=u.path.rstrip('/') or '/'
   else:
    assert actual.is_file(),(name,ref);continue
  assert k in parsed,(name,ref,k)
  if u.fragment: assert u.fragment in parsed[k].ids,(name,ref)
assert len(pages)==35,len(pages)
import re,html as H
maps=0
photos=set()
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
  assert img['alt'] and url not in photos and url.startswith('/assets/places/'),(name,url)
  assert img['aria-hidden']==str(i!=0).lower() and button['aria-pressed']==str(i==0).lower(),name
  photos.add(url)
 maps+=1
assert maps==11,maps
assert (dist/'assets/vendor/leaflet.js').is_file()
print(f'{len(pages)} pages; all internal href, anchors and static assets resolve; {maps} valid route maps with {len(photos)} gallery images')
for sector in ['business','development','construction','logistics','medical']:
 sector_page=dist/sector
 pages_of_services=list(sector_page.glob('*/index.html'))
 assert len(pages_of_services)==3
 overview=(sector_page/'index.html').read_text(encoding='utf-8')
 for service in pages_of_services:
  assert f'href="/{sector}/{service.parent.name}/"' in overview
  html=service.read_text(encoding='utf-8')
  assert f'?sector={sector}&amp;service={service.parent.name}#brief' in html
  assert 'Что подготовить' in html and 'Формат результата' in html
print('15 service pages present with scope, input checklist, outcome and preselected inquiry')
