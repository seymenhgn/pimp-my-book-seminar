const {icon}=art
const geo=geography
const tabs=[
 ['buendnisse','alliance','Bündnisse','Ausgangslage & Bündnisse'],
 ['fronten','fronts','Fronten','Kriegsverlauf & Fronten'],
 ['heimat','home','Heimatfront','Alltag & Heimatfront'],
 ['erinnerung','memory','Erinnerung','Erinnerung & Quellen'],
 ['projekt','book','Projekt','Über das Projekt']
]
const modes=[['politisch','map','Politisch','Politische Karte'],['fronten','fronts','Fronten','Frontverlauf'],['orte','memory','Erinnerung','Erinnerungsorte']]
const readable=d=>new Date(d+'T00:00:00Z').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
const tool=(id,symbol,name)=>`<button id="${id}" title="${name}" aria-label="${name}">${icon(symbol)}</button>`
const filigree='<span class="filigree" aria-hidden="true"><i></i></span>'
$('#toolbar').innerHTML=`
 <button class="brand" id="brand" aria-label="Der Erste Weltkrieg (1914–1918) · Zur Startkarte">${art.emblem()}
  <span><strong>Der Erste Weltkrieg</strong><small><b>1914 – 1918</b></small><em>Seminar · Pimp my Book</em></span>
 </button>
 <nav aria-label="Seminar">${tabs.map(([r,s,t,name])=>`<button data-tab="${r}" aria-controls="drawer" aria-expanded="false" title="${name}" aria-label="${name}">${icon(s)}<span>${t}</span></button>`).join('')}</nav>
 <div id="clock"><button id="dateBtn" title="Datum und Ereignis wählen">${icon('calendar')}<span id="date"></span></button>
 <div class="transport">${tool('prev','prev','Vorige Station')}${tool('play','play','Zeitachse abspielen')}${tool('next','next','Nächste Station')}</div></div>`
