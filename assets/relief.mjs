// Optional real elevation model. Raster channels store whole-meter elevation.
const palettes={
  dolomites:['#3a543e','#6b7051','#989284','#f1efe6'],cappadocia:['#6a5943','#a47f60','#c59e7c','#ead1ac'],
  iceland:['#394b41','#615d55','#868784','#dbded7'],kyoto:['#566245','#596847','#778063','#a78f6e'],
  oman:['#9a7052','#b29370','#c0a987','#e3cbac'],istanbul:['#6d7460','#738167','#b7b5a7','#c9c1ab'],
  georgia:['#45604b','#6d7c54','#a2a19a','#eeeae0'],morocco:['#8b6550','#a16d47','#bf8754','#e5bd82'],
  norway:['#506553','#707a6b','#949d9e','#dde3df'],kenya:['#788252','#98975d','#b19c62','#d2bc8d'],
  uzbekistan:['#8b916b','#a7a27d','#ba9a78','#d3b08d']
};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export async function setup(host,id){
 const [response, img]=await Promise.all([fetch('/assets/dem-data.json').then(r=>r.json()),new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src='/assets/'+id+'-dem.png'})]);
 const size=img.width,tmp=document.createElement('canvas');tmp.width=tmp.height=size;
 const ctx0=tmp.getContext('2d');ctx0.drawImage(img,0,0);
 const rgba=ctx0.getImageData(0,0,size,size).data, range=response[id];
 const n=64, verts=[], shades=[], [c0,c1,c2,c3]=palettes[id].map(rgb);
 const colors=[c0,c1,c2,c3];
 const get=(x,y)=>{const p=(Math.round(y*(size-1)/n)*size+Math.round(x*(size-1)/n))*4;return rgba[p]*256+rgba[p+1]-32768};
 for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){
  const e=get(x,y), slope=(get(Math.min(n,x+1),y)-get(Math.max(0,x-1),y)+get(x,Math.min(n,y+1))-get(x,Math.max(0,y-1)))/Math.max(100,range.high-range.low);
  const t=Math.min(1,Math.max(0,(e-range.low)/Math.max(1,range.high-range.low)))*2.999;
  const floor=Math.floor(t),f=t-floor;
  const wet=e===0?1:0;
  const sun=Math.min(1.24,Math.max(.58,1.01+slope*2.8+Math.sin(x*.74+y*.65)*.007));
  shades.push(wet?[42,80,92]:colors[floor].map((u,i)=>Math.round((u*(1-f)+colors[floor+1][i]*f)*sun)));
  let elev=(e-range.low)*4.1/range.width;if(!wet)elev+=.004;
  verts.push([(x/n-.5)*2,(y/n-.5)*2,elev]);
 }
 const cells=[];const index=(x,y)=>y*(n+1)+x;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=index(x,y),b=index(x+1,y),c=index(x+1,y+1),d=index(x,y+1);cells.push([a,b,c,shades[a]],[a,c,d,shades[a]])}
 for(let i=0;i<n;i++)for(const [a,b] of [[index(i,0),index(i+1,0)],[index(i,n),index(i+1,n)],[index(0,i),index(0,i+1)],[index(n,i),index(n,i+1)]]){
  const j=verts.length;verts.push([verts[a][0],verts[a][1],-.075],[verts[b][0],verts[b][1],-.075]);
  cells.push([a,b,j,[75,65,55]],[b,j+1,j,[69,60,51]]);
 }
 const cvs=document.createElement('canvas');cvs.tabIndex=0;cvs.setAttribute('role','img');cvs.setAttribute('aria-label','Модель рельефа: потяните или используйте стрелки для поворота');host.prepend(cvs);host.dataset.loaded='true';
 const ctx=cvs.getContext('2d',{alpha:true});
 let rot=-.58,tilt=.9,frame=0,drag=null;
 const render=()=>{
  frame=0;const dim=host.getBoundingClientRect();if(!dim.width||!dim.height)return;
  const pd=Math.min(devicePixelRatio||1,1.6),w=Math.floor(dim.width*pd),h=Math.floor(dim.height*pd);
  if(cvs.width!==w||cvs.height!==h){cvs.width=w;cvs.height=h}
  ctx.clearRect(0,0,w,h);
  const k=Math.min(w/3.16,h/2.35),cr=Math.cos(rot),sr=Math.sin(rot),ct=Math.cos(tilt),st=Math.sin(tilt);
  const ps=verts.map(([x,y,z])=>{const q=y*cr+x*sr;return [w*.5+(x*cr-y*sr)*k,h*.55+(q*ct-z*st)*k,q*st+z*ct]});
  const queue=cells.map(([a,b,c,col])=>[ps[a],ps[b],ps[c],col,ps[a][2]+ps[b][2]+ps[c][2]]).sort((a,b)=>a[4]-b[4]);
  for(const [a,b,c,col] of queue){const color='rgb('+col.join(',')+')';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();ctx.fillStyle=color;ctx.strokeStyle=color;ctx.lineWidth=.55;ctx.fill();ctx.stroke()}
 };
 const plan=()=>{if(!frame)frame=requestAnimationFrame(render)};
 const spin=(dx,dy)=>{rot+=dx;tilt=Math.max(.38,Math.min(1.28,tilt+dy));plan()};
 const box=host.closest('.relief-box');box.querySelector('[data-turn=left]').onclick=()=>spin(-.28,0);box.querySelector('[data-turn=right]').onclick=()=>spin(.28,0);
 cvs.addEventListener('keydown',e=>{const map={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]};if(map[e.key]){e.preventDefault();spin(...map[e.key])}});
 cvs.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cvs.setPointerCapture(e.pointerId)});cvs.addEventListener('pointermove',e=>{if(!drag)return;spin((e.clientX-drag[0])*.009,(e.clientY-drag[1])*.006);drag=[e.clientX,e.clientY]});
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])cvs.addEventListener(evt,()=>{drag=null});
 new ResizeObserver(plan).observe(host);plan();
}
