// The CShapes atlas. Coordinates are hundredths of a degree in spherical Mercator.
const atlas=(()=>{
const {cities,events,rows,paths,profile,cart,camp,frontData,landmarks}=geography
const {icon}=art, mapNode=$('#map'), labels=$('#labels'), pins=$('#markers'), towns=$('#cities')
const colors={212:'#b6c181',225:'#e2dbc8',339:'#d9c198',340:'#c68a78',341:'#c0b9a2',350:'#9dbbc4',355:'#b6c4a0',360:'#e7d19b',380:'#dec995',385:'#c6b7a0'}
const others=atlasNeutrals
const names={
 200:[-3.8,54.35,'Grossbritannien|und Irland',-12,16,2],210:[5.5,52.75,'Niederlande',-12,10,1],211:[4.6,50.4,'Belgien',0,10,1],212:[6,49.8,'Luxemburg',0,10,1],
 220:[1.80,46.6,'Frankreich',-12,20,3.8],225:[8.15,46.7,'Schweiz',-5,11,1.3],230:[-3.1,40.5,'Spanien',-9,20,4],
 235:[-8.3,39.8,'Portugal',-73,12,2],255:[10.7,50.6,'Deutsches|Reich',-4,19,2.1],300:[20.55,46.75,'Österreich-Ungarn',-4,16,1.3],325:[12.75,43.2,'Italien',39,16,3.1],
 340:[21.1,43.12,'Serbien',-20,12,1.4],350:[21.3,39,'Griechenland',17,12,1],355:[25.12,42.85,'Bulgarien',-5,13,1.1],
 360:[25.15,45.17,'Rumänien',-8,14,2],365:[34,55.25,'Russisches Reich',-7,22,3],380:[15.1,58.4,'Schweden',-28,16,2.7],385:[8.1,60.9,'Norwegen',-32,15,2.6],390:[9.5,56.35,'Dänemark',-18,11,1.2],640:[34.2,39.45,'Osmanisches|Reich',-6,19,3.2],
 2:[-101,39,'Vereinigte Staaten',0,17,2]
}
const seas=[[-10.6,47.6,'Atlantischer|Ozean',-13,17],[3,55.25,'Nordsee',-12,16],[18.8,56.9,'Ostsee',-17,15],[33.5,43.45,'Schwarzes Meer',-4,15],[5.3,38.8,'Mittelmeer',-5,17],[15.65,43.2,'Adria',44,12],[-4.5,49.65,'Ärmelkanal',-20,11],[9.4,40.5,'Tyrrhenisches Meer',0,13],[-33,22,'Atlantischer Ozean',-23,19],[83,-15,'Indischer Ozean',0,19],[-142,4,'Pazifischer Ozean',0,19]]
const townsExtra=[['Madrid',-3.7,40.42,230],['Amsterdam',4.9,52.37,210],['Kopenhagen',12.57,55.68,390],['Stockholm',18.07,59.33,380],['Bern',7.45,46.95,225],['Bukarest',26.10,44.43,360],['Athen',23.73,37.98,350],['Budapest',19.04,47.5,300],['München',11.58,48.14,255],['Warschau',21.01,52.23,365],['Hamburg',10,53.55,255],['Moskau',37.62,55.75,365],['Prag',14.42,50.08,300],['Marseille',5.37,43.30,220],['Dublin',-6.26,53.35,200],['Edinburgh',-3.19,55.95,200],['Lyon',4.84,45.76,220],['Mailand',9.19,45.46,325],['Venedig',12.34,45.44,325],['Barcelona',2.17,41.39,230],['Kiew',30.52,50.45,365],['Odessa',30.73,46.48,365],['Riga',24.11,56.95,365],['Minsk',27.56,53.9,365],['Lemberg',24.03,49.84,300],['Köln',6.96,50.94,255],['Bordeaux',-.58,44.84,220],['Birmingham',-1.89,52.49,200],['Manchester',-2.24,53.48,200],['Neapel',14.27,40.85,325],['Smyrna',27.14,38.42,640],['Saloniki',22.94,40.64,350],['Malmö',13,55.6,380],['Danzig',18.65,54.35,255],['Königsberg',20.5,54.71,255],['Schwerin',11.42,53.63,255],['Sewastopol',33.52,44.61,365],['Porto',-8.61,41.16,235]]
const memory=[0,7,9,10,15]
const symbols=['star','quill','flag','flag','flag','flag','ship','fronts','ship','fronts','fronts','flag','flag','quill','quill','quill']
const mainMap=$('#world'),notations=$('#notations'),hover=$('#hover'),cameraGroup=$('#camera')
let viewportWidth=mainMap.clientWidth,viewportHeight=mainMap.clientHeight
const w=()=>viewportWidth,h=()=>viewportHeight
let [cx,cy]=cart(13.45,49.5),z=5,frame,drag,pinch,active=[],mode='politisch',day='1914-06-28',selected=null,event=0,front=0,compare=false,blocs=false,visible=true,capitals=true,autofit=true
const unit=()=>w()*z/36000,clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
const toLat=y=>Math.atan(Math.sinh((180-y/100)*Math.PI/180))*180/Math.PI
const near=f=>frontData.findLast(a=>a.name===f.name&&a.date<f.date)
const initialZoom=()=>Math.min(360/Math.max(29,Math.min(64,w()/17.6)),360*h()/w()/45)
const graticule=Array.from({length:73},(_,i)=>'M'+i*500+' 0v36000'+(i<33?'M0 '+cart(0,5*i-80)[1]+'h36000':'')).join('')
const surface=makeSurface({features:atlasTerrain.map(d=>({kind:d.kind,name:d.name,points:d.points?.map(p=>cart(...p))})),land:DATA.geo.land,water,grid:graticule,paths,bounds:pathBounds})
const hitContext=document.createElement('canvas').getContext('2d')
const hitPaths=[]
function countryAt(x,y){
 if(!visible)return null
 const s=unit(),u=cx+(x-w()/2)/s,v=cy+(y-h()/2)/s
 for(let i=active.length-1;i>=0;i--){
  const area=active[i],index=area.path,[l,t,r,b]=pathBounds[index]
  if(u<l||u>r||v<t||v>b)continue
  const path=hitPaths[index]??=new Path2D(paths[index])
  if(hitContext.isPointInPath(path,u,v,'evenodd'))return area
 }
 return null
}
const tooltip=$('#mapTip')
let pointed=null,hoverFrame=0
function highlight(area){
 if(pointed===area)return
 pointed=area
 tooltip.hidden=!area
 if(area){const info=atlasDominion(area,day);tooltip.textContent=[area.name,info?.tag,info?.owner&&atlasInk[info.owner][0]].filter(Boolean).join(" · ")}
 mapNode.classList.toggle('country',!!area)
 hover.setAttribute('d',area?paths[area.path]:'')
 if(area)moveLines()
}
function moveLines(){
 const s=unit()
 cameraGroup.setAttribute('transform','translate('+w()/2+' '+h()/2+') scale('+s+') translate('+-cx+' '+-cy+')')
}
let features=true,places=[]
let allNames=[],allCities=[],allPins=[]
function updateMap(){
 const list=rows.filter(r=>r.from<=day&&r.to>=day).sort((a,b)=>a.name.localeCompare(b.name,'de'))
 active=list
 highlight(null)
 surface.style(visible?active.map(r=>{
  const k=r.id,side=camp(profile[k],day)
  const dom=atlasDominion(r,day)
  const color=blocs?['#d7cdb5','#ce7753','#568bbd'][side]:atlasInk[dom?.owner||imperialKey(r)]?.[1]||colors[k]||others[k%others.length]
  return [r.path,color,k===selected,!blocs&&!!dom?.occupied]
 }):[])
 const label=(txt,pt,rotate,size,spacing,area,sea=false)=>({txt,pt,rotate,size,spacing,area,sea})
 allNames=active.map(r=>{
  let d=names[r.id]
  if(d&&r.id===365&&day>='1917-03-15')d=[d[0],d[1],'Russland',...d.slice(3)]
  if(d&&r.id===300&&w()<731)d=[18.4,46.2,'Österreich-|Ungarn',-6,15,1]
  if(d&&r.id===220&&w()<731)d=[3.35,46.3,'Frankreich',-12,14,1.3]
  if(d&&r.id===255&&w()<731)d=[11.5,50.35,'Deutsches|Reich',-6,17,1.7]
  const info=d?label(d[2],cart(d[0],d[1]),d[3],d[4],d[5],r):label(r.name,r.anchor,0,13,1.2,r)
  const dom=atlasDominion(r,day)
  info.tag=!blocs&&(r.id===710?chinaStatus(day):dom?.tag)||''
  if(!d&&atlasShort[r.id])info.txt=atlasShort[r.id]
  info.light=!blocs&&['reich','fr','gb','jp','usa','pt'].includes(dom?.owner||imperialKey(r))
  info.weight=d?d[4]:9
  return info
 }).sort((a,b)=>b.weight-a.weight).concat(seas.map(([x,y,t,a,s])=>label(t,cart(x,y),a,s,2.6,null,true)))
 labels.innerHTML=allNames.map(e=>`<span class="${e.sea?'ocean':e.light?'land bright':'land'}">${e.txt.replaceAll('|','<br>')}${e.tag?'<small>'+e.tag+'</small>':''}</span>`).join('')
 allNames.forEach((v,i)=>v.el=labels.children[i])
 places=(studies.active?[]:atlasPlaces(day)).map(d=>({...d,pt:cart(d.lon,d.lat)}))
 const sites=$('#sites')
 sites.innerHTML=places.map(d=>'<button class="sitePin '+d.kind+(d.from&&d.lon>85?' east':'')+'" data-site="'+siteKey(d)+'" title="'+d.name+' · '+d.tag+'">'+d.name+(d.from?'<small>'+d.tag+'</small>':'')+'</button>').join('')
 places.forEach((d,i)=>d.el=sites.children[i])
 const data=cities.map(c=>[...c])
 data[6]=day<'1914-08-31'?['Sankt Petersburg',30.32,59.94,'ru']:day<'1918-03-12'?['Petrograd',30.32,59.94,'ru']:['Moskau',37.62,55.75,'ru']
 const points=mode==='fronten'?landmarks[frontData[front].name]:[]
 allCities=[...points,...data,...townsExtra,...atlasCities].filter(([name],i,list)=>list.findIndex(c=>c[0]===name)===i).map(([t,x,y,key],i)=>({t,pt:cart(x,y),key,major:i<points.length+data.length+7,capital:i>=points.length&&i<points.length+data.length+7,front:i<points.length}))
 towns.innerHTML=allCities.map(p=>`<${p.front||!p.key?'span':'button'} class="town ${p.capital?'capital':''}" ${p.front||!p.key?'':'data-town="'+p.key+'"'}><i></i><b>${p.t}</b></${p.front||!p.key?'span':'button'}>`).join('')
 allCities.forEach((p,i)=>p.el=towns.children[i])
 const ids=studies.active?[]:mode==='orte'?memory:mode==='politisch'?[0,9,14,8,7,2,1,3,12,11,4,5,6,13,10,15]:[]
 allPins=[...ids].sort((a,b)=>Number(b===event)-Number(a===event)).map(i=>({i,t:events[i][1],pt:cart(events[i][2],events[i][3])}))
 pins.innerHTML=allPins.map(({i,t})=>`<button data-event="${i}" class="marker ${event===i&&!selected&&day===events[i][0]?'current':''} ${mode==='orte'?'memorial':symbols[i]}" aria-label="${t} · ${events[i][4]} · ${geography.date(events[i][0])}"><i>${icon(mode==='orte'?'memory':symbols[i])}</i><span>${t}</span></button>`).join('')
 allPins.forEach((p,i)=>p.el=pins.children[i])
 renderFront()
 studies.prepare()
 drawn=new Set([...$('#studyPins').children,...sites.children,...labels.children,...towns.children,...pins.children])
 layout=null
 paint()
}
function renderFront(){
 const f=frontData[front],older=near(f)
 function trace(entry,old){
  const d=entry.lines.map(line=>'M'+line.map(p=>cart(...p).join(' ')).join('L')).join('')
  const line=(color,w)=>`<path d="${d}" stroke="${color}" stroke-width="${w}" vector-effect="non-scaling-stroke" ${old?'stroke-dasharray="6 6"':''}/>`
  return line('#422c20',5.4)+line(old?'#fffbef':'#ffc059',3.2)
 }
 $('#frontlines').innerHTML=mode==='fronten'?(older&&compare?trace(older,true):'')+trace(f,false):''
}
const context=document.createElement('canvas').getContext('2d')
const widths=new Map()
function measure(t,font){
 if(!widths.has(t+font)){context.font=font;widths.set(t+font,Math.max(...t.split('|').map(s=>context.measureText(s).width)))}
 return widths.get(t+font)
}
// Keep the overlay as one composited sheet while the camera moves. The
// collision solver runs again on settling or when its buffer is exhausted.
let layout,scheduled=0,settleTimer,travelling=false
let drawn=new Set()
function confine(){
 const s=unit()
 cx=clamp(cx,w()/s/2,36000-w()/s/2);cy=clamp(cy,3000,31000)
}
function requestPaint(){
 confine()
 if(scheduled)return
 scheduled=requestAnimationFrame(()=>{
  scheduled=0
  paint(true)
 })
}
function settle(){
 clearTimeout(settleTimer)
 travelling=false
 paint()
}
function paint(moving=false){
 confine()
 const s=unit(),W=w(),H=h()
 if(moving){
  travelling=true
  clearTimeout(settleTimer)
  settleTimer=setTimeout(settle,120)
  highlight(null)
 }
 surface.show(cx,cy,s,W,H,!moving)
 if(studies.active)studies.draw(cx,cy,s,W,H)
 if(mode==='fronten'||pointed)moveLines()
 if(!moving)updateScale(s)
 if(layout&&layout.w===W&&layout.h===H){
  const k=s/layout.s,dx=(layout.x-cx)*s+(1-k)*W/2,dy=(layout.y-cy)*s+(1-k)*H/2
  if(k===1&&!dx&&!dy&&(!layout.moving||moving))return
  if(moving&&Math.abs(k-1)<.25&&Math.abs((layout.x-cx)*s)<145&&Math.abs((layout.y-cy)*s)<145){
   notations.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+k+')'
   return
  }
 }
 notations.style.transform='none'
 layout={x:cx,y:cy,s,w:W,h:H,moving}
 placeLabels(s,W,H,moving?155:0)
}
function placeLabels(s,W,H,margin){
 const occupied=[],nextDrawn=new Set()
 if(studies.active&&!margin){const b=$('#drawer');if(W>730)occupied.push([0,0,b.offsetWidth+20,H]);else occupied.push([0,H*.45,W,H])}
 if(!margin)for(const id of ['#toolbar','#tools','#modes','#timeline','#compass','#focusRegion','#openStudies']){
  const e=$(id).getBoundingClientRect()
  if(e.width&&e.height)occupied.push([e.left-3,e.top-3,e.right+3,e.bottom+3])
 }
 const at=([x,y])=>[(x-cx)*s+W/2,(y-cy)*s+H/2]
 const free=(x1,y1,x2,y2)=>!occupied.some(([l,t,r,b])=>x1<r&&x2>l&&y1<b&&y2>t)
 const show=(el,x,y)=>{
  nextDrawn.add(el)
  if(el.hidden)el.hidden=false
  el.style.left=x.toFixed(1)+'px';el.style.top=y.toFixed(1)+'px'
 }
 if(studies.active)studies.markers(at,free,show,occupied,W,H,margin)
 function placeSite(d){
  const [x,y]=at(d.pt)
  if(x<8-margin||x>W-8+margin||y<8-margin||y>H-8+margin||!features)return
  if(s<(d.name==='Ardennen'?.125:d.from?.061:mode==='fronten'?.32:.46))return
  const subtitle=d.from&&(s>.15||d.name==='Korea'||d.name==='Nadschd'||d.name==='Hedschas')
  const width=Math.ceil(Math.max(measure(d.name,'bold 13px Arial'),subtitle?measure(d.tag,'12px Arial'):0))+17
  const hh=subtitle?18:11
  for(const [dx,dy] of [[0,-hh-6],[0,hh+6],[width/2+6,0],[-width/2-6,0],[0,0]]){
   const X=x+dx,Y=y+dy,L=width/2
   if(X-L<1-margin||X+L>W+margin||Y-hh<1-margin||Y+hh>H+margin||!free(X-L-2,Y-hh-2,X+L+2,Y+hh+2)||!free(x-2,y-2,x+2,y+2))continue
   show(d.el,X,Y);d.el.classList.toggle('sub',!!subtitle)
   d.el.style.setProperty('--pinLeft',-dx+'px');d.el.style.setProperty('--pinTop',-dy+'px')
   d.el.classList.toggle('centered',!dx&&!dy)
   occupied.push([X-L-2,Y-hh-2,X+L+2,Y+hh+2],[x-3,y-3,x+3,y+3])
   return
  }
 }
 for(const d of places)if(d.from||d.name==='Ardennen')placeSite(d)

 for(const {el,pt,t,i} of allPins){
  const [x,y]=at(pt),hw=Math.max(21,measure(t,'600 14px Lora')/2+3)
  if(x<20-margin||y< -margin||x>W-20+margin||y>H+30+margin)continue
  if(features&&mode==='politisch'&&(i!==event&&(i===6&&s>.061||i===7&&s>.46)))continue
  if(i!==event&&mode==='politisch'&&s<.44&&[1,3,10,15].includes(i))continue
  if(!free(x-20,y-37,x+20,y+6))continue
  const label=free(x-hw,y+4,x+hw,y+22)&&s>.129&&x>hw-margin&&x<W-hw+margin
  show(el,x,y)
  el.classList.toggle('no-label',!label)
  occupied.push([x-21,y-37,x+21,y+6])
  if(label)occupied.push([x-hw,y+3,x+hw,y+22])
 }
 function placeTown(p){
  const {pt,el,t,major,front,capital}=p,[x,y]=at(pt)
  if(features&&!studies.active&&['Peking','Port Arthur'].includes(t)&&s>.061)return
  if(x<6-margin||y< -margin||x>W-6+margin||y>H+margin||(!front&&!capitals)||(!major&&s<.225&&!(s>.144&&(pt[0]>21500||pt[1]>14500)))||(capital&&s<.095)||!free(x-6,y-6,x+6,y+6))return
  const width=measure(t,major?'600 15px Lora':'500 13px Lora')+6
  const side=[1,-1].find(k=>x+k*(9+width)> -margin&&x+k*(9+width)<W+margin&&free(x+(k>0?5:-width-9),y-10,x+(k>0?width+9:-5),y+10))
  if(!side)return
  el.classList.toggle('left',side<0);show(el,x,y)
  occupied.push([x-(side<0?width+9:6),y-10,x+(side<0?6:width+9),y+10])
 }
 for(const p of allCities)if(p.front||['Berlin','Paris','Rom','Madrid'].includes(p.t))placeTown(p)
 for(const d of places)if(!d.from&&d.name!=='Ardennen')placeSite(d)
 let beforeCapitals=true
 for(const {el,pt,txt,size,rotate,spacing,sea,area,weight,tag} of allNames){
  if(beforeCapitals&&weight<(W<731?14:16)){
   for(const p of allCities)if(p.major&&!p.front&&!['Berlin','Paris','Rom','Madrid'].includes(p.t))placeTown(p)
   beforeCapitals=false
  }
  if(!visible&&!sea)continue
  let [x,y]=at(pt)
  if(area&&s<.07&&[365,2].includes(area.id))[x,y]=at(area.anchor)
  if(x< -margin||y< -margin||x>W+margin||y>H+margin)continue
  const majorName=area&&[255,300,365].includes(area.id)
  const factor=clamp(Math.pow(s/.247,.45),.69,1.65),font=Math.max(11,Math.round(size*factor*(majorName?.93:1))),tracking=spacing*factor*(majorName?.7:1)
  const length=Math.max(...txt.split('|').map(k=>k.length))
  if(!studies.active&&area?.id===730&&features&&s>.061)continue
  const width=Math.max(tag?measure(tag,'bold 11px Arial'):0,measure(sea?txt:txt.toUpperCase(),sea?'italic '+font+'px Lora':'600 '+font+'px Cinzel')+tracking*length)
  const height=font*(txt.includes('|')?2.16:1.04)+(tag?16:0)
  if(area&&((area.box[2]-area.box[0])*s<width*(weight===9?.72:.69)&&Math.abs(rotate)<45||(area.box[3]-area.box[1])*s<height*1.1))continue
  if(sea&&s<.145&&Math.abs(pt[0]-18000)<4000)continue
  const r=rotate*Math.PI/180,L=Math.abs(Math.cos(r))*width/2+Math.abs(Math.sin(r))*height/2,B=Math.abs(Math.cos(r))*height/2+Math.abs(Math.sin(r))*width/2
  if(!majorName&&(x-L< -margin||x+L>W+margin)||y-B< -margin||y+B>H+margin)continue
  let anchor=null
  for(const dx of majorName?[0,-13,13,26,-26,39,-39]:[0]){
   if(x+dx-L< -margin||x+dx+L>W+margin)continue
   const dy=[0,-.6,.6,-1.2,1.2,-1.8,1.8].map(v=>v*font).find(d=>y+d-B>=-margin&&y+d+B<=H+margin&&free(x+dx-L,y+d-B,x+dx+L,y+d+B))
   if(dy!==undefined){anchor=[x+dx,y+dy];break}
  }
  if(!anchor)continue
  ;[x,y]=anchor;show(el,x,y)
  Object.assign(el.style,{fontSize:font+'px',letterSpacing:tracking+'px',transform:'translate(-50%,-50%) rotate('+rotate+'deg)'})
  occupied.push([x-L-4,y-B-3,x+L+4,y+B+3])
 }
 for(const p of allCities)if(!p.major)placeTown(p)
 for(const el of drawn)if(!nextDrawn.has(el))el.hidden=true
 drawn=nextDrawn
}
function updateScale(s){
 const scale=document.getElementById('scale')
 if(scale){
  const km=1.1132*Math.cos(toLat(cy)*Math.PI/180)/s
  const amount=[1,2,5,10,20,25,50,100,150,200,250,300,500,750,1000,1500,2000,3000,5000].filter(n=>n/km<119).at(-1)||1
  const text=amount.toLocaleString('de-DE')+' km'
  scale.style.width=amount/km+'px'
  if(scale.textContent!==text)scale.textContent=text
 }
}
function camera(x,y,zoom,immediate=false){
 cancelAnimationFrame(frame);cancelAnimationFrame(scheduled);scheduled=0;let ox=cx,oy=cy,oz=z,start=performance.now()
 const target=clamp(zoom,1,studies.active?1350:90)
 function animate(t){
  let f=immediate||pref.matches||root.hasAttribute('data-still')?1:clamp((t-start)/510,0,1)
  f=f*f*(3-2*f);cx=ox+(x-ox)*f;cy=oy+(y-oy)*f;z=oz+(target-oz)*f
  if(f<1)paint(true);else settle()
  if(f<1)frame=requestAnimationFrame(animate)
 }
 if(immediate||pref.matches||root.hasAttribute('data-still'))animate(start)
 else frame=requestAnimationFrame(animate)
}
function center(x,y,zoom){
 const offset=root.classList.contains('reading')&&w()>730?($('#drawer').offsetWidth+32)/2:0
 const mobile=root.classList.contains('reading')&&w()<=730
 const s=w()*clamp(zoom,1,studies.active?1350:90)/36000
 autofit=false
 camera(x-offset/s,y+(mobile?Math.max(0,h()*.267-65):0)/s,zoom)
}
function fitFront(){
 const f=frontData[front],old=near(f)
 const points=[...f.lines,...(old&&compare?old.lines:[])].flat().map(p=>cart(...p)),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
 const tall=root.classList.contains('reading')&&w()<=730
 center((l+r)/2,(t+b)/2,.68*Math.min(36000*(w()>730?.64:1)/(r-l||1),36000*h()/w()*(tall?Math.max(.15,.43-127/h()):.92)/(b-t||1)))
}
function home(instant=false){autofit=true;camera(...cart(w()<731?12.55:15,w()<731?49:47.7),initialZoom(),instant)}
function zoom(factor,x=0,y=0){
 autofit=false
 let next=clamp(z*factor,1,studies.active?1350:90),delta=(1-z/next)/unit()
 cancelAnimationFrame(frame)
 cx+=x*delta;cy+=y*delta;z=next;requestPaint()
}
function focusEvent(i){
 const p=events[i],pos=cart(p[2],p[3])
 center(...pos,Math.max(initialZoom(),Math.min(z,w()<740?22:14)))
}
function focusCountry(code){
 const r=active.find(x=>x.id===code)
 if(!r)return
 const [l,t,b,d]=r.box
 center((l+b)/2,(t+d)/2,.61*Math.min(36000/(b-l),36000*h()/w()/(d-t)))
}
function region(i){
 if(i==='europe')return home()
 if(Object.hasOwn(atlasPresets,i)){
  const [lon,lat,width,height]=atlasPresets[i]
  autofit=false
  return camera(...cart(lon,lat),Math.min(360/width,360*h()/w()/height*.77))
 }
 autofit=false
 if(i==='global')return camera(...cart(0,21),1)
 const [x,y,span]=geography.regions[i]
 center(...cart(x,y),360*Math.min(1,h()/w())/span)
}
const touches=new Map()
function pair(){
 const [a,b]=touches.values()
 return [(a[0]+b[0])/2-w()/2,(a[1]+b[1])/2-h()/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]
}
mapNode.onpointerdown=e=>{
 if(e.button!==0)return
 pauseTour();cancelAnimationFrame(frame);cancelAnimationFrame(hoverFrame);highlight(null)
 touches.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY,cx,cy];mapNode.setPointerCapture(e.pointerId)
 if(touches.size===2){
  const [x,y,d]=pair()
  pinch=[cx+x/unit(),cy+y/unit(),d,z];drag=null
 }
}
mapNode.onpointermove=e=>{
 if(touches.has(e.pointerId))touches.set(e.pointerId,[e.clientX,e.clientY])
 if(pinch&&touches.size===2){
  const [x,y,d]=pair()
  z=clamp(pinch[3]*d/pinch[2],1,studies.active?1350:90);autofit=false
  cx=pinch[0]-x/unit();cy=pinch[1]-y/unit();requestPaint();return
 }
 if(!drag){
  if(e.pointerType==='mouse'&&!travelling){
   cancelAnimationFrame(hoverFrame)
   hoverFrame=requestAnimationFrame(()=>{if(!drag&&!travelling){
    highlight(countryAt(e.clientX,e.clientY))
    if(pointed)Object.assign(tooltip.style,{left:Math.max(4,Math.min(w()-tooltip.offsetWidth-6,e.clientX+15))+'px',top:(e.clientY>h()-100?e.clientY-tooltip.offsetHeight-16:e.clientY+18)+'px'})
   }})
  }
  return
 }
 if(Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)>3)autofit=false
 cx=drag[2]+(drag[0]-e.clientX)/unit();cy=drag[3]+(drag[1]-e.clientY)/unit();requestPaint()
}
mapNode.onpointerup=e=>{
 if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){
  const area=countryAt(e.clientX,e.clientY)
  if(area)go('#gebiet/'+area.id)
  else if(root.classList.contains('reading'))closeDrawer()
 }
}
mapNode.onpointerleave=()=>{cancelAnimationFrame(hoverFrame);highlight(null)}
mapNode.onlostpointercapture=mapNode.onpointercancel=e=>{touches.delete(e.pointerId);pinch=null;drag=null}
mainMap.addEventListener('wheel',e=>{
 e.preventDefault();pauseTour()
 zoom(Math.exp(-clamp(e.deltaY,-220,220)*.0019),e.clientX-w()/2,e.clientY-h()/2)
},{passive:false})
mapNode.onkeydown=e=>{
 let dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],'+':[0,0,1.4],'-':[0,0,1/1.4]}[e.key]
 if(!dir)return;e.preventDefault();pauseTour();autofit=false
 camera(cx+dir[0]*80/unit(),cy+dir[1]*80/unit(),z*(dir[2]||1),true)
}
let compact=w()<731
const obs=new ResizeObserver(()=>{
 const width=mainMap.clientWidth,height=mainMap.clientHeight
 if(!width||!height)return
 viewportWidth=width;viewportHeight=height
 if((w()<731)!==compact){compact=w()<731;updateMap()}
 if(autofit)home(true);else paint()
})
obs.observe(mainMap)
document.fonts.ready.then(()=>{widths.clear();layout=null;paint()})
function change(p={}){
 if(p.features!==undefined)features=p.features
 if(p.mode!==undefined)mode=p.mode
 if(p.day!==undefined)day=p.day
 if(p.front!==undefined)front=p.front
 if(p.event!==undefined)event=p.event
 if(p.selected!==undefined)selected=p.selected
 if(p.compare!==undefined)compare=p.compare
 if(p.blocs!==undefined)blocs=p.blocs
 if(p.visible!==undefined)visible=p.visible
 if(p.capitals!==undefined)capitals=p.capitals
 updateMap()
}
function state(){return {day,event,mode,front,selected,compare,blocs,capitals,visible,features}}
home(true);updateMap()
function fitStudy(points){
 const pts=points.map(p=>cart(...p)),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1])
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
 const small=w()<=730
 const left=small?8:$('#drawer').offsetWidth+Math.max(14,w()*.016)+14
 const right=w()-(small?54:80),top=$('#toolbar').offsetHeight+10
 const bottom=small?h()*.45:h()-120
 const zoom=clamp(.77*36000/w()*Math.min((right-left)/Math.max(r-l,26),Math.max(60,bottom-top)/Math.max(b-t,26)),1,pts.length===1?25:1350)
 const s=w()*zoom/36000
 autofit=false
 camera((l+r)/2+(w()-left-right)/(2*s),(t+b)/2+(h()-top-bottom)/(2*s),zoom)
}
return {fitStudy,focusSite(d){center(...cart(d.lon,d.lat),Math.max(z,d.from?18:45))},state,change,home,paint,region,zoom,focusCountry,focusEvent,fitFront,near,memory,get areas(){return active}}
})()
