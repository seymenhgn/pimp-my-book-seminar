// The foreground follows every display frame. The cartography is a reusable,
// overscanned sheet. A coarse world sheet covers long flights between continents.
function makeSurface(geo){
 const detail=document.getElementById('detail'), overview=document.getElementById('overview')
 const images=['media/world.webp','media/europe.webp']
 let worker,main,latest,revision=0,terrain=0,fills,signature,job,quiet=true
 function position(sheet){
  if(!sheet.view||!latest)return
  const p=sheet.view,{x,y,s,w,h}=latest,k=s/p.s
  const dx=w/2+(p.x-x)*s-p.width*k/2,dy=h/2+(p.y-y)*s-p.height*k/2
  sheet.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+k+')'
  return dx<=0&&dy<=0&&dx+p.width*k>=w&&dy+p.height*k>=h
 }
 function move(){
  const covered=position(detail)
  if(overview.view){
   if(overview.hidden!==!!covered)overview.hidden=!!covered
   if(!covered)position(overview)
  }
 }
 function replace(view,bitmap){
  const sheet=view.overview?overview:detail
  if(bitmap){
   if(sheet.width!==view.width)sheet.width=view.width
   if(sheet.height!==view.height)sheet.height=view.height
   const display=sheet.getContext('bitmaprenderer')
   if(display)display.transferFromImageBitmap(bitmap)
   else{sheet.getContext('2d').drawImage(bitmap,0,0);bitmap.close()}
  }
  sheet.view=view
  if(sheet.hidden)sheet.hidden=false
  move()
 }
 function needsDetail(){
  const p=detail.view,v=latest
  if(!p||p.revision!==revision||p.terrain!==terrain||p.w!==v.w||p.h!==v.h||p.dpr!==v.dpr)return true
  const k=v.s/p.s,relative=k*p.ratio
  if(Math.abs(relative-1)>(quiet?.00001:.26))return true
  // Keep the frame aligned even after a long, slow drag.
  const pad=quiet?.97:.60
  return Math.abs(v.x-p.x)*v.s>(p.width*k-v.w)*pad/2 ||
         Math.abs(v.y-p.y)*v.s>(p.height*k-v.h)*pad/2
 }
 function pump(){
  if(!latest||job||!fills)return
  const wantWorld=!overview.view||overview.view.revision!==revision
  const wantDetail=needsDetail()
  if(!wantWorld&&!wantDetail)return
  // The detailed sheet takes priority when the reader stops.
  const coarse=wantWorld&&(!wantDetail||(!quiet&&detail.view))
  const {x,y,s,w,h,dpr}=latest
  const padX=Math.min(440,Math.round(w*.28)),padY=Math.min(360,Math.round(h*.30))
  const width=w+padX*2,height=h+padY*2
  const ratio=Math.min(2,dpr,Math.sqrt(4800000/(width*height)),4096/width,4096/height)
  const size=w<=730?1152:1728
  const view=coarse?{x:18000,y:18000,s:size/36000,ratio:1,width:size,height:size,overview:true,revision}:
   {x,y,w,h,dpr,s:s*ratio,ratio,width:Math.ceil(width*ratio),height:Math.ceil(height*ratio),revision,terrain}
  job=view
  if(worker){worker.postMessage({view,fills});return}
  // A file:// visit and browsers without OffscreenCanvas use the same paths.
  // Never run expensive fallback work for each pointer event.
  setTimeout(()=>{
   if(view.revision===revision){
    main.draw(view.overview?overview:detail,view,fills)
    replace(view)
   }
   job=null;pump()
  },0)
 }
 function fallback(){
  if(main)return
  worker?.terminate();worker=null;job=null
  main=makeCartography(geo)
  Promise.allSettled(images.map((url,i)=>new Promise((resolve,reject)=>{
   const image=new Image()
   image.onload=()=>{main.relief[i]=image;resolve()}
   image.onerror=reject;image.src=url
  }))).then(()=>{terrain++;pump()})
  pump()
 }
 try{
  if(location.protocol!=='file:'&&typeof Worker!=='undefined'&&typeof OffscreenCanvas!=='undefined'&&typeof createImageBitmap==='function'){
   worker=new Worker('raster.js')
   worker.onerror=e=>{e.preventDefault();fallback()}
   worker.onmessage=({data})=>{
    if(data.terrain){terrain++;pump();return}
    const {view,bitmap}=data
    job=null
    if(view.revision===revision)replace(view,bitmap)
    else bitmap.close()
    pump()
   }
   worker.postMessage({geo,images})
  }else fallback()
 }catch{fallback()}
 return {
  style(list){
   const key=JSON.stringify(list)
   if(key===signature)return
   signature=key;fills=list;revision++
  },
  show(x,y,s,w,h,settled){
   quiet=settled
   latest={x,y,s,w,h,dpr:window.devicePixelRatio||1}
   move();pump()
  }
 }
}