$('#tools').innerHTML=`<div class="brass toolset">${tool('plus','plus','Vergrößern')}${tool('minus','minus','Verkleinern')}${tool('home','pin','Europa zentrieren')}</div>
<div class="brass toolset">${tool('regions','globe','Weltkarte und Regionen')}${tool('full','expand','Vollbild umschalten')}</div>`
$('#compass').innerHTML=`<button id="north" title="Europa zentrieren" aria-label="Europa zentrieren">${art.compass()}</button><div class="scaleWrap"><div id="scale"></div><button id="key" class="brass">${icon('legend')}Legende</button></div>`
$('#timeline').innerHTML=`<div class="rail"></div>`+[1914,1915,1916,1917,1918].map(y=>`<button data-year="${y}" aria-label="Jahr ${y}"><i></i><span>${y}</span></button>`).join('')
$('#modes').innerHTML=`<div class="modeHead">${filigree}Kartenmodus${filigree}</div><div class="modeButtons">${modes.map(([k,s,t,n])=>`<button data-mode="${k}" title="${n}" aria-label="${n}">${icon(s)}<span>${t}</span></button>`).join('')}</div>`
$('#close').innerHTML=icon('close')
$('#back').innerHTML=icon('prev')
const drawer=$('#drawer')
const memoryText={
 0:'Welche Geschichte erzählt ein Gedenkstein in Sarajevo, wenn er nur die Namen des Thronfolgerpaars nennt? Lies die beiden Personenprofile und formuliere eine zweite Beschriftung.',
 7:'Wer würde in einer Erinnerung an Gallipoli aus osmanischer, australischer oder neuseeländischer Sicht im Mittelpunkt stehen? Prüfe, welche dieser Stimmen das Schulbuch zu Wort kommen lässt.',
 9:'Verdun steht heute für den Stellungskrieg und für die deutsch-französische Versöhnung. Was lässt sich über den Alltag der Verwundeten erfahren, wenn du neben der Schlachtbeschreibung auch ein Tagebuch aus einem Lazarett liest?',
 10:'Wie verändert sich die Erzählung über die Somme, wenn du das Datum des Angriffs durch eine einzelne Erfahrung aus dem Lazarett ergänzt? Welche Fragen bleiben dabei offen?',
 15:'Warum eignet sich ein Eisenbahnwagen als Erinnerungsort? Vergleiche den Wortlaut von Artikel I mit der Darstellung im Schulbuch. Wie würdest du den Unterschied zwischen Waffenstillstand und Frieden vermitteln?'
}
const addLinks=items=>'<div class="contents">'+items.map(([path,title,sub=''])=>`<a href="#${path}"><strong>${title}</strong>${sub?'<small>'+sub+'</small>':''}</a>`).join('')+'</div>'
const chaptersList=ids=>addLinks(ids.map(i=>['kapitel/'+i,chapters[i-1].title,chapters[i-1].question]))
const plate=(i)=>`<figure class="illustration"><a href="#medien/${i}">${shotPic(i,photo(i).title)}<small>${photo(i).title} · ${photo(i).year}</small></a></figure>`
const choose=(id,name,values,val,hint)=>`<label class="picker">${name}<select id="${id}">${hint?'<option value="">'+hint+'</option>':''}${values.map(([k,t])=>`<option value="${k}" ${String(k)===String(val)?'selected':''}>${t}</option>`).join('')}</select></label>`
const buttons=(items)=>'<div class="pageButtons">'+items.map(([id,n,pressed,disabled])=>`<button data-action="${id}" ${pressed===undefined?'':'aria-pressed="'+pressed+'"'} ${disabled?'disabled':''}>${n}</button>`).join('')+'</div>'
const topics=(tab)=>{
 const {day,front}=atlas.state()
 if(tab==='buendnisse'){
  const group=geo.groupNames(day),m=geo.milestones.find(x=>x[0]===day)
  const did=Object.entries(DATA.participation).filter(([,term])=>term.includes(day)).map(([id,t])=>'<p>'+link('lexikon/'+id,geo.partyTitle(id))+' · '+(day===t[0]?t[1]:day===t[3]?'Erneuter Kriegseintritt':ends[id])+'</p>').join('')
  return head(readable(day),'Ausgangslage & Bündnisse')+
  '<p>War ein Weltkrieg unvermeidbar? Vergleiche die Abkommen vor Kriegsbeginn mit den späteren Kriegseintritten.</p>'+
  choose('moment','Bündniswechsel und Kriegseintritte',geo.milestones.map(([d,items])=>[d,geo.date(d)+' · '+items.map(a=>a[1]).join(' / ')]),day,'Zeitpunkt wählen')+
  [1,2].map(n=>`<div class="party"><b><i class="swatch s${n}"></i>${group[n]}</b><p>${Object.keys(DATA.participation).filter(id=>geo.camp(id,day)===n).map(id=>link('lexikon/'+id,geo.partyTitle(id))).join(', ')||'Kein Eintrag'}</p></div>`).join('')+
  `<details><summary>Wer gehört dazu? · Grenzen der Zuordnung</summary>${geo.allianceNotes}</details>`+
  (m?`<h3>${m[1].map(a=>a[1]).join(' · ')}</h3>${did}`:'')+
  (geo.prewar(day)?'<p>Vergleiche Italien mit dem Mai 1915. Welche Bindung hat den Kriegseintritt bestimmt?</p>':day==='1918-11-11'?'<p>Die Einfärbung endet mit dem Waffenstillstand im Westen.</p>':'')+
  addLinks([['netz','Die Julikrise im Netz','17 Stationen zwischen Sarajevo und London'],['staaten','Staaten und Symbole','27 Länderprofile mit Flaggen und Wappen'],['weg/juli',paths[0].title]])+chaptersList([1,2,3])
 }
 if(tab==='fronten'){
  const f=geo.frontData[front],old=atlas.near(f),show=atlas.state().compare
  return head('Kartenlektüre · '+readable(f.date),'Kriegsverlauf & Fronten')+
  choose('frontChoice','Front und Kartenstand',geo.frontData.map((a,i)=>[i,geo.date(a.date)+' · '+a.name]),front)+
  buttons([['frontBack','Früher',undefined,!front],['frontNext','Später',undefined,front===geo.frontData.length-1],['fit','Zur Front']])+
  `<h2>${f.name}</h2><p><i class="lineKey"></i>${f.note}</p>${external(f.url,'Kartenvorlage')}`+
  (old?buttons([['compare','Vergleichslinie',show]])+(show?'<p>Weiß gestrichelt · '+geo.date(old.date)+' '+external(old.url,'Vorlage')+'</p>':''):'')+
  '<p>Die goldene Linie fasst einen historischen Kartenstand zusammen. Wo kreuzt sie eine Staatsgrenze? Welche Orte liegen trotz unveränderter Grenzen auf der anderen Seite der Front?</p><p class="fine">Die Skizze ist stark vereinfacht. Zwischen den belegten Ständen wird kein täglicher Verlauf berechnet.</p>'+
  addLinks([['atlas/front-1','Westfront im Schulbuch','Kartenfilm in neun Szenen'],['atlas','Der Krieg in Bewegung','17 Stationen aus der Chronik'],['chronik','Alle Kartenereignisse'],['weg/november',paths[2].title]])+chaptersList([4,5,6,8])
 }
 if(tab==='heimat')return head('Gesellschaft im Krieg','Alltag & Heimatfront')+plate(7)+
  '<p>'+chapters[6].intro+'</p>'+chaptersList([7])+addLinks([['weg/pflege',paths[1].title,'Zwei Fundstellen zur Krankenpflege'],['film','Was zeigt die Kamera?','Flucht im Ersten Weltkrieg · Stummfilm'],['personen','Menschen im Krieg','25 Biografien und ihre Quellen'],['werk/tagebuch','Enid Bagnold','Das Tagebuch einer Krankenpflegerin'],['vergleich/k6/jerusalem','Brief oder Tagebuch?','Singh und Turjman vergleichen']])
 if(tab==='erinnerung')return head('Seminar · Pimp my Book','Erinnerung & Quellen')+
  '<p>Ein Schulbuch aus dem Jahr 1918 erzählt den Krieg, als seine Folgen noch offen waren. Was verändert sich, wenn wir die Darstellung mit einer Erinnerung, einem Tagebuch oder einem Abkommen vergleichen?</p>'+
  addLinks([['bibliothek','Am Lesetisch','Drei Bücher und zwei Dokumente'],['vergleich','Quellen vergleichen','Zwei Stellen im direkten Vergleich'],['werk/schule',sources[0].title,'Das amerikanische Schulbuch von 1918']])+
  '<h2>Erinnerungsorte</h2>'+eventLinks(atlas.memory,true)+chaptersList([9,10])+'<h2>Wege durch die Quellen</h2>'+pathCards()
 return head('Über das Projekt','Pimp my Book')+plate(1)+
  '<p>Wie erinnern wir uns an den Ersten Weltkrieg? Im Seminar „Pimp my Book“ ergänzen wir das US-Schulbuch <em>A School History of the Great War</em> von 1918 um Karten, Fotografien und andere Stimmen aus der Zeit.</p><p>Wähle einen Ort auf der Karte, prüfe die zugehörige Quelle und entwirf eine neue Buchseite. Was würdest du anders erzählen? Wessen Blick auf den Krieg fehlt noch?</p>'+
  addLinks([['einleitung','Der Erste Weltkrieg','Einführung und Fotostrecke'],['kapitel','Alle zehn Kapitel'],['lexikon','Lexikon','58 Personen, Staaten und Begriffe'],['methode','Quellen und Methode'],['medien','Medienverzeichnis'],['karte','Kartenkritik und Bildnachweis'],['legende','Zur Bedienung des Atlas']])+
  buttons([['motion','Animationen pausieren',root.hasAttribute('data-still')],['theme','Dunkler Lesemodus',root.hasAttribute('data-dark')]])+
  '<p class="fine">Schriften von Google Fonts · <a href="fonts/cinzel-OFL.txt" target="_blank">Cinzel</a> und <a href="fonts/lora-OFL.txt" target="_blank">Lora</a>.</p>'
}
function eventLinks(ids,mem=false){
 return addLinks(ids.map(i=>{const [d,t,,,heading]=geo.events[i];return [(mem?'ort/':'welt/')+d,t,readable(d)+' · '+heading]}))
}
function eventView(i,mem){
 const [d,t,x,y,heading,body,links,chapter,r]=geo.events[i]
 const evidence=geo.refs[r]?external(geo.refs[r][1],geo.refs[r][0]):Number(r)?link('atlas/'+d,'Schulbuch · Chronik S. '+r):link('stelle/'+r,'Zur Fundstelle')
 return head((mem?'Erinnerungsort':(i+1)+' / '+geo.events.length)+' · '+readable(d),t)+
 `<div class="winfo"><h2>${heading}</h2><p>${body}</p></div>`+
 (mem?'<h3>Spuren der Erinnerung</h3><p>'+memoryText[i]+'</p>':'')+
 `<div class="evidence">${evidence}</div><div class="chips">${links.split(' ').map(chip).join('')}</div>`+
 addLinks([['kapitel/'+chapter,chapters[chapter-1].title,chapters[chapter-1].question],...(mem?[['erinnerung','Alle Erinnerungsorte'],['kapitel/10','Erinnerung']]:[['chronik','Alle Kartenereignisse']])])+
 buttons([['focus','Zum Ort'],['earlier','Vorige Station',undefined,!i],['later','Nächste Station',undefined,i===geo.events.length-1]])
}
function country(code){
 const r=atlas.areas.find(x=>x.id===code)
 if(!r)return mapView('karte')
 const {day,blocs}=atlas.state(),related=geo.profile[code],previous=geo.rows.find(x=>x.id===code&&x.from<='1914-06-28'&&x.to>='1914-06-28')
 const dom=atlasDominion(r,day)
 const historical=code===710?chinaStatus(day)+'. Die einheitliche Fläche gibt den chinesischen Herrschaftsanspruch wieder. Die Macht der Regierung in Peking reichte je nach Region unterschiedlich weit. Vergleiche die Ortsmarken mit der Lage im Jahr 1917.':code===640?'Die Reichsgrenze gibt die Reichweite der osmanischen Verwaltung nur unvollständig wieder. Auf der Arabischen Halbinsel konkurrierten lokale Dynastien und Stammesverbände um Macht und Ressourcen.':dom?.note
 const detail=historical||(!previous?'Im Juni 1914 war dieses Gebiet im Modell noch nicht separat ausgewiesen.':previous.path===r.path?'Der Umriss entspricht dem Stand vom 28. Juni 1914. Auch bei einer Besetzung kann eine Grenze unverändert bleiben.':'Der Umriss weicht vom Stand am 28. Juni 1914 ab. Wechsle zwischen den Grenzständen und suche die veränderte Linie.')
 const e=pick(lex,related)
 return head('Gebiet · '+readable(day),r.name)+
 (code===710?addLinks([['region/ostasien/1914','Ostasien 1914','Peking, Pachtgebiete und Autonomie'],['region/ostasien/1918','Ostasien 1918','Regionale Machthaber und Gegenregierung in Kanton']]):code===640?addLinks([['region/arabien/1914','Arabien 1914'],['region/arabien/1917','Arabien nach Beginn des Aufstands']]):'')+
 (dom?'<h2 class="domTitle">'+dom.tag+'</h2>'+(dom.owner?'<div class="keyItem"><i style="background:'+atlasInk[dom.owner][1]+'"></i> Farbzuordnung · '+atlasInk[dom.owner][0]+'</div>':''):'')+
 (e?'<div class="stateFlags">'+stateFlags(e.id)+'</div><p>'+e.text+'</p>':'')+
 (blocs?'<h3>'+geo.groupNames(day)[geo.camp(related,day)]+'</h3>':'')+
 '<p>'+detail+'</p>'+(historical?atlasGuides():'')+'<p class="fine">CShapes · GW '+code+' · Datenintervall im Atlas '+geo.date(r.from<'1914-06-28'?'1914-06-28':r.from)+' – '+geo.date(r.to>'1918-12-31'?'1918-12-31':r.to)+'</p>'+
 buttons([['focusCountry','Gebiet zentrieren'],['early','Juni 1914'],['late','Dez. 1918']])+
 addLinks([...(related?[['lexikon/'+related,'Zum historischen Profil'],['welt/staat-'+related,'Im Bündnissystem verorten']]:[]),['kapitel/6','Globaler Krieg'],['karte','Staaten und Gebiete'],['chronik','Zur Ereignisleiste']])
}
let synced=true
function mapView(section){
 const {day,visible,blocs,capitals,event}=atlas.state()
 const list=geo.events.map(([d,t],i)=>[i,geo.date(d)+' · '+t])
 const eventPick=choose('station','Station wählen',list,event)
 const dateInput=`<label class="picker">Grenzstand<input id="stamp" type="date" min="1914-06-28" max="1918-12-31" value="${day}"></label>`+buttons([['sync','Mit Zeitachse',synced],['early','Juni 1914'],['late','Dez. 1918']])
 const change=()=>{
  const base=geo.rows.filter(r=>r.from<='1914-06-28'&&r.to>='1914-06-28')
  const added=atlas.areas.filter(r=>!base.some(p=>p.id===r.id)),lost=base.filter(r=>!atlas.areas.some(p=>p.id===r.id))
  return '<h3>Kartenvergleich · '+atlas.areas.length+' Gebiete</h3><p>'+(added.length?'Seit Juni 1914 neu ausgewiesen, zum Beispiel '+added.slice(0,4).map(r=>r.name).join(', ')+'. ':'Suche Österreich-Ungarn und wechsle dann zu Dezember 1918. Welche Grenzen bleiben erkennbar? ')+(lost.length?'Nicht mehr separat erfasst sind '+lost.map(r=>r.name).join(', ')+'.':'')+'</p>'+added.filter(x=>[290,305,310,315,375].includes(x.id)).map(r=>link('gebiet/'+r.id,r.name,'chip')).join(' ')
 }
 if(section==='chronik')return head('Weltatlas · 1914 – 1918','Zeitachse')+eventPick+buttons([['focus','Zum Ort'],['tour','Abspielen']])+dateInput+(!synced?change():'')+'<h2>Kartenereignisse</h2>'+eventLinks(list.map(a=>a[0]))
 if(section==='legende')return head('Weltatlas · 1914 – 1918','Legende')+
 (blocs?'<h2>Bündnisfarben</h2><p>Terrakotta und Blau zeigen die beiden Gruppen am gewählten Datum. Die neutralen Farbtöne stehen für fehlende Zuordnung.</p>':'<h2>Staaten und Herrschaftsräume</h2><div class="inkKey">'+atlasLegend()+'</div><p>Die Grundfarbe verbindet eine Macht mit ihren Kolonien, Protektoraten und Dominions. Ein Klick auf das Gebiet erläutert die jeweilige Beziehung. Die Schraffur zeigt ausgewählte Besetzungen, auch bei nur teilweiser Kontrolle. Bei deutschen Kolonien bleibt dabei die ursprüngliche Grundfarbe bestehen.</p>')+
 '<h2>Militärgeografie</h2><p>Grüne Schraffuren markieren Waldregionen wie die Ardennen. Schlachtorte, Festungen und Flüsse lassen sich auch außerhalb der jeweiligen Kampfzeit erkunden. Das Datum steht im Lesefenster.</p>'+sitePicker(day)+atlasGuides()+
 '<div class="legendList">'+[['star','Sarajevo · Attentat'],['flag','Politisches Ereignis'],['fronts','Schlacht oder Landung'],['ship','Krieg zur See'],['quill','Diplomatie und Verträge'],['memory','Erinnerungsort']].map(([i,t])=>`<div><i class="sample ${i}">${icon(i)}</i>${t}</div>`).join('')+
 '<div><i class="sample dot"></i>Hauptstadt</div><div><i class="lineKey"></i>Belegter Frontverlauf</div></div><p>Die Karte zeigt Orte aus allen Kriegsjahren. Beim Anklicken öffnet sich die passende Station. Nah beieinanderliegende Orte werden beim Vergrößern sichtbar. Alle Stationen findest du auf der Zeitachse.</p><p>Ziehe die Karte oder nutze die Pfeiltasten. Mit dem Mausrad, zwei Fingern oder + und − änderst du den Maßstab. Der Kompass führt zurück nach Europa.</p>'+
 addLinks([['chronik','Zeitachse und Kartenereignisse'],['karte','Kartenansicht und Ebenen'],['buendnisse','Bündnisfarben'],['lexikon','Lexikon']])+geo.notes
 return head('Weltatlas · '+readable(day),'Kartenansicht')+
 addLinks([['thema','Themenatlas','Sechs historische Kartenebenen']])+buttons([['global','Welt'],['europe','Europa'],['focus','Zum Ort']])+
 choose('region','Weitere Regionen',['Afrika','Naher Osten','Ostasien','Südasien','Amerika','Ozeanien'].map((n,i)=>[i,n]),'','Region wählen')+
 sitePicker(day)+choose('country','Staat oder Gebiet erkunden',atlas.areas.map(r=>[r.id,[r.name,atlasDominion(r,day)?.tag].filter(Boolean).join(' · ')]),'',atlas.areas.length+' Staaten und Gebiete')+
 buttons([['visible','Grenzen',visible],['capitals','Städte',capitals],['features','Schauplätze',atlas.state().features],['blocs','Bündnisse',blocs]])+dateInput+(!synced?change():'')+addLinks([['chronik','Alle Kartenereignisse'],['legende','Legende und Bedienung']])+geo.notes+
 '<p class="fine">Relief, Flüsse und Seen dienen der heutigen geografischen Orientierung. '+external('https://www.naturalearthdata.com/downloads/10m-raster-data/10m-shaded-relief/','Natural Earth · Shaded Relief')+' · '+external('https://www.naturalearthdata.com/downloads/10m-physical-vectors/','Gewässer')+' · Public Domain. Die Maßstabsleiste gilt für die Kartenmitte.</p>'
}
let last='',timer,tabName='',returnFocus

