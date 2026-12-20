from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import json
dist=Path('dist')
pages={str(p.parent).replace('dist','',1) or '/':p for p in dist.rglob('index.html')}
class Scan(HTMLParser):
 def __init__(self):
  super().__init__();self.urls=[];self.ids=set()
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if a.get('id'):
   assert a['id'] not in self.ids,a['id'];self.ids.add(a['id'])
  for k in ('href','src'):
   if a.get(k): self.urls.append(a[k])
parsed={}
for name,p in pages.items():
 s=Scan();s.feed(p.read_text());parsed[name]=s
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
assert len(json.loads((dist/'assets/dem-data.json').read_text()))==11
print(f'{len(pages)} pages; all internal href, anchors and static assets resolve')
for sector in ['business','development','construction','logistics','medical']:
 sector_page=dist/sector
 pages_of_services=list(sector_page.glob('*/index.html'))
 assert len(pages_of_services)==3
 overview=(sector_page/'index.html').read_text()
 for service in pages_of_services:
  assert f'href="/{sector}/{service.parent.name}/"' in overview
  html=service.read_text()
  assert f'?sector={sector}&amp;service={service.parent.name}#brief' in html
  assert 'Что подготовить' in html and 'Формат результата' in html
print('15 service pages present with scope, input checklist, outcome and preselected inquiry')
