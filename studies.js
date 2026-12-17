// The same date drives historical boundaries, selectable episodes and all overlays.
const studies=(()=>{
 const sections={
  logistik:['Infrastruktur','Bahnen, Nachschubwege, Häfen und Forts',wwLogistics,'voie-sacree','Logistik','Linien verbinden ausgewählte Punkte schematisch. Ein Ring bezeichnet einzelne Festungswerke.'],
  verbaende:['Armeen und Heeresgruppen','Befehlshaber, Aufmarsch und Bewegungen',wwForces,'gb-bef-mons','Verbaende','Pfeile zeigen die allgemeine Richtung im Zeitfenster. Datierte Stationen markieren belegte Bezugspunkte.'],
  besatzung:['Besatzungsgebiete','Einmarsch, Verwaltung und Rückzug',wwOccupations,'bruessel-hinterland','Besatzung','Schraffierte Kernräume sind schematisch. Ein Zeitfenster kann kürzer als die Besetzung sein.'],
  see:['Seekrieg','Blockaden, Flotten, U-Boote und Geleite',wwNaval,'sperrzone','Seekrieg','Flächen zeigen ausgewählte Seeräume. Linien können Kontrollen, Sperrgrenzen oder schematische Fahrten bezeichnen.'],
  herrschaft:['Regionale Herrschaft','Arabien, China und das zerfallende Zarenreich',wwRegions,'mekka-1916','Herrschaft','Schraffuren zeigen das Umfeld politischer Zentren. Die äußeren Ränder haben keine Grenzbedeutung.'],
  schlachten:['Schlachtenatlas','Operationsziele, Kampfgebiete und Verluste',wwBattles,'verdun','Schlachten','Die Detailkarte zeigt den Raum der gesamten Operation. Zahlen an Orten verweisen auf die Ortsliste.']
 }
 const sorted=Object.entries(sections)
 const shapeList=d=>[...(d.areas||[]),...(d.lines||[])].flat()
 const fits=(d,day)=>d.from<=day&&d.to>=day
 const fmt=d=>geography.date(d)
 const period=d=>fmt(d.from)+(d.from===d.to?'':' – '+fmt(d.to))
 const ref=(k,id,date)=>'#thema/'+k+(id?'/'+id:'')+(date?'/'+date:k===key&&layers.size?'/-':'')+(k===key&&layers.size?'/'+[...layers].join('+'):'')
 let key='',record=null,prior=null,comparePrior=false,day='',shown=[],pins=[],layers=new Set(),route=[],pos=0
 const switchLayer=(k,id)=>k===key?ref(key,id,day):'#thema/'+k+'/'+id+'/'+day+'/'+[key,...layers].filter(v=>v!==k).join('+')
 function clear(){
  key='';record=null;prior=null;comparePrior=false;shown=[];pins=[];layers.clear()
  $('#studyRelief').replaceChildren();$('#studyMap').replaceChildren();$('#studyPins').replaceChildren()
  root.classList.remove('studyOn')
 }
 const currentPoint=d=>{
  const stage=d.stages?.findLast(s=>s[0]<=day)
  return stage?stage.slice(1,3):[d.lon,d.lat]
 }
 function focus(){
  if(!record)return
  const p=[[record.lon,record.lat],...shapeList(record),...(record.places||[]),...(record.stages||[]).map(s=>s.slice(1,3))]
  if(prior&&comparePrior)p.push(...shapeList(prior))
  atlas.fitStudy(p)
 }
 function landing(){
  if(key)atlas.home(true)
  clear();atlas.change({mode:'politisch',blocs:false,selected:null,visible:true})
  return '<div class="study">'+head('1914 – 1918','Themenatlas')+
  '<p>Wähle eine Karte. Zu jedem Beispiel findest du den Zeitraum, eine historische Einordnung und die Fundstelle.</p><div class="studyMenu">'+
  sorted.map(([k,[title,desc,list]],i)=>'<a href="'+ref(k)+'"><span>0'+(i+1)+'</span><div><b>'+title+'</b><small>'+desc+'</small></div><em>'+list.length+'</em></a>').join('')+
  '</div><p class="fine">Die Auswahl umfasst '+sorted.reduce((n,[,s])=>n+s[2].length,0)+' Einträge. Mehrere Einträge können aufeinanderfolgende Phasen am selben Ort zeigen.</p></div>'
 }
 const btn=(k,label,pressed)=>'<button data-study="'+k+'" '+(pressed===undefined?'':'aria-pressed="'+pressed+'"')+'>'+label+'</button>'
 const options=(list,id)=>list.map(([v,t])=>'<option value="'+v+'" '+(v===id?'selected':'')+'>'+t+'</option>').join('')
 const select=(type,label,opts)=>'<label>'+label+'<select data-study-input="'+type+'">'+opts+'</select></label>'
 function panel(k,id,requested){
  if(!Object.hasOwn(sections,k))return landing()
  const previous=record,old=key
  layers=new Set((location.hash.split('/')[4]||'').split('+').filter(v=>v!==k&&Object.hasOwn(sections,v)))
  key=k
  const [title,,list,initial,doc,explanation]=sections[k]
  const wanted=list.find(x=>x.id===id)||list.find(x=>x.id===initial)
  const valid=/^191[4-8]-\d\d-\d\d$/.test(requested)&&requested>='1914-06-28'&&requested<='1918-12-31'&&Number.isFinite(Date.parse(requested))&&new Date(requested).toISOString().slice(0,10)===requested
  day=valid?requested:wanted.from
  const group=wanted.group?list.filter(x=>x.group===wanted.group):[]
  const now=list.filter(x=>fits(x,day))
  record=now.includes(wanted)?wanted:group.find(x=>fits(x,day))||now[0]||null
  if(record!==previous)comparePrior=false
  prior=k==='besatzung'&&record?list.filter(d=>d.group===record.group&&d.to<record.from).sort((a,b)=>b.to.localeCompare(a.to))[0]:null
  if(prior&&JSON.stringify(prior.areas)===JSON.stringify(record.areas))prior=null
  route=list.slice().sort((a,b)=>a.from.localeCompare(b.from))
  pos=route.indexOf(record)
  root.classList.add('studyOn')
  atlas.change({mode:'politisch',visible:true,blocs:false,selected:null,day})
  if(record&&(old!==k||previous!==record))focus()
  const kinds=[...new Set(list.map(d=>d.kind))]
  const pick=select('entry','Eintrag und Zeitfenster',(!record?'<option value="">Zeitfenster öffnen …</option>':'')+kinds.map(t=>'<optgroup label="'+t+'">'+options(list.filter(e=>e.kind===t).map(e=>[e.id,e.name+' · '+fmt(e.from)]),record?.id)+'</optgroup>').join(''))
  const associated=record?.group?list.filter(x=>x.group===record.group):[]
  const linkEntry=(d,text,active)=>'<a class="phase" href="'+ref(k,d.id)+'" '+(active?'aria-current="true"':'')+'>'+text+'</a>'
  const phase=associated.length>1?'<div class="phases">'+associated.map(d=>linkEntry(d,fmt(d.from),record===d)).join('')+'</div>':''
  const comparison=prior?'<p class="fine">'+btn('compare','Vorige Phase einblenden',comparePrior)+'<br>Weiß gestrichelt · '+prior.name+' ab '+fmt(prior.from)+'. Der Kartenausschnitt kann sich auch durch einen anderen Schwerpunkt der Quelle ändern.</p>':''
  const additions=[...layers].flatMap(v=>sections[v][2].filter(d=>fits(d,day)).map(d=>[v,d]))
  const more=layers.size?'<details class="otherTopics"><summary>Zusatzebenen · '+additions.length+' Einträge am Stichtag</summary>'+
   (additions.length?additions.map(([v,d])=>'<a class="phase" href="'+switchLayer(v,d.id)+'">'+d.name+' · '+d.kind+'</a>').join(''):'<p>Am gewählten Tag sind für diese Ebenen keine Beispiele verzeichnet.</p>')+'</details>':''
  const prev=btn('prev','← Vorher'),next=btn('next','Weiter →')
  const stageList=record?.stages?.map(([ds,x,y,t],i)=>'<a class="phase" href="'+ref(k,record.id,ds)+'" '+(ds===day?'aria-current="true"':'')+'>'+fmt(ds)+' · '+t+'</a>').join('')||''
  const details=record?'<div class="studyTitle"><span>'+record.kind+'</span><h2>'+record.name+'</h2><b>'+period(record)+'</b></div>'+
  (phase?'<h3>Phasen am Ort</h3>'+phase+comparison:'')+
  (record.side?'<p><strong>'+({herrschaft:'Machtverhältnis',besatzung:'Besatzungsmacht',schlachten:'Beteiligte'}[k]||'Zuordnung')+'</strong> · '+record.side+'</p>':'')+
  (record.commander?'<p><strong>Führung</strong> · '+record.commander+'</p>':'')+
  (record.aim?'<h3>Operationsziel</h3><p>'+record.aim+'</p>':'')+
  '<p>'+record.note+'</p>'+
  (stageList?'<h3>Datierte Stationen</h3><div class="phases">'+stageList+'</div>':'')+
  (record.places?'<h3>Orte der Detailkarte</h3><ol>'+record.places.map(([x,y,name],i)=>'<li>'+btn('point-'+i,name)+'</li>').join('')+'</ol>':'')+
  (record.loss?'<h3>Verluste und Zählweise</h3><p>'+record.loss+'</p><h3>Quellenkritik</h3><p>'+record.critique+'</p>':'')+
  '<div class="evidence">'+external(record.url,record.source)+(record.extra?'<br>'+external(record.extra[1],record.extra[0]):'')+'</div>':
  '<h2>Kein Eintrag an diesem Tag</h2><p>Die Auswahl deckt diesen Zeitraum nicht ab. Wähle einen Eintrag, um zum passenden Datum zu springen.</p>'
  return '<div class="study"><div class="studyTop"><a href="#thema">Alle Themen</a><span>'+now.length+' am Stichtag</span></div>'+
  '<h1>'+title+'</h1>'+pick+
  '<div class="studyDate"><button data-study="prev" aria-label="Vorheriger Eintrag">←</button><input data-study-input="date" type="date" min="1914-06-28" max="1918-12-31" aria-label="Stichtag der Karte" value="'+day+'"><button data-study="next" aria-label="Nächster Eintrag">→</button></div>'+
  '<div class="studyKey"><i></i> Auswahl &nbsp; <i></i> Weitere Einträge &nbsp; '+btn('fit','Zum Ort')+'</div>'+
  '<details class="overlay"><summary>Ebenen kombinieren'+(layers.size?' · +'+layers.size:'')+'</summary><p>Weitere Daten am selben Stichtag erscheinen violett. Die Auswahl bleibt hervorgehoben.</p>'+btn('extent','Alle auf der Karte zeigen')+sorted.filter(([v])=>v!==k).map(([v,s])=>btn('layer-'+v,s[0]+' ('+s[2].filter(d=>fits(d,day)).length+')',layers.has(v))).join('')+'</details>'+
  more+
  (record&&record!==wanted&&(!record.group||record.group!==wanted.group)?'<p class="fine">'+wanted.name+' ist an diesem Tag außerhalb des Zeitfensters. Die Karte zeigt einen anderen belegten Eintrag.</p>':'')+
  details+'<p class="fine">'+explanation+' Feines Relief in ausgewählten Räumen nach modernen Höhendaten. '+external(sourceTree+doc+'.md','Methodik')+' · '+external(sourceTree+'Relief.md','Geländedaten')+'</p>'+
  (now.length>1?'<details><summary>Alle Einträge am Stichtag</summary>'+now.map(d=>'<a class="phase" href="'+ref(k,d.id,day)+'">'+d.name+'</a>').join('')+'</details>':'')+
  '<div class="studyFoot">'+prev+next+'</div></div>'
 }
 function prepare(){
  if(!key)return
  shown=[...layers,key].flatMap(k=>sections[k][2].filter(d=>fits(d,day)).map(d=>({d,k}))).sort((a,b)=>Number(a.d===record)-Number(b.d===record))
  const node=$('#studyPins')
  pins=[]
  function pin(x,y,text,title,cls,k,id){
   const el=document.createElement('button')
   el.className='researchPin '+cls;el.textContent=text;el.title=title;el.setAttribute('aria-label',title)
   el.onclick=()=>{if(cls==='placeNr'){command('point-'+(Number(text)-1));const link=$('[data-study="point-'+(Number(text)-1)+'"]');link?.scrollIntoView({block:'nearest'});return}
    go(switchLayer(k,id))
   }
   pins.push({pt:geography.cart(x,y),el,text})
  }
  if(record?.places)record.places.forEach(([x,y,t],i)=>pin(x,y,String(i+1),t,'placeNr',key,record.id))
  for(const {d,k} of [...shown].reverse()){
   if(d.places&&d===record)continue
   const pt=currentPoint(d)
   pin(...pt,d.name,d.name+' · '+d.kind,d===record?'focusPin':k===key?'':'extraPin',k,d.id)
  }
  if(record?.stages&&!record.places)for(const [date,x,y,place] of record.stages){
   pin(x,y,place,fmt(date)+' · '+place,'waypoint',key,record.id)
   pins.at(-1).el.onclick=()=>go(ref(key,record.id,date))
  }
  node.replaceChildren(...pins.map(p=>p.el))
 }
 function markers(at,free,show,occupied,W,H,m){
  for(const {el,pt,text} of pins){
   const [x,y]=at(pt)
   if(x<0-m||x>W+m||y<0-m||y>H+m)continue
   const num=el.classList.contains('placeNr')
   const long=num&&W>730&&el.title.length<22
   const L=long?Math.min(100,el.title.length*3.6+21):num?12:Math.min(106,text.length*3.65+14)
   el.textContent=long?text+' · '+el.title:text
   el.classList.toggle('longPlace',long)
   for(const [dx,dy] of num&&!long?[[0,0],[0,-21],[0,21],[21,0],[-21,0]]:[[0,-24],[0,24],[L+17,0],[-L-17,0],[0,-30],[0,30],[L+17,20],[-L-17,20]]){
    const X=x+dx,Y=y+dy
    if(X<L-m||X>W-L+m||Y<13-m||Y>H-13+m||!free(X-L,Y-13,X+L,Y+13))continue
    el.style.maxWidth=L*2+'px'
    show(el,X,Y);occupied.push([X-L-2,Y-14,X+L+2,Y+14],[x-6,y-6,x+6,y+6]);break
   }
  }
 }
 function draw(cx,cy,s,W,H){
  const relief=$('#studyRelief')
  const visible=new Set()
  if(s>1)for(const [id,x,y,span] of wwReliefs){
   const l=(x-cx)*s+W/2,t=(y-cy)*s+H/2,size=s*span
   if(l>W||t>H||l+size<0||t+size<0)continue
   let img=relief.querySelector('[data-name="'+id+'"]')
   if(!img){img=new Image();img.alt='';img.src='media/relief-'+id+'.webp';img.dataset.name=id;relief.append(img)}
   visible.add(img);Object.assign(img.style,{left:l+'px',top:t+'px',width:size+'px',height:size+'px'})
  }
  for(const img of [...relief.children])if(!visible.has(img))img.remove()
  const pt=coords=>{const [a,b]=geography.cart(...coords);return [(a-cx)*s+W/2,(b-cy)*s+H/2]}
  const path=p=>p.map(c=>pt(c).map(n=>n.toFixed(1)).join(' ')).join('L')
  let out='<defs><pattern id="areaHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V8" stroke="#181d2b" stroke-opacity=".48" stroke-width="2.3"/></pattern></defs>'
  for(const {d,k} of shown){
   const focus=d===record,color=focus?'#ffcd55':key===k?'#92edff':'#e2abff'
   const [X,Y]=pt(currentPoint(d))
   const arrow=k==='verbaende'||k==='schlachten'
   out+='<g opacity="'+(focus?1:.86)+'">'
   for(const poly of d.areas||[]){
    const g='M'+path(poly)+'Z'
    out+='<path d="'+g+'" fill="'+color+'" fill-opacity=".29" stroke="#172639" stroke-width="3"/><path d="'+g+'" fill="url(#areaHatch)" stroke="'+color+'" stroke-dasharray="6 4" stroke-width="2"/>'
   }
   for(const line of d.lines||[]){
    const g='M'+path(line)
    out+='<path d="'+g+'" stroke="#152336" stroke-width="'+(focus?6:4)+'"/><path d="'+g+'" stroke="'+color+'" stroke-width="'+(focus?3.5:2.4)+'" stroke-dasharray="'+(d.kind==='Bahnstrecke'?'6 3':k==='see'?'10 4':'none')+'"/>'
    if(arrow&&line.length>1){
     const [a,b]=pt(line.at(-2)),[x,y]=pt(line.at(-1)),r=Math.atan2(y-b,x-a)*180/Math.PI
     out+='<path transform="translate('+x+' '+y+') rotate('+r+')" d="M3 0L-14 -7L-10 0L-14 7Z" stroke="#152336" stroke-width="1.5" fill="'+color+'"/>'
    }
   }
   for(const [a,b] of [...(d.places||[]),...(d.stages||[]).map(t=>t.slice(1))]){
    const [x,y]=pt([a,b])
    out+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+color+'" stroke="#142334" stroke-width="2"/>'
   }
   if(!d.places||d.stages)out+='<circle cx="'+X+'" cy="'+Y+'" r="'+(focus?7:4)+'" stroke="#152336" stroke-width="2.5" fill="'+color+'"/>'
   out+='</g>'
  }
  if(comparePrior&&prior)for(const poly of prior.areas){
   const outline='M'+path(poly)+'Z'
   out+='<g class="priorOutline"><path d="'+outline+'" stroke="#162d42" stroke-width="4"/><path d="'+outline+'" stroke="#fff" stroke-dasharray="8 5" stroke-width="2.6"/></g>'
  }
  $('#studyMap').innerHTML=out
 }
 function step(delta,auto=false){
  const next=route[pos+delta]
  if(!next){pauseTour();return}
  go(ref(key,next.id),auto,auto)
  if(auto&&pos===route.length-1)pauseTour()
 }
 function hud(){
  $('#prev').disabled=pos<=0;$('#next').disabled=pos===route.length-1
  for(const e of document.querySelectorAll('[data-study="prev"]'))e.disabled=pos<=0
  for(const e of document.querySelectorAll('[data-study="next"]'))e.disabled=pos===route.length-1
 }
 function command(c){
  pauseTour()
  if(c==='next'||c==='prev')step(c==='prev'?-1:1)
  if(c==='fit')focus()
  if(c==='compare'&&prior){
   comparePrior=!comparePrior
   $('[data-study="compare"]').setAttribute('aria-pressed',String(comparePrior))
   focus();atlas.paint()
  }
  if(c==='extent'&&shown.length)atlas.fitStudy(shown.flatMap(({d})=>[[d.lon,d.lat],...shapeList(d),...(d.places||[])]))
  if(c.startsWith('layer-')){
   const k=c.slice(6)
   if(layers.has(k))layers.delete(k);else layers.add(k)
   const y=app.scrollTop;go(ref(key,record?.id||route[0].id,day),true);$('.overlay').open=true;app.scrollTop=y
  }
  if(c.startsWith('point-')){
   for(const el of document.querySelectorAll('.study li button'))el.setAttribute('aria-pressed',el.dataset.study===c)
   const p=record.places[+c.slice(6)]
   atlas.fitStudy([p,[p[0]-.05,p[1]-.03],[p[0]+.05,p[1]+.03]])
  }
 }
 function input(el){
  if(el.dataset.studyInput==='entry'&&el.value)go(ref(key,el.value))
  if(el.dataset.studyInput==='date'){
   if(el.value&&el.validity.valid)go(ref(key,record?.id||route[0].id,el.value))
   else el.value=day
  }
 }
 function year(y){
  const mid=y+'-07-01'
  if(record?.group){
   const family=route.filter(d=>d.group===record.group)
   const same=family.find(d=>fits(d,mid))||family.find(d=>d.from.startsWith(y))
   if(same)return go(ref(key,same.id,fits(same,mid)?mid:same.from))
  }
  const d=route.find(d=>d.from.startsWith(y))
  if(d)go(ref(key,d.id))
  else go(ref(key,record?.id||route[0].id,y+'-07-01'))
 }
 return {get active(){return !!key},panel,clear,prepare,draw,markers,step,hud,command,input,year,
  play(){if(pos===route.length-1||pos<0)go(ref(key,route[0].id))},
  dateFocus(){const el=$('[data-study-input="date"]');el?.focus();el?.showPicker?.()}}
})()