history.scrollRestoration='manual'
for(const k of ['motion','theme'])root.toggleAttribute(k==='theme'?'data-dark':'data-still',loadPref(k))
const inReader=()=>!drawer.inert
function remember(){
 history.replaceState({...history.state,y:app.scrollTop,q:$('#query')?.value,c:$('#category')?.value,opened:[...app.querySelectorAll('details')].map(d=>d.open),map:atlas.state(),sync:synced},'')
}
function go(hash,replace=false,auto=false){
 if(!auto)pauseTour()
 if(!inReader())returnFocus=document.activeElement
 const same=location.hash===hash
 if(!same&&!replace)remember()
 const route=hash.slice(1).split('/')[0],section=tabs.some(t=>t[0]===route)
 const state={back:!section&&inReader()&&!replace||replace&&!!history.state?.back,tab:section?route:tabName}
 if(same||replace)history.replaceState(state,'',hash)
 else history.pushState(state,'',hash)
 render()
}
function closeDrawer(){
 pauseTour()
 remember()
 history.pushState({},'','#start')
 render()
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})
 else $('#map').focus({preventScroll:true})
}
function cleanup(){
 if(last==='staaten')stopFlags()
 if(last==='netz')networkCleanup()
 if(last==='bibliothek')window.archiveCleanup?.()
 if(last==='personen')window.peopleCleanup?.()
 if(last==='atlas')atlasCleanup()
}
function hud(){
 const {day,event,mode,front}=atlas.state()
 $('#date').textContent=readable(day)
 $('#dateBtn').setAttribute('aria-label','Datum und Ereignis wählen · '+readable(day))
 for(const el of document.querySelectorAll('[data-year]'))el.setAttribute('aria-pressed',el.dataset.year===day.slice(0,4))
 for(const el of document.querySelectorAll('[data-mode]'))el.setAttribute('aria-pressed',el.dataset.mode===mode)
 for(const el of document.querySelectorAll('[data-tab]'))el.setAttribute('aria-expanded',el.dataset.tab===tabName&&inReader())
 $('#timeline').style.setProperty('--pos',(+day.slice(0,4)-1914)*25+'%')
 $('#prev').disabled=mode==='fronten'?front===0:event<=0
 $('#next').disabled=mode==='fronten'?front===geo.frontData.length-1:event>=geo.events.length-1
 if(studies.active)studies.hud()
 atlas.paint()
}
function showFront(i,fit=true){
 const f=geo.frontData[i]
 if(!f)return
 synced=true
 atlas.change({mode:'fronten',visible:true,blocs:false,front:i,day:f.date,selected:null})
 if(fit)atlas.fitFront()
}
function topicMode(r){
 const {mode,day,front}=atlas.state()
 if(r==='fronten'){
  const index=mode==='fronten'?front:Math.max(0,geo.frontData.findLastIndex(f=>f.date<=day))
  showFront(index)
 }else if(r==='buendnisse'){
  atlas.change({mode:'politisch',blocs:true,visible:true,selected:null});atlas.home()
 }else if(r==='erinnerung'||r==='heimat'){
  atlas.change({mode:r==='erinnerung'?'orte':'politisch',blocs:false,visible:true,selected:null});atlas.home()
 }
}
function render(restore=false){
 let [r,x,y]=location.hash.slice(1).split('/')
 if(!r)r='start'
 if(r==='welt'&&(!x||['fronten','buendnisse'].includes(x)))r=x||'karte'
 const state=history.state||{}
 cleanup()
 if(r!=='thema'&&studies.active){studies.clear();atlas.change({});atlas.home(true)}
 if(restore&&state.map){atlas.change(state.map);synced=state.sync??true}
 if(r==='region'&&['global','europe',...Object.keys(atlasPresets)].includes(x)){
  r='start';atlas.change({mode:'politisch',blocs:false,features:true,visible:true,selected:null})
  if(y&&/^191[4-8]$/.test(y)){const i=geo.events.findIndex(e=>e[0].startsWith(y));atlas.change({event:i,day:geo.events[i][0]});synced=true}
  atlas.region(x)
 }
 if(r==='start'){
  tabName='';last='';drawer.inert=true;root.classList.remove('reading')
  root.dataset.page='start'
  if(atlas.state().selected)atlas.change({selected:null})
  if(pref.matches||root.hasAttribute('data-still'))app.replaceChildren()
  else setTimeout(()=>{if(!inReader())app.replaceChildren()},310)
  document.title='Der Erste Weltkrieg (1914–1918) · Pimp my Book';hud();return
 }
 const wasOpen=inReader()
 drawer.inert=false
 root.classList.add('reading')
 let section=tabs.find(t=>t[0]===r)
 const entity=r==='lexikon'&&pick(lex,x)
 if(section)tabName=r
 else if(r==='ort')tabName='erinnerung'
 else if(r==='welt')tabName=x?.startsWith('staat-')?'buendnisse':'fronten'
 else if(r==='gebiet')tabName='buendnisse'
 else if(['thema','chronik','legende','karte'].includes(r))tabName=''
 else tabName=state.tab||({netz:'buendnisse',staaten:'buendnisse',atlas:'fronten',personen:'heimat',film:'heimat',lexikon:'projekt',medien:'projekt',methode:'projekt',einleitung:'projekt',kapitel:'projekt'}[r]||'erinnerung')
 if(section&&(!restore||!state.map))topicMode(r)
 let content=''
 if(r==='thema'){synced=true;content=studies.panel(x,y,location.hash.split('/')[3])}
 else if(section)content=topics(r)
 else if(r==='welt'&&x?.startsWith('staat-')){
  const id=x.slice(6),code=+Object.keys(geo.profile).find(k=>geo.profile[k]===id)
  if(code&&DATA.participation[id]){
   atlas.change({mode:'politisch',selected:code,visible:true,blocs:true,day:DATA.participation[id][0]})
   atlas.focusCountry(code);content=country(code)
  }
 }else if(r==='welt'||r==='ort'){
  const i=Math.max(0,geo.events.findIndex(e=>e[0]===x)),mem=r==='ort'&&atlas.memory.includes(i)
  if(!restore||!state.map){
   atlas.change({mode:mem?'orte':'politisch',selected:null,event:i,...(synced?{day:geo.events[i][0]}:{})})
   atlas.focusEvent(i)
  }
  content=eventView(i,mem)
  if(!synced)content=tag('Fester Grenzstand · '+geo.date(atlas.state().day))+content
 }else if(r==='schauplatz'){
  const d=atlasPlaces(atlas.state().day).find(t=>siteKey(t)===x)
  if(d){content=researchPane(d,atlas.state().day);if(!restore)atlas.focusSite(d)}
  else content=mapView('karte')
 }else if(r==='gebiet'){
  atlas.change({selected:+x,visible:true});content=country(+x)
 }else if(['chronik','legende','karte'].includes(r))content=mapView(r)
 else if(entity)content=entry(entity)
 else content=({einleitung:opening,staaten:nations,kapitel:()=>chapterView(x),netz:()=>networkView(x),personen:()=>peopleView(x,y),medien:()=>creditsView(x),film:filmView,bibliothek:archiveView,werk:()=>book(x)?work(book(x)):archiveView(),weg:()=>pick(paths,x)?pathView(pick(paths,x)):archiveView(),stelle:()=>loc(x)?reader(loc(x)):archiveView(),vergleich:()=>compare(matchPassage(x)||loc('s70'),matchPassage(y)||loc('l33')),lexikon:()=>indexView(x==='flaggen'),atlas:()=>atlasView(x),methode:()=>head('Dokumentation','Quellen und Methode')+'<div class="method">'+method+'</div>'}[r]||opening)()
 if(!content){content=mapView('karte');r='karte'}
 if(content.includes('id="desk"'))r='bibliothek'
 if(content.includes('id="montage"'))r='einleitung'
 last=r
 root.dataset.page=r
 const sectionTitle={thema:'Themenatlas',schauplatz:'Schauplätze',legende:'Legende',karte:'Weltatlas',chronik:'Zeitachse',gebiet:'Staaten und Gebiete',welt:'Weltatlas',ort:'Erinnerungsorte',einleitung:'Einführung',lexikon:'Lexikon',personen:'Menschen',atlas:'Kartenfilm',netz:'Julikrise',bibliothek:'Bibliothek',kapitel:'Kapitel',vergleich:'Quellenvergleich',werk:'Bibliothek',stelle:'Leseraum',weg:'Quellenweg',methode:'Dokumentation',medien:'Medienverzeichnis',film:'Filmarchiv',staaten:'Staatenprofile'}
 $('#sectionName').textContent=sectionTitle[r]||section?.[2]||'Pimp my Book'
 $('#back').hidden=!state.back
 app.innerHTML=content
 annotate(app,entity?.id)
 if(r==='staaten')startFlags()
 if(r==='netz')networkMount()
 if(r==='bibliothek')archiveMount()
 if(r==='personen')peopleMount()
 exhibitionMount(r==='einleitung'?'start':r,x)
 if(r==='atlas')atlasMount()
 if(r==='lexikon'&&!entity){$('#query').value=state.q||'';$('#category').value=state.c||'Alle';filter()}
 app.querySelectorAll('details').forEach((d,i)=>d.open=state.opened?.[i]??d.open)
 app.scrollTop=state.y||0
 if(!wasOpen||!timer)app.focus({preventScroll:true})
 document.title=(entity?.title||app.querySelector('h1')?.innerText||$('#sectionName').textContent).replaceAll('\n',' ')+' · Der Erste Weltkrieg'
 hud()
}
function refresh(keep=true){
 const y=keep?app.scrollTop:0
 remember();render(true);app.scrollTop=y
}
function pauseTour(){
 if(!timer)return
 clearInterval(timer);timer=null
 $('#play').innerHTML=icon('play')
 $('#play').title='Zeitachse abspielen';$('#play').setAttribute('aria-label',$('#play').title)
}
function jump(i,auto=false){
 if(!geo.events[i])return
 go('#welt/'+geo.events[i][0],auto,auto)
}
function step(n,auto=false){
 if(studies.active)return studies.step(n,auto)
 const {mode,front,event}=atlas.state()
 if(mode==='fronten'){
  if(!geo.frontData[front+n])return pauseTour()
  showFront(front+n);if(last!=='fronten')go('#fronten',auto,auto);else refresh(false)
 }else{
  if(!geo.events[event+n])return pauseTour()
  jump(event+n,auto)
 }
 if(auto&&$('#next').disabled)pauseTour()
}
function tour(){
 if(timer)return pauseTour()
 if(studies.active){studies.play();timer=setInterval(()=>step(1,true),6500);$('#play').innerHTML=icon('pause');$('#play').setAttribute('aria-label','Rundgang pausieren');return}
 synced=true
 const {mode,front,event}=atlas.state()
 if(mode==='fronten'){
  showFront($('#next').disabled?0:front)
  go('#fronten')
 }else jump($('#next').disabled?0:event)
 timer=setInterval(()=>step(1,true),8000)
 $('#play').innerHTML=icon('pause')
 $('#play').title='Zeitachse pausieren';$('#play').setAttribute('aria-label',$('#play').title)
}
function year(y){
 if(studies.active)return studies.year(y)
 pauseTour();synced=true
 const state=atlas.state()
 if(state.mode==='fronten'){
  const i=geo.frontData.findIndex(a=>a.date.startsWith(y))
  if(i>=0){showFront(i);if(inReader())go('#fronten');else hud();return}
 }
 const i=geo.events.findIndex(a=>a[0].startsWith(y))
 if(last==='welt'||last==='ort'){jump(i);return}
 const day=geo.events[i][0],reset=state.mode==='fronten'
 atlas.change({day,event:i,selected:null,...(reset?{mode:'politisch'}:{})})
 if(reset)atlas.home()
 if(last==='fronten'){jump(i);return}
 if(['buendnisse','karte','chronik','gebiet','schauplatz'].includes(last))refresh(false)
 hud()
}
function changeDate(d){
 pauseTour()
 const follow=d==='sync'
 synced=follow
 const target=follow?geo.events[atlas.state().event][0]:d
 atlas.change({day:target,mode:'politisch',visible:true})
 refresh()
}
function mode(k){
 pauseTour()
 if(k==='fronten')go('#fronten')
 else{
  const prev=atlas.state().mode
  atlas.change({mode:k,blocs:false,visible:true,selected:null})
  if(inReader())closeDrawer()
  if(k==='orte'||prev==='fronten')atlas.home()
  hud()
 }
}
function action(k){
 const a=atlas.state()
 if(k!=='tour')pauseTour()
 if(k==='motion'||k==='theme'){
  const name=k==='theme'?'data-dark':'data-still'
  root.toggleAttribute(name)
  try{localStorage.setItem('portal-'+k,+root.hasAttribute(name))}catch{}
  refresh()
 }
 if(k==='global'||k==='europe'){atlas.region(k);if(wantsSmall())closeDrawer()}
 if(k==='earlier')jump(a.event-1)
 if(k==='later')jump(a.event+1)
 if(k==='tour')tour()
 if(k==='focus'){jump(a.event);atlas.focusEvent(a.event)}
 if(k==='focusCountry')atlas.focusCountry(a.selected)
 if(k==='fit')atlas.fitFront()
 if(k==='compare'){atlas.change({compare:!a.compare});atlas.fitFront();refresh()}
 if(k==='frontNext'||k==='frontBack')step(k==='frontNext'?1:-1)
 if(k==='sync')changeDate(synced?a.day:'sync')
 if(k==='early'||k==='late')changeDate(k==='early'?'1914-06-28':'1918-12-31')
 if(k==='features'||k==='visible'||k==='capitals'||k==='blocs'){
  const patch={[k]:!a[k]}
  if(k==='blocs'&&!a.blocs){patch.visible=true;patch.mode='politisch'}
  if(k==='visible'&&a.visible){patch.blocs=false;patch.mode='politisch';patch.selected=null}
  atlas.change(patch);refresh()
 }
}
function wantsSmall(){return matchMedia('(max-width:730px)').matches}
const back=()=>history.state?.back?history.back():go('#lexikon')
$('#close').onclick=closeDrawer;$('#back').onclick=back
$('#prev').onclick=()=>{pauseTour();step(-1)}
$('#next').onclick=()=>{pauseTour();step(1)}
$('#play').onclick=tour
$('#focusRegion').innerHTML='<option value="">Kartenausschnitt</option><option value="global">Welt</option><option value="europe">Europa</option>'+Object.entries(atlasPresets).map(([v,d])=>'<option value="'+v+'">'+d[4]+'</option>').join('')
$('#brand').onclick=()=>{
 if(inReader()||location.hash.startsWith('#region/'))closeDrawer()
 pauseTour();synced=true
 atlas.change({day:geo.events[0][0],mode:'politisch',selected:null,event:0,front:0,compare:false,blocs:false,visible:true,capitals:true,features:true})
 atlas.home();hud()
}
$('#openStudies').onclick=()=>go('#thema')
$('#dateBtn').onclick=()=>studies.active?studies.dateFocus():last==='chronik'?closeDrawer():go('#chronik')
$('#key').onclick=()=>last==='legende'?closeDrawer():go('#legende')
$('#regions').onclick=()=>last==='karte'?closeDrawer():go('#karte')
$('#home').onclick=$('#north').onclick=()=>{pauseTour();atlas.home()}
$('#plus').onclick=()=>{pauseTour();atlas.zoom(1.38)}
$('#minus').onclick=()=>{pauseTour();atlas.zoom(1/1.38)}
$('#full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{$('#announce').textContent='Der Browser unterstützt das Vollbild hier nicht.'}
}
if(!document.fullscreenEnabled)$('#full').hidden=true
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&inReader()&&!document.fullscreenElement)closeDrawer()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseTour()})
document.addEventListener('click',e=>{
 if(e.defaultPrevented)return
 const btn=e.target.closest('button'),a=e.target.closest('a[href^="#"]')
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  if(a.id==='openBook'&&!pref.matches&&!root.hasAttribute('data-still')){
   a.classList.add('opened');setTimeout(()=>{if(a.isConnected)go(a.hash)},580)
  }else go(a.hash)
  return
 }
 if(btn?.id==='enlarge'||e.target.id==='province'){
  const img=$('#province'),small=img.style.width==='100%'
  img.style.width=small?'1250px':'100%';img.style.cursor=small?'zoom-out':'zoom-in'
  $('#enlarge').textContent=small?'Karte verkleinern':'Karte vergrößern';return
 }
 if(!btn)return
 const b=btn.dataset
 if(b.study)studies.command(b.study)
 if(b.tab){if(inReader()&&b.tab===tabName)closeDrawer();else go('#'+b.tab)}
 if(b.year)year(b.year)
 if(b.mode)mode(b.mode)
 if(b.event!==undefined)go('#'+(atlas.state().mode==='orte'?'ort/':'welt/')+geo.events[b.event][0])
 if(b.site)go('#schauplatz/'+b.site)
 if(b.town)go('#'+(Number(b.town)?'gebiet/':'lexikon/')+b.town)
 if(b.action)action(b.action)
 if(btn.id==='closeEntry')back()
 if(b.scroll)$('#'+b.scroll).scrollIntoView({block:'start'})
})
document.addEventListener('input',e=>{if(['query','category'].includes(e.target.id))filter()})
document.addEventListener('change',e=>{
 const el=e.target,v=el.value
 if(el.id==='category')filter()
 if(el.dataset.studyInput)studies.input(el)
 if(el.dataset.side!=null)go('#vergleich/'+[...document.querySelectorAll('[data-side]')].map(s=>s.value).join('/'))
 if(!v)return
 if(el.id==='frontChoice'){pauseTour();showFront(+v);refresh(false)}
 if(el.id==='station')jump(+v)
 if(el.id==='sitePicker')go('#schauplatz/'+v)
 if(el.id==='focusRegion'){go('#region/'+v);el.value='';$('#map').focus({preventScroll:true})}
 if(el.id==='country'){go('#gebiet/'+v);atlas.focusCountry(+v)}
 if(el.id==='region'){pauseTour();atlas.region(v);el.value='';if(wantsSmall())closeDrawer()}
 if(el.id==='stamp'){if(el.validity.valid)changeDate(v);else el.value=atlas.state().day}
 if(el.id==='moment'){changeDate(v)}
})
addEventListener('popstate',()=>{pauseTour();render(true)})
render()
