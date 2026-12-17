// Shared by the map worker and the local-file / older browser fallback.
// Geometry stays in map coordinates, so even the highest zoom uses a bounded bitmap.
function makeCartography(geo){
 const land=new Path2D(geo.land), lakes=new Path2D(geo.water.lakes)
 // Three rivers already exist in geography.js. Keep their continuous courses
 // (including the reaches outside the feature) and promote them to the detail layer.
 const existing=new Map([['Maas',['18561 12514']],['Marne',['18541 12532']],['Tigris',['22743 14734','22238 14004']]])
 const channels=new Map()
 const features=(geo.features||[]).filter(f=>f.points?.length>1).map(f=>({...f}))
 for(const f of features)if(existing.has(f.name))for(const start of existing.get(f.name))channels.set(start,f)
 const rivers=geo.water.rivers.map(path=>new Path2D(path.replace(/M(\d+ \d+)l[^M]*/g,(section,start)=>{
  const f=channels.get(start)
  if(!f)return section
  f.course=(f.course||'')+section
  return ''
 }))),grid=new Path2D(geo.grid)
 const areas=[],streams=[]
 for(const f of features){
  if(f.kind==='river'){
   streams.push({path:new Path2D(f.course||'M'+f.points.join('L')),major:!!f.course})
  }else if(f.kind==='region'){
   areas.push({path:new Path2D('M'+f.points.join('L')+'Z'),forest:['Ardennen','Argonnen'].includes(f.name)})
  }
 }
 const outlines=[],relief=[]
 const region=[[0,0,36000,36000,.17],[15200,7441.934623,9300,7974.740028,.41]]
 // Crop before blending. In particular, never allocate a world-sized compositing layer.
 function terrain(ctx,view){
  ctx.save()
  ctx.setTransform(1,0,0,1,0,0)
  ctx.globalCompositeOperation='hard-light'
  const {x,y,s,width,height}=view
  for(let i=0;i<2;i++){
   const image=relief[i]
   if(!image)continue
   const [l,t,w,h,opacity]=region[i]
   const left=width/2+(l-x)*s,top=height/2+(t-y)*s,sw=w*s,sh=h*s
   const a=Math.max(0,left),b=Math.max(0,top),c=Math.min(width,left+sw),d=Math.min(height,top+sh)
   if(c<=a||d<=b)continue
   const k=image.width/sw,m=image.height/sh
   ctx.globalAlpha=opacity
   ctx.drawImage(image,(a-left)*k,(b-top)*m,(c-a)*k,(d-b)*m,a,b,c-a,d-b)
  }
  ctx.restore()
 }
 function draw(canvas,view,fills){
  const {x,y,s,width,height,ratio,overview}=view
  canvas.width=width;canvas.height=height
  const ctx=canvas.getContext('2d',{alpha:false})
  const sea=ctx.createRadialGradient(width*.42,height*.26,0,width*.5,height*.44,Math.max(width,height)*.65)
  sea.addColorStop(0,'#b4caca');sea.addColorStop(1,'#83a6b0')
  ctx.fillStyle=sea;ctx.fillRect(0,0,width,height)
  const k=ratio/s
  ctx.lineJoin='round';ctx.lineCap='round'
  if(!overview){
   ctx.save();ctx.scale(ratio,ratio)
   ctx.strokeStyle='#39677936';ctx.lineWidth=.58
   const stripe=new Path2D(Array.from({length:Math.ceil(width/ratio/47)},(_,i)=>'M'+(1+47*i)+' 4h13m2 0h5m8 13h8m-28 3h7m1-8h14').join(''))
   for(let b=0;b<height/ratio;b+=26){ctx.stroke(stripe);ctx.translate(0,26)}
   ctx.restore()
  }
  ctx.setTransform(s,0,0,s,width/2-x*s,height/2-y*s)
  const line=(path,color,weight)=>{ctx.lineWidth=weight*k;ctx.strokeStyle=color;ctx.stroke(path)}
  if(!overview){
   line(land,'#365e712e',16);line(land,'#d9e7da8a',13)
   line(land,'#38596555',8);line(land,'#dce8dfba',6)
  }
  ctx.fillStyle='#dfc493';ctx.fill(land,'evenodd')
  line(land,'#53492f',overview?.76:2.6)
  const rx=(width/2+3*ratio)/s,ry=(height/2+3*ratio)/s
  // Clip a single screen-space hatch to each map polygon. Use opposite slopes
  // for occupied territories and woodland, keeping the spacing stable at any zoom.
  const hatches=[]
  function hatch(path,wood){
   const step=wood?5:9,sign=wood?-1:1,dx=width/2-x*s,dy=height/2-y*s
   const phase=((dx+sign*dy)/ratio)%step
   let ink=hatches[+wood]
   if(!ink){
    ink=hatches[+wood]=new Path2D()
    for(let i=-height/ratio-step;i<(width+height)/ratio+step;i+=step){
     ink.moveTo(i+phase,0);ink.lineTo(i+phase-sign*height/ratio,height/ratio)
    }
   }
   ctx.save();ctx.clip(path,'evenodd')
   ctx.setTransform(ratio,0,0,ratio,0,0)
   ctx.strokeStyle=wood?'#113e30a8':'#3e220f7a';ctx.lineWidth=wood?.92:1.28;ctx.stroke(ink)
   ctx.restore()
  }
  for(const [index,color,selected,occupied] of fills){
   const [l,t,r,b]=geo.bounds[index]
   if(l>x+rx||r<x-rx||t>y+ry||b<y-ry)continue
   const path=outlines[index]??=new Path2D(geo.paths[index])
   ctx.fillStyle=color
   if(selected)ctx.globalAlpha=.77
   ctx.fill(path,'evenodd')
   ctx.globalAlpha=1
   if(occupied&&!overview)hatch(path,false)
   line(path,selected?'#7d3e22':'#5a4733',overview?.64:selected?3:1.55)
  }
  if(!overview){
   terrain(ctx,view)
   const zoom=s/ratio
   if(zoom>.12)for(const {path,forest} of areas){
    if(!forest&&zoom<.21)continue
    ctx.fillStyle=forest?'#2a663c64':'#8c6b3b33'
    ctx.fill(path)
    if(forest)hatch(path,true)
    ctx.setLineDash([3.5*k,2.4*k])
    line(path,forest?'#123e30d6':'#604323a6',forest?1.12:.9)
    ctx.setLineDash([])
   }
   ctx.fillStyle='#92b4bd';ctx.fill(lakes,'evenodd');line(lakes,'#657f82',.65)
   for(let i=0;i<3;i++)if(s/ratio>[0,.07,.145][i])line(rivers[i],'#476e7d9e',[1.15,.85,.58][i])
   for(const {path,major} of streams)if(major||zoom>.24){
    if(zoom>.27)line(path,'#c7e4ebaa',2.5)
    line(path,zoom>.24?'#235979':'#476e7d9e',zoom>.27?1.35:major?1.08:.87)
   }
   line(grid,'#44391e3b',.68)
  }
 }
 return {draw,relief}
}
if(typeof document==='undefined'){
 let renderer,surface
 self.onmessage=({data})=>{
  if(data.geo){
   renderer=makeCartography(data.geo)
   surface=new OffscreenCanvas(1,1)
   Promise.allSettled(data.images.map(async (url,i)=>{
    const response=await fetch(url)
    if(!response.ok)throw Error('Relief unavailable')
    renderer.relief[i]=await createImageBitmap(await response.blob())
   })).then(()=>self.postMessage({terrain:true}))
   return
  }
  renderer.draw(surface,data.view,data.fills)
  const bitmap=surface.transferToImageBitmap()
  self.postMessage({view:data.view,bitmap},[bitmap])
 }
}
