// Run from atlas/ with Node >=20 and sharp. Reprojecting isn't necessary in spherical Mercator.
// Build static local hillshading from elevation samples, never request tiles from the client.
const sharp=require('sharp'),fs=require('node:fs')
const areas=[['verdun',5.3,49.05,10],['somme',2.92,50.08,10],['gallipoli',26.27,40.18,10],['megiddo',35.18,32.42,9],['ostpreussen',20.5,53.62,9],['maas',5.45,50.47,10],['isonzo',13.5,46.18,9]]
async function render([id,lon,lat,z]){
 const n=2**z,dx=36000/n,x0=Math.round(n*(lon+180)/360)-3,y0=Math.round(n*(.5-Math.asinh(Math.tan(lat*Math.PI/180))/(2*Math.PI)))-3
 const size=6*256,H=new Float32Array(size**2)
 const jobs=Array.from({length:36},(_,i)=>[i%6,Math.floor(i/6)])
 await Promise.all(Array.from({length:4},async()=>{
  while(jobs.length){
   const [x,y]=jobs.pop()
   const url='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'+z+'/'+(x0+x)+'/'+(y0+y)+'.png'
   let buf
   for(let tries=0;tries<3;tries++){
    const r=await fetch(url,{signal:AbortSignal.timeout(15000)})
    if(r.ok){buf=await sharp(Buffer.from(await r.arrayBuffer())).removeAlpha().raw().toBuffer();break}
   }
   if(!buf||buf.length!==256*256*3)throw Error(url)
   for(let i=0;i<256*256;i++)H[(y*256+(i>>8))*size+x*256+i%256]=Math.max(0,buf[3*i]*256+buf[3*i+1]+buf[3*i+2]/256-32768)
  }
 }))
 const meters=40075016.7*Math.cos(lat*Math.PI/180)/(n*256),pixels=Buffer.alloc(size**2,128)
 for(let y=2;y<size-2;y++)for(let x=2;x<size-2;x++){
  const i=y*size+x,h=H[i]
  const grade=(H[i+1]-H[i-1]+H[i+size]-H[i-size])/(2*meters)
  const contour=h>10&&((H[i+1]>>5)!==(h>>5)||(H[i+size]>>5)!==(h>>5))
  pixels[i]=Math.round(128+Math.tanh(grade*6)*93-(contour?23:0))
 }
 await sharp(pixels,{raw:{width:size,height:size,channels:1}}).webp({quality:85}).toFile('media/relief-'+id+'.webp')
 return [id,x0*dx,y0*dx,dx*6]
}
;(async()=>{
 const result=[]
 for(const area of areas){
  try{result.push(await render(area));console.log(area[0])}catch(e){console.error(area[0],e.message)}
 }
 fs.writeFileSync('reliefs.js','const wwReliefs='+JSON.stringify(result)+'\n')
})()
