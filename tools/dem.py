"""Create compact 90x90 elevation rasters from Mapzen's public Terrarium tiles."""
import math, os, io, json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
from PIL import Image
spots={'dolomites':(46.680,12.090,17000),'cappadocia':(38.652,34.840,13000),'iceland':(63.417,-19.025,18000),'kyoto':(35.006,135.780,16000),'oman':(23.068,57.648,22000),'istanbul':(41.020,29.013,16000),'georgia':(42.663,44.588,18000),'morocco':(31.139,-3.986,26000),'norway':(67.938,13.088,15000),'kenya':(-1.405,35.035,31000),'uzbekistan':(39.645,66.975,21000)}
z=11; hz=2**z*256; n=90; dest=Path('dist/assets')
cache=Path('/tmp/valtenor-tiles');cache.mkdir(exist_ok=True)
def proj(lat,lon):return (lon+180)/360*hz,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*hz
def get(tile):
 x,y=tile; f=cache/f'{z}-{x}-{y}.png'
 if not f.exists():
  for i in range(2):
   try:
    with urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=12) as r: b=r.read()
    im=Image.open(io.BytesIO(b)).convert('RGB'); f.write_bytes(b); return tile,im
   except Exception:
    if i: raise
 return tile,Image.open(f).convert('RGB')
def build(item):
 key,(lat,lon,width)=item; fx,fy=proj(lat,lon)
 d=width*hz/(40075017*math.cos(math.radians(lat)))
 left=int(fx-d/2);top=int(fy-d/2);right=int(fx+d/2);bot=int(fy+d/2)
 coords=[(x,y) for x in range(left//256,right//256+1) for y in range(top//256,bot//256+1)]
 with ThreadPoolExecutor(max_workers=7) as t: tiles=dict(t.map(get,coords))
 g=[]
 for y in range(n):
  for x in range(n):
   px=round(left+x*(right-left)/(n-1));py=round(top+y*(bot-top)/(n-1));r,b,_=tiles[(px//256,py//256)].getpixel((px%256,py%256))
   g.append(max(0,r*256+b-32768))
 lo=min(g);hi=max(g)
 img=Image.new('RGB',(n,n))
 img.putdata([((v+32768)//256,(v+32768)%256,0) for v in g]);img.save(dest/f'{key}-dem.png',optimize=True)
 print(key,lo,hi,flush=True)
 return key,{'width':width,'low':lo,'high':hi}
with ThreadPoolExecutor(max_workers=5) as t:
 out=dict(t.map(build,spots.items()))
(dest/'dem-data.json').write_text(json.dumps(out))
