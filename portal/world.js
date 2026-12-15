// Mercator in hundredths of projected degrees. All UI state is local to this atlas.
;(()=>{
const refs={
 a:['National Army Museum · Kolonien in Afrika, S. 1','https://ww1.nam.ac.uk/wp-content/uploads/2015/04/TeachersNotes-EastAfrica.pdf#page=1'],
 j:['Ishizu · Japan and the First World War','https://www.nids.mod.go.jp/english/publication/joint_research/series19/pdf/series19.pdf#page=70'],
 g:['GHDI · Deutschland und Europa 1914–1918','https://germanhistorydocs.org/en/wilhelmine-germany-and-the-first-world-war-1890-1918/germany-and-europe-in-the-first-world-war-1914-1918.pdf']
}
// Datum, Ort, geographische Länge und Breite, Ereignis, Kommentar, Kontext, Kapitel, Nachweis.
const events=[
['1914-06-28','Sarajevo',18.41,43.86,'Ein Attentat in Bosnien','Franz Ferdinand und Sophie werden ermordet. Die Nachricht erreicht eine Hauptstadt nach der anderen. Welche Entscheidung hätte anders ausfallen können?','oeu serbien julikrise',2,'s70'],
['1914-07-05','Potsdam',13.06,52.4,'Rückendeckung für Wien','Der Botschafter berichtet von Wilhelms Zusage. Unterscheide seine Schilderung von dem, was das Schulbuch später über einen Beschluss vermutet.','reich wilhelm-ii blankoscheck',3,'b5'],
['1914-07-28','Wien',16.37,48.21,'Krieg gegen Serbien','Österreich-Ungarn erklärt Serbien den Krieg. Vergleiche den Zeitpunkt mit der deutschen Unterstützungszusage.','oeu serbien',3,'181'],
['1914-08-04','Brüssel',4.35,50.85,'Belgien und Großbritannien','Deutsche Truppen überschreiten die belgische Grenze. Großbritannien tritt in den Krieg ein. Brüssel markiert das Land, nicht den Ort des Grenzübertritts.','be gb reich',4,'181'],
['1914-08-23','Tokio',139.69,35.68,'Japan erklärt Deutschland den Krieg','Der Krieg erreicht Ostasien. Folge der Zeitleiste bis November. Warum ist eine chinesische Hafenstadt für diese Geschichte wichtig?','jp gb reich',6,'181'],
['1914-08-26','Lomé',1.22,6.13,'Kolonialkrieg in Westafrika','Die deutsche Kolonie Togo fällt an die Alliierten. Die Küstenstadt steht hier für das Kolonialgebiet. Wer durfte über dessen Zukunft entscheiden?','reich fr gb',6,'a'],
['1914-11-07','Qingdao',120.38,36.07,'Ein Hafen in China','Japanische und britische Kräfte nehmen den deutschen Stützpunkt im Pachtgebiet Kiautschou ein. Die Farben der Staaten erzählen wenig über die Menschen in der Stadt.','jp cn reich',6,'j'],
['1915-04-25','Gallipoli',26.28,40.22,'An den Dardanellen','Alliierte Truppen landen auf der Halbinsel. Die Geografie der Meerenge verbindet das Mittelmeer mit dem Weg zum Schwarzen Meer.','osman gb fr',6,'182'],
['1915-05-07','Vor Irland',-8.55,51.42,'Die Lusitania sinkt','Beim Untergang des Passagierschiffs sterben auch US-Bürger. Fast zwei Jahre vergehen bis zum amerikanischen Kriegseintritt.','usa gb reich',6,'183'],
['1916-02-21','Verdun',5.38,49.16,'Monate an der Westfront','Bei Verdun beginnt eine monatelange Schlacht. Ein Punkt auf der Karte kann ihre Dauer und die Erfahrungen der Verwundeten kaum wiedergeben.','fr reich krankenpflege',5,'184'],
['1916-07-01','Somme',2.69,50.0,'Eine weitere Front in Frankreich','Britische und französische Truppen beginnen die Offensive an der Somme. Wie verändert sich das Bild des Krieges im Vergleich mit dem Bericht aus einem Lazarett?','fr gb bagnold',5,'184'],
['1917-03-11','Bagdad',44.37,33.32,'Im Osmanischen Reich','Britische Truppen ziehen in Bagdad ein. Welche Perspektive fehlt, wenn eine Chronik den Krieg nur aus Sicht der einziehenden Truppen beschreibt?','osman gb',6,'185'],
['1917-03-15','Petrograd',30.32,59.94,'Das Ende des Zarenreichs','Nikolaus II. dankt ab. Petrograd steht für das politische Zentrum der Revolution. Das Datum folgt dem gregorianischen Kalender.','ru',7,'185'],
['1917-04-06','Washington',-77.04,38.91,'Die USA treten ein','Die USA erklären Deutschland den Krieg. Das Schulbuch erscheint in den Vereinigten Staaten. Mit welchen Erwartungen lesen seine Autoren die Ereignisse?','usa reich',6,'185'],
['1918-03-03','Brest-Litowsk',23.69,52.1,'Ein Frieden im Osten','Sowjetrussland und die Mittelmächte unterzeichnen einen Friedensvertrag. Der Krieg im Westen geht weiter.','ru reich oeu',8,'187'],
['1918-11-11','Compiègne',2.91,49.43,'Die Kämpfe im Westen ruhen','Der Waffenstillstand beendet die Kämpfe an der Westfront. Vergleiche Artikel I mit der Darstellung im amerikanischen Schulbuch.','waffenstillstand kapitulation',8,'v1']
]
const cities=[
 ['London',-.12,51.5,'gb'],['Paris',2.35,48.85,'fr'],['Berlin',13.4,52.52,'reich'],['Wien',16.37,48.21,'oeu'],['Konstantinopel',28.97,41,'osman'],['Rom',12.49,41.9,'it'],['Petrograd',30.32,59.94,'ru'],['Belgrad',20.46,44.82,'serbien'],['Brüssel',4.35,50.85,'be'],['Sofia',23.32,42.7,'bg'],['Washington',-77,38.9,'usa'],['Tokio',139.7,35.68,'jp'],['Peking',116.4,39.9,'cn'],['Rio de Janeiro',-43.17,-22.91,'br'],['Lissabon',-9.14,38.71,'pt']
]
const cart=(x,y)=>[(x+180)*100,(180-180/Math.PI*Math.asinh(Math.tan(y*Math.PI/180)))*100]
const {rows,paths}=DATA.boundaries
const profile={2:'usa',40:'cu',41:'ht',90:'gt',91:'hn',93:'ni',94:'cr',95:'pa',140:'br',200:'gb',211:'be',220:'fr',235:'pt',255:'reich',300:'oeu',325:'it',340:'serbien',341:'me',350:'gr',355:'bg',360:'ro',365:'ru',450:'lr',640:'osman',710:'cn',740:'jp',800:'siam'}
const anchors={255:[11.4,50.7],220:[1.9,46.3],300:[20.4,46.6],365:[33.5,53.6],200:[-2.6,54.8]}
const palette=['#365960','#67544c','#464e66','#4b6153','#765c44','#4b6375','#62556a','#3e6561','#666443']
const tint={255:1,300:0,365:2,220:5,200:6,640:4,325:3,340:6,355:8,360:3,211:8,210:3,225:8,230:1,350:5}
const regions=[[18,3,83],[43,31,49],[116,36,72],[80,21,54],[-82,9,147],[135,-18,91]]
const central=['oeu','reich','osman','bg']
const triple=['oeu','reich','it'],entente=['gb','fr','ru']
const prewar=d=>d<'1914-07-28'
const camp=(id,d)=>{
 if(prewar(d))return triple.includes(id)?1:entente.includes(id)?2:0
 const term=DATA.participation[id]
 if(!term||d<term[0]||d>='1918-11-11'||(term[2]&&d>=term[2]&&(!term[3]||d<term[3])))return 0
 return central.includes(id)?1:2
}
const groupNames=d=>prewar(d)?['Keine Zuordnung','Dreibund','Triple Entente']:['Keine Zuordnung','Mittelmächte','Alliierte und assoziierte Mächte']
const partyTitle=id=>DATA.lex.find(o=>o.id===id).title
const momentList=Object.entries(DATA.participation).flatMap(([id,[start,,end,again]])=>[[start,partyTitle(id)],[end,partyTitle(id)+' · Zäsur'],[again,partyTitle(id)+' · Wiedereintritt']]).filter(row=>row[0])
momentList.push(['1914-06-28','Bündnisse vor dem Krieg'],['1918-11-11','Waffenstillstand im Westen'])
const milestones=Object.entries(momentList.reduce((a,x)=>{(a[x[0]]??=[]).push(x);return a},{})).sort(([a],[b])=>a.localeCompare(b))
const landmarks={
 Westfront:[['Reims',4.03,49.26],['Arras',2.78,50.29],['Verdun',5.38,49.16],['Ypern',2.89,50.85],['Amiens',2.30,49.89],['Metz',6.18,49.12],['Straßburg',7.75,48.58]],
 Ostfront:[['Warschau',21.01,52.23],['Brest-Litowsk',23.69,52.1],['Luzk',25.33,50.75],['Pinsk',26.10,52.12],['Lemberg',24.03,49.84],['Dünaburg',26.53,55.87]],
 Italienfront:[['Venedig',12.34,45.44],['Triest',13.77,45.65],['Karfreit',13.58,46.25],['Asiago',11.51,45.88],['Trient',11.12,46.07]],
 Salonikifront:[['Saloniki',22.94,40.64],['Monastir',21.34,41.03],['Doiransee',22.75,41.19]],
 'Rumänische Front':[['Bukarest',26.1,44.43],['Focșani',27.18,45.7],['Iași',27.59,47.16]],
 Palästinafront:[['Jerusalem',35.22,31.78],['Gaza',34.47,31.5],['Beerscheba',34.79,31.25],['Jaffa',34.75,32.05]]
}
const frontData=DATA.fronts
const layerPanel=()=>`<div data-w="alliances" class="layers" hidden>
<div class="wbar"><select data-w="moment" aria-label="Bündniswechsel und Kriegseintritte"><option value="">Zeitpunkt wählen</option>${milestones.map(([d,items])=>'<option value="'+d+'">'+date(d)+' · '+items.map(a=>a[1]).join(' / ')+'</option>').join('')}</select><div data-w="key"></div></div>
<details><summary>Wer gehört dazu? · Grenzen der Zuordnung</summary><div data-w="members"></div>
<p>Die Einfärbung zeigt eine Auswahl von 27 Profilen. Grau bedeutet keine Zuordnung in dieser Auswahl. Kolonien und Dominions bleiben separat, soweit die Karte sie unterscheidet. Die Entente verband Abkommen mit unterschiedlichen Verpflichtungen. Die britischen Absprachen bedeuteten keine automatische Kriegspflicht.</p>
<p>Ab dem 28. Juli zählen Kriegsbeteiligung und politische Seite. Die Farben unterscheiden weder militärische Stärke noch gleichzeitige Kampfhandlungen. Für Austritte dienen ausgewählte Abkommen und Waffenstillstände als Stichtage. Am 11. November 1918 endet die Darstellung der Koalitionen. Friedensverträge folgten später.</p>
<a href="https://encyclopedia.1914-1918-online.net/article/alliance-system-1914/" target="_blank" rel="noopener">Bündnisse 1914 ↗</a> · <a href="https://encyclopedia.1914-1918-online.net/article/latin-america/" target="_blank" rel="noopener">Lateinamerika ↗</a> · <a href="#staaten">Alle Staatenprofile →</a></details></div>
<div data-w="frontPanel" class="layers" hidden><div class="wbar"><button data-w="frontBack" aria-label="Früherer Kartenstand">←</button><select data-w="frontChoice" aria-label="Front und Kartenstand auswählen">${frontData.map((f,i)=>'<option value="'+i+'">'+date(f.date)+' · '+f.name+'</option>').join('')}</select><button data-w="frontNext" aria-label="Späterer Kartenstand">→</button><button data-w="frontFit">Zur Front</button><button data-w="previousLine" aria-pressed="false">Vergleichslinie</button></div><div data-w="frontNote"></div></div>`
const grid=Array.from({length:37},(_,i)=>'M'+i*1000+' 0v36000'+(i<17?'M0 '+cart(0,10*i-80)[1]+'h36000':'')).join('')
const style=`
#world .places{position:absolute;inset:0;pointer-events:none}
#world .places span{position:absolute;color:#fff4d8;background:#091921db;font:14px Georgia;padding:2px 6px;transform:translate(-50%,7px);white-space:nowrap;border-radius:2px}
#world .places span:before{content:'';position:absolute;top:-9px;left:calc(50% - 3px);width:6px;height:6px;background:#fff2cd;border-radius:50%;box-shadow:0 0 0 2px #12222d}
#world .layers{padding:6px 14px 12px;border-left:3px solid #bc9159;background:var(--card);margin-bottom:10px;overflow-wrap:anywhere}
#world .layers summary{cursor:pointer;font:15px Georgia}
#world .layers .sideA{color:#dc7151}#world .layers .sideB{color:#589ed5}
#world .layers [data-w=frontNote]{font-size:14px}
#world .layers select{min-width:0;max-width:100%}
#world .country{cursor:pointer;stroke:#e6d5aa;stroke-width:.84;vector-effect:non-scaling-stroke;fill-rule:evenodd}
#world .country:hover,#world .country.selected{filter:brightness(1.22);stroke:#ffe1a0;stroke-width:1.9}
#world .names{pointer-events:none;position:absolute;inset:0;overflow:hidden}
#world .names span{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;letter-spacing:.055em;font:small-caps 14px Georgia;color:#fff4d8;text-shadow:0 1px 3px #03181c,0 0 5px #03181c}
#world .wcaption{font-size:14px;max-width:calc(100% - 85px)}
#world .wbar select{min-width:0;text-overflow:ellipsis}
#world .wbar [data-w=country]{flex:1 1 190px}
#world .wbar input[type=date]{background:var(--card);color:var(--ink);border:1px solid var(--line);font:15px Arial;padding:8px;max-width:100%;width:auto}
#world .wbar label{font-size:14px}
#world .wmap [hidden]{display:none}
#world{padding:24px 0;font:15px/1.5 Arial,sans-serif;--gold:#ffda8b}
#world:fullscreen{background:var(--paper);overflow:auto;padding:20px}
#world .wbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}
#world button,#world select,#world .wbar a{border:1px solid var(--line);font:500 14px/1.25 Arial,sans-serif;color:var(--ink);background:var(--card);padding:10px 12px;border-radius:4px;cursor:pointer}
#world button:hover,#world button[aria-pressed=true]{color:var(--paper);background:var(--ink)}
#world .wmap{position:relative;overflow:hidden;background:radial-gradient(ellipse,#163746,#0a1a22);box-shadow:inset 0 0 70px #0005;height:clamp(420px,65vh,850px);color:#e8dfcc}
#world:fullscreen .wmap{height:74vh}
#world svg{width:100%;height:100%;display:block;cursor:grab;touch-action:none}
#world svg:active{cursor:grabbing}
#world .wmark{position:absolute;transform:translate(-50%,-50%);border:0;background:transparent;padding:0;width:24px;height:24px;color:#f7d789;display:grid;place-items:center;z-index:2}
#world .wmark:before{content:'';width:8px;height:8px;background:currentColor;border-radius:50%;outline:1px solid #071a21;box-shadow:0 0 0 4px #071a2170}
#world .wmark:hover,#world .wmark:focus-visible,#world .wmark.active{z-index:5}
#world .wmark.active:before{width:14px;height:14px;background:#ffca76;border:2px solid #09202c;box-shadow:0 0 0 2px #ffc967,0 0 0 12px #f7bd4c33}
#world .wmark span{display:none;position:absolute;bottom:115%;white-space:nowrap;background:#06151fee;color:#fff4db;font:16px Georgia,serif;padding:5px 10px;border-bottom:1px solid #cf9a43}
#world .wmark:is(.active,:hover,:focus-visible,.cityLabel) span{display:block}
#world .city{color:#c3e3ed}#world .city:before{border-radius:0;transform:rotate(45deg);width:6px;height:6px}
#world .city span{font-size:12px}
#world .wcaption{position:absolute;left:15px;top:15px;background:#06151fc9;padding:5px 12px;font:14px Georgia;pointer-events:none;color:var(--gold)}
#world .wctrl{position:absolute;right:12px;top:12px;display:grid;gap:6px;z-index:7}
#world .wctrl button{color:#fff3dc;background:#06151fe0;border-color:#96abac77;font-size:19px;width:42px}
#world .wgrid{display:grid;grid-template-columns:2fr minmax(270px,1fr);background:var(--card);border:1px solid var(--line)}
#world .winfo{padding:clamp(18px,2.4vw,36px);align-self:center;min-width:0}
#world .winfo h2{font:normal clamp(27px,2.7vw,46px)/1.07 Georgia;letter-spacing:-.03em;margin:14px 0}
#world .winfo p{font:18px/1.52 Georgia;opacity:1!important}
#world .winfo a{display:inline-block;margin:3px 8px 7px 0}
#world .wnum{font:700 12px/1.4 Arial;letter-spacing:.13em;color:var(--red);text-transform:uppercase}
#world .wbar input[type=range]{accent-color:var(--red);min-width:90px;flex:1;padding:0}
#world select{max-width:100%}
#world .wmeta{color:var(--muted);font-size:13px;margin:12px 0}
@media(max-width:850px){#world .wgrid{grid-template-columns:100%}#world .wmap{height:clamp(310px,46vh,480px)}#world{padding-top:8px}#world .wbar{gap:4px}#world button,#world .wbar a{padding:8px}#world .wctrl button{width:34px}}
`
let current=0,dispose=()=>{}
const date=d=>d.split('-').reverse().join('.')
window.worldView=id=>{
 current=Math.max(0,events.findIndex(e=>e[0]===id))
 return `<section id="world"><style>${style}</style><h1 class="wnum" style="margin:0">Weltatlas · 1914 – 1918</h1>
 <div class="wbar"><button data-cam="global">Welt</button><button data-cam="europe">Europa</button><select data-w="region" aria-label="Weitere Regionen"><option value="">Weitere Regionen</option><option value="0">Afrika</option><option value="1">Naher Osten</option><option value="2">Ostasien</option><option value="3">Südasien</option><option value="4">Amerika</option><option value="5">Ozeanien</option></select><button data-cam="focus">Zum Ort</button><button data-layer="capitals" aria-pressed="false">Hauptstädte</button><button data-layer="edges" aria-pressed="true">Grenzen</button><button data-layer="blocs" aria-pressed="false">Bündnisse</button><button data-layer="fronts" aria-pressed="false">Fronten</button><a href="#atlas/front-1">Westfront ↗</a><a href="#staaten">Staaten ↗</a></div>
 <div class="wbar" data-w="eventbar"><button data-w="back" aria-label="Vorige Station">←</button><button data-w="play">▶ Abspielen</button><button data-w="next" aria-label="Nächste Station">→</button><input data-w="time" type="range" aria-label="Zeitachse" min="0" max="${events.length-1}" value="${current}"><select data-w="list" aria-label="Station wählen">${events.map(([d,t],i)=>'<option value="'+i+'">'+date(d)+' · '+t+'</option>').join('')}</select></div>
 <div class="wbar"><label>Grenzstand <input type="date" min="1914-06-28" max="1918-12-31" data-w="date"></label><button data-w="sync" aria-pressed="true">Mit Zeitachse</button><button data-w="early">Juni 1914</button><button data-w="late">Dez. 1918</button><select data-w="country" aria-label="Staat oder Gebiet erkunden"></select></div>
 ${layerPanel()}<div class="wgrid"><div class="wmap"><svg tabindex="0" aria-label="Weltkarte · Pfeiltasten zum Verschieben, Plus und Minus zum Zoomen" xmlns="http://www.w3.org/2000/svg"><g data-w="camera"><path d="${grid}" fill="none" stroke="#77a8b8" stroke-opacity=".29" stroke-width=".65" vector-effect="non-scaling-stroke"/><path d="${DATA.geo.land}" fill="#485059" fill-rule="evenodd"/><g data-w="edges"></g><g data-w="lines" pointer-events="none"></g></g></svg><div class="names"></div><div class="places"></div>
 <div data-w="points"></div><div class="wcaption"></div><div class="wctrl"><button data-w="plus" aria-label="Vergrößern">+</button><button data-w="minus" aria-label="Verkleinern">−</button><button data-w="full" aria-label="Vollbild">⛶</button></div></div><div class="winfo" aria-live="polite"></div></div>
 <div class="wmeta">● Ereignis · ◆ Hauptstadt · Ohne Bündnisebene unterscheiden Farben Gebiete unabhängig von ihrer Souveränität. Grau zeigt Land ohne Zuordnung. Für einen Vergleich denselben Ausschnitt behalten und zwischen Juni 1914 und Dezember 1918 wechseln.<br>Grenzen nach <a href="https://icr.ethz.ch/data/cshapes/" target="_blank" rel="noopener">CShapes 2.0</a> · Schvitz u. a. · bearbeitet · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> · Ziehen zum Verschieben, Strg + Mausrad zum Zoomen.</div>
 <details><summary>Kartenkritik und Bildnachweis</summary>
 <p>Die Grenzstände folgen den Gültigkeitsdaten von CShapes 2.0 (Schvitz, Rüegger, Girardin, Cederman, Weidmann und Gleditsch, 2022). Eigene deutsche Gebietsbezeichnungen, Mercator-Projektion, gerundete Koordinaten und abgeschnittene Polarregionen. Die graue Grundkarte zeigt heutige Küsten. Kleine Abweichungen zwischen Küstenlinien sind möglich.</p>
 <p>Die Karte unterscheidet Verwaltungseinheiten, Kolonien und Staaten nicht nach Rechtsstatus. Grenzlinien sind keine Fronten. Auch bei einer Besetzung kann der Umriss unverändert bleiben. Die Ereignisleiste steuert standardmäßig den Grenzstand. Ein von Hand gewähltes Datum bleibt für Vergleiche fixiert, bis „Mit Zeitachse“ wieder aktiviert wird.</p>
 <p>Beispiele für Modellgrenzen: Teile Arabiens, Grönland und manche Kleinstaaten fehlen. Zwischen dem 3. und 10. November 1918 entsteht bei Prag eine Lücke. Kiew und Tiflis erscheinen auch 1918 im russischen Gebiet. Politische Umbrüche und konkurrierende Ansprüche sind hier nur teilweise erfasst. <a target="_blank" rel="noopener" href="https://icr.ethz.ch/data/cshapes/CShapes-2.0_Codebook.pdf">Methodik der ETH Zürich ↗</a></p>
 <p>Die Kamera verbindet chronologisch ausgewählte Bezugspunkte. Weder Entfernung noch Dauer einer Kamerafahrt geben einen historischen Weg wieder. Gleichzeitig stattfindende Ereignisse können fehlen. Die Hauptstädte sind Bezugsorte, auch bei Regierungsverlagerungen. Tokio und Washington sind weit von vielen Kriegsschauplätzen entfernt.</p>
 <p><a target="_blank" rel="noopener" href="https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_land.geojson">Natural Earth · Land 1:50 Mio.</a> · <a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/about/terms-of-use/">Public Domain</a> · Eigene Vereinfachung und Projektion. Zur historischen Einordnung <a href="${refs.g[1]}" target="_blank" rel="noopener">GHDI · Deutschland und Europa 1914–1918</a>. Zugang 15.12.2026.</p></details></section>`
}
window.worldMount=()=>{
 const owner=document.querySelector('#world'),q=s=>owner.querySelector(s),field=s=>q('[data-w="'+s+'"]'),box=q('.wmap'),svg=q('svg'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let [cx,cy]=cart(12,48),z=5,frame,timer,drag,capitals=false,blocs=false
 const W=()=>box.clientWidth,H=()=>box.clientHeight,unit=()=>W()*z/36000
 const pts=[...events.map((e,i)=>[e[1],...cart(e[2],e[3]),i]),...cities.map(([t,x,y,id])=>[t,...cart(x,y),id])]
 field('points').innerHTML=pts.map(([t,x,y,k])=>typeof k==='string'?'<a class="wmark city" aria-label="'+t+'" href="#lexikon/'+k+'"><span>'+t+'</span></a>':'<button class="wmark" aria-label="'+t+'"><span>'+t+'</span></button>').join('')
 const marks=[...owner.querySelectorAll('.wmark')]
 let stamp='',sync=true,selected=null,visible=true,active=[]
 function caption(){
 field('list').title='Ereigniszeit · unabhängig bei festem Grenzstand';q('.wcaption').textContent=visible?'Grenzen · '+date(stamp):'Küstenkarte'
 field('sync').setAttribute('aria-pressed',String(sync))
 }
 function draw(day){
 field('date').value=day
 if(frontOn&&(sync||day!==frontData[+field('frontChoice').value].date))toggleFront(false)
 if(day!==stamp){
 stamp=day
 active=rows.filter(r=>r.from<=day&&r.to>=day).sort((a,b)=>a.name.localeCompare(b.name,'de'))
 field('country').innerHTML='<option value="">'+active.length+' Staaten und Gebiete</option>'+active.map(r=>'<option value="'+r.id+'">'+r.name+'</option>').join('')
 field('edges').innerHTML=active.map(r=>'<path class="country" data-code="'+r.id+'" fill="'+palette[tint[r.id]??r.id%palette.length]+'" d="'+paths[r.path]+'"><title>'+r.name+' · '+date(day)+'</title></path>').join('')
 q('.names').replaceChildren(...active.slice().sort((a,b)=>b.area-a.area).map(r=>{
 const el=document.createElement('span');el.row=r;el.textContent=r.id===200?'Vereinigtes Königreich':r.name;return el
 }))
 }
  caption()
 colorMap(day)
 const north=marks[events.length+6]
 const capital=day<'1914-08-31'?'Sankt Petersburg':day<'1918-03-12'?'Petrograd':'Moskau'
 north.setAttribute('aria-label',capital);north.firstElementChild.textContent=capital
 const xy=capital==='Moskau'?cart(37.62,55.75):cart(30.32,59.94)
 pts[events.length+6]=[capital,...xy,'ru']
 field('country').value=selected||''
 for(const p of field('edges').children)p.classList.toggle('selected',+p.dataset.code===selected)
 }
 function enable(){if(!visible)q('[data-layer="edges"]').click()}
 function inspect(id,move){
 stop();enable()
 const r=active.find(x=>x.id===id)
 if(!r)return show(current,false)
 selected=id;draw(stamp)
 const [l,t,bottomX,bottomY]=r.box
 const related=profile[id],previous=rows.find(x=>x.id===id&&x.from<='1914-06-28'&&x.to>='1914-06-28')
 const detail=!previous?'Im Juni 1914 war dieses Gebiet im Modell noch nicht separat ausgewiesen.':previous.path===r.path?'Der Umriss entspricht dem Stand vom 28. Juni 1914. Auch bei einer Besetzung kann eine Grenze unverändert bleiben.':'Der Umriss weicht vom Stand am 28. Juni 1914 ab. Wechsle zwischen den Grenzständen und suche die veränderte Linie.'
 q('.winfo').innerHTML='<div class="wnum">Gebiet · '+date(stamp)+'</div><h2>'+r.name+'</h2><p>'+(blocs?groupNames(stamp)[camp(related,stamp)]+' · ':'')+detail+'</p><p class="wmeta">CShapes · GW '+id+' · Datenintervall im Atlas '+date(r.from<'1914-06-28'?'1914-06-28':r.from)+' – '+date(r.to>'1918-12-31'?'1918-12-31':r.to)+'</p>'+(related?'<a href="#lexikon/'+related+'">Zum historischen Profil →</a><br>':'')+'<a href="#kapitel/6">Globaler Krieg →</a><div class="wbar"><button data-w="resume">Zurück zum Ereignis</button></div>'
 field('resume').onclick=()=>show(current)
 if(move)camera((l+bottomX)/2,(t+bottomY)/2,.77*Math.min(36000/(bottomX-l),36000*H()/W()/(bottomY-t)))
 else paint()
 }
 function setDay(day,follow=false){
 stop();enable();sync=follow
 const old=selected
 draw(day)
 if(old&&active.some(x=>x.id===old))inspect(old,false)
 else {
 show(current,false)
 if(!follow){
 const base=rows.filter(r=>r.from<='1914-06-28'&&r.to>='1914-06-28')
 const added=active.filter(r=>!base.some(p=>p.id===r.id))
 const lost=base.filter(r=>!active.some(p=>p.id===r.id))
 q('.winfo').innerHTML='<div class="wnum">Kartenvergleich · '+date(stamp)+'</div><h2>'+active.length+' Gebiete</h2><p>'+(old?'Das gewählte Gebiet wird zu diesem Zeitpunkt nicht separat geführt. ':'')+(added.length?'Seit Juni 1914 neu ausgewiesen, zum Beispiel '+added.slice(0,4).map(r=>r.name).join(', ')+'. ':'Suche Österreich-Ungarn und wechsle dann zu Dezember 1918. Welche Grenzen bleiben erkennbar? ')+(lost.length?'Nicht mehr separat erfasst sind '+lost.map(r=>r.name).join(', ')+'.':'')+'</p><p class="wmeta">Die Modellgrenzen erfassen den politischen Umbruch nur teilweise. Eine neue Fläche belegt keine unbestrittene Herrschaft.</p><div class="wbar"><button data-w="resume">Zurück zum Ereignis</button></div>'
  if(added.length){
 const links=document.createElement('div')
 links.className='wbar'
 for(const r of added.filter(x=>[290,305,310,315,375].includes(x.id))){
 const btn=document.createElement('button')
 btn.textContent=r.name;btn.onclick=()=>inspect(r.id,true);links.append(btn)
 }
 q('.winfo').insertBefore(links,field('resume').parentElement)
 }
 field('resume').onclick=()=>setDay(events[current][0],true)
 }
 }
 }
 field('country').onchange=e=>inspect(+e.target.value,true)
 field('region').onchange=e=>{if(!e.target.value)return;stop();const [x,y,span]=regions[e.target.value];camera(...cart(x,y),360*Math.min(1,H()/W())/span);e.target.value=''}
 field('date').onchange=e=>{if(e.target.value&&e.target.validity.valid)setDay(e.target.value);else e.target.value=stamp}
 field('early').onclick=()=>setDay('1914-06-28')
 field('late').onclick=()=>setDay('1918-12-31')
 field('sync').onclick=()=>setDay(sync?stamp:events[current][0],!sync)
 function paint(){
 const s=unit(),w=W(),h=H()
 cx=Math.min(36000-w/s/2,Math.max(w/s/2,cx));cy=Math.max(3000,Math.min(31000,cy))
 field('camera').setAttribute('transform','translate('+w/2+' '+h/2+') scale('+s+') translate('+-cx+' '+-cy+')')
 const occupied=[];pts.forEach(([t,x,y,k],i)=>{
 const a=marks[i],city=typeof k==='string',X=(x-cx)*s+w/2,Y=(y-cy)*s+h/2
 a.hidden=!!((frontOn&&!city)||X<0||Y<0||X>w||Y>h||(city&&!capitals&&!(blocs&&camp(k,stamp))))
 if(a.hidden)return;occupied.push([X-7,Y-7,X+7,Y+7]);if(k===current&&sync&&!selected||city&&z>14)occupied.push([X-65,Y-50,X+65,Y-10])
 a.style.left=X+'px';a.style.top=Y+'px';a.classList.toggle('active',k===current&&sync&&!selected)
 if(city){a.classList.toggle('cityLabel',z>14);a.style.color=blocs&&camp(k,stamp)===1?'#ff8c63':'#bde7ff'}
 })
 const places=q('.places')
 for(const label of places.children){
 const [x,y]=label.xy,X=(x-cx)*s+w/2,Y=(y-cy)*s+h/2,L=label.textContent.length*3.7+7
 label.hidden=X<L||X>w-L||Y<8||Y>h-32||occupied.some(([l,t,r,b])=>X+L>l&&X-L<r&&Y+29>t&&Y-5<b)
 if(!label.hidden){label.style.left=X+'px';label.style.top=Y+'px';occupied.push([X-L,Y-6,X+L,Y+30])}
 }
 const names=q('.names')
 names.hidden=!visible
 if(visible)for(const el of names.children){
 const r=el.row,[a,b,c,d]=r.box,pos=anchors[r.id]&&z>3?cart(...anchors[r.id]):r.anchor,X=(pos[0]-cx)*s+w/2,Y=(pos[1]-cy)*s+h/2,L=el.textContent.length*3.85+4
 el.hidden=X<L||X>w-L||Y<46||Y>h-14||(c-a)*s<L*1.46||(d-b)*s<22||occupied.some(([l,t,r,b])=>X+L>l&&X-L<r&&Y+9>t&&Y-9<b)
 if(!el.hidden){el.style.left=X+'px';el.style.top=Y+'px';occupied.push([X-L,Y-12,X+L,Y+12])}
 }
 }
 function camera(x,y,zoom,immediate=false){
 cancelAnimationFrame(frame);let ox=cx,oy=cy,oz=z,start=performance.now()
 const target=Math.min(68,Math.max(1,zoom))
 function animate(t){
 let f=immediate||reduce.matches||document.documentElement.hasAttribute('data-still')?1:Math.min(1,Math.max(0,(t-start)/720))
 f=f*f*(3-2*f);cx=ox+(x-ox)*f;cy=oy+(y-oy)*f;z=oz+(target-oz)*f;paint()
 if(f<1)frame=requestAnimationFrame(animate)
 }
 animate(start)
 }
 function focus(){camera(...cart(events[current][2],events[current][3]),12)}
 function stop(){clearInterval(timer);timer=null;field('play').textContent='▶ Abspielen'}
 function show(i,move=true){
 current=i;const [d,title,x,y,heading,body,links,chapter,r]=events[i]
 field('time').value=field('list').value=i;field('time').setAttribute('aria-valuetext',date(d)+' · '+title)
 selected=null;if(sync||!stamp)draw(d);else draw(stamp);field('next').disabled=i===events.length-1;field('back').disabled=i===0
 const evidence=refs[r]?'<a href="'+refs[r][1]+'" target="_blank" rel="noopener">'+refs[r][0]+' ↗</a>':Number(r)?'<a href="#atlas/'+d+'">Schulbuch · Chronik S. '+r+' →</a>':'<a href="#stelle/'+r+'">Zur Fundstelle →</a>'
 q('.winfo').innerHTML='<div class="wnum">'+(i+1)+' / '+events.length+' · '+date(d)+' · '+title+'</div><h2>'+heading+'</h2><p>'+body+'</p><div>'+evidence+'</div><div>'+links.split(' ').map(id=>'<a href="#lexikon/'+id+'">'+DATA.lex.find(o=>o.id===id).title+'</a>').join(' ')+'</div><a href="#kapitel/'+chapter+'">Kapitel '+chapter+' erkunden →</a>'
 annotate(owner);if(move){history.replaceState(history.state,'','#welt/'+d);focus()}else paint()
 if(i===events.length-1)stop()
 }
 const choose=i=>{stop();if(frontOn){toggleFront(false);sync=true}show(i)}
 events.forEach((_,i)=>marks[i].onclick=()=>choose(i))
 field('next').onclick=()=>choose(current+1);field('back').onclick=()=>choose(current-1)
 field('time').oninput=field('list').onchange=e=>choose(+e.target.value)
 field('play').onclick=()=>{
 if(timer)return stop();if(frontOn)toggleFront(false);sync=true;show(current,false)
 if(current===events.length-1)show(0);else focus()
 timer=setInterval(()=>show(current+1),7500);field('play').textContent='Ⅱ Pause'
 }
 field('plus').onclick=()=>{stop();camera(cx,cy,z*1.6)}
 field('minus').onclick=()=>{stop();camera(cx,cy,z/1.6)}
 field('full').hidden=!document.fullscreenEnabled
 field('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():owner.requestFullscreen()
 owner.querySelectorAll('[data-cam]').forEach(btn=>btn.onclick=()=>{stop();const k=btn.dataset.cam;if(k==='focus')choose(current);else if(k==='global')camera(...cart(0,20),1);else camera(...cart(14,49),Math.min(6.6,360*H()/W()/54))})
 owner.querySelectorAll('[data-layer]').forEach(btn=>btn.onclick=()=>{
 const k=btn.dataset.layer,on=btn.getAttribute('aria-pressed')!=='true'
 btn.setAttribute('aria-pressed',String(on))
 if(k==='capitals')capitals=on
 if(k==='fronts'){toggleFront(on);if(!on)setDay(stamp)}
 if(k==='blocs'){if(on)enable();blocs=on;field('alliances').hidden=!on;draw(stamp);if(selected)inspect(selected,false)}
 if(k==='edges'){if(!on&&frontOn)toggleFront(false);if(!on&&blocs)q('[data-layer=blocs]').click();visible=on;field('edges').style.display=on?'':'none';if(!on){selected=null;show(current,false)}caption()}
 paint()
 })
 const touches=new Map()
 let pinch=null
 function pair(){
 const [a,b]=touches.values(),rect=svg.getBoundingClientRect()
 return [(a[0]+b[0])/2-rect.left-W()/2,(a[1]+b[1])/2-rect.top-H()/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]
 }
 svg.onpointerdown=e=>{
 touches.set(e.pointerId,[e.clientX,e.clientY]);stop();cancelAnimationFrame(frame);drag=[e.clientX,e.clientY,cx,cy,e.target.dataset.code];svg.setPointerCapture(e.pointerId)
 if(touches.size===2){
 const [x,y,d]=pair()
 pinch=[cx+x/unit(),cy+y/unit(),d,z];drag=null
 }
 }
 svg.onpointermove=e=>{
 if(touches.has(e.pointerId))touches.set(e.pointerId,[e.clientX,e.clientY])
 if(pinch&&touches.size===2){
 const [x,y,d]=pair()
 z=Math.max(1,Math.min(68,pinch[3]*d/pinch[2]))
 cx=pinch[0]-x/unit();cy=pinch[1]-y/unit();paint();return
 }
 if(!drag)return;cx=drag[2]+(drag[0]-e.clientX)/unit();cy=drag[3]+(drag[1]-e.clientY)/unit();paint()}
 svg.onpointerup=e=>{if(drag&&drag[4]&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5)inspect(+drag[4],false)}
 svg.onlostpointercapture=e=>{touches.delete(e.pointerId);pinch=null;drag=null}
 svg.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();stop();const rect=svg.getBoundingClientRect(),nx=e.clientX-rect.left-W()/2,ny=e.clientY-rect.top-H()/2,next=Math.max(1,Math.min(68,z*Math.exp(-e.deltaY*.002))),delta=(1-z/next)/unit();camera(cx+nx*delta,cy+ny*delta,next,true)}},{passive:false})
 svg.onkeydown=e=>{
 let dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],'+':[0,0,1.6],'-':[0,0,1/1.6]}[e.key]
 if(!dir)return;e.preventDefault();stop();camera(cx+dir[0]*80/unit(),cy+dir[1]*80/unit(),z*(dir[2]||1),true)
 }
 let frontOn=false,compareLines=false
 const earlier=f=>frontData.filter(a=>a.name===f.name&&a.date<f.date).sort((a,b)=>b.date.localeCompare(a.date))[0]
 function trace(f,old){
 const path=f.lines.map(line=>'M'+line.map(p=>cart(...p).join(' ')).join('L')).join('')
 const stroke=(color,w)=>'<path d="'+path+'" stroke="'+color+'" stroke-width="'+w+'" vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round" stroke-linejoin="round" '+(old?'stroke-dasharray="6 6"':'')+'/>'
 return stroke('#111d22',5)+stroke(old?'#f7f3e8':'#ffce61',2.8)
 }
 function renderFront(fit=false){
 const f=frontData[+field('frontChoice').value]
 const old=earlier(f)
 q('.places').replaceChildren(...landmarks[f.name].map(([name,x,y])=>{const el=document.createElement('span');el.xy=cart(x,y);el.textContent=name;return el}))
 field('frontBack').disabled=+field('frontChoice').value===0
 field('frontNext').disabled=+field('frontChoice').value===frontData.length-1
 field('previousLine').disabled=!old
 field('previousLine').setAttribute('aria-pressed',String(!!old&&compareLines))
 field('lines').innerHTML=(old&&compareLines?trace(old,true):'')+trace(f,false)
 field('frontNote').innerHTML='<b>Gold · '+f.name+' · '+date(f.date)+'</b> '+f.note+' '+external(f.url,'Kartenvorlage')+(old&&compareLines?' · Weiß gestrichelt · '+date(old.date)+' '+external(old.url,'Vorlage'):'')
 if(fit){
 const points=[...f.lines,...(old&&compareLines?old.lines:[])].flat().map(p=>cart(...p)),xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
 camera((l+r)/2,(t+b)/2,.72*Math.min(36000/(r-l||1),36000*H()/W()/(b-t||1)))
 }
 }
 function toggleFront(on){
 frontOn=on
 field('frontPanel').hidden=!on;field('eventbar').style.display=on?'none':''
 q('[data-layer="fronts"]').setAttribute('aria-pressed',String(on))
 if(!on){field('lines').innerHTML='';q('.places').replaceChildren();return}
 chooseFront()
 }
 function chooseFront(){
 const f=frontData[+field('frontChoice').value]
 selected=null;setDay(f.date)
 renderFront(true)
 q('.winfo').innerHTML='<div class="wnum">Kartenlektüre · '+date(f.date)+'</div><h2>'+f.name+'</h2><p>Die goldene Linie fasst einen historischen Kartenstand zusammen. Wo kreuzt sie eine Staatsgrenze? Welche Orte liegen trotz unveränderter Grenzen auf der anderen Seite der Front?</p><p class="wmeta">Die Skizze ist stark vereinfacht. Zwischen den belegten Ständen wird kein täglicher Verlauf berechnet.</p><a href="#atlas/front-1">Westfront im Schulbuch →</a>'
 }
 field('frontChoice').onchange=chooseFront
 for(const [key,delta] of [['frontBack',-1],['frontNext',1]])field(key).onclick=()=>{field('frontChoice').selectedIndex+=delta;chooseFront()}
 field('frontFit').onclick=()=>renderFront(true)
 field('previousLine').onclick=()=>{compareLines=!compareLines;renderFront(true)}
 field('moment').onchange=e=>{
 if(!e.target.value)return
 const d=e.target.value
 selected=null;setDay(d)
 const items=milestones.find(m=>m[0]===d)[1]
 q('.winfo').innerHTML='<div class="wnum">Bündnisse · '+date(d)+'</div><h2>'+items.map(a=>a[1]).join(' · ')+'</h2>'+Object.entries(DATA.participation).filter(([,term])=>term.includes(d)).map(([id,t])=>'<p>'+link('lexikon/'+id,partyTitle(id))+' · '+(d===t[0]?t[1]:d===t[3]?'Erneuter Kriegseintritt':ends[id])+'</p>').join('')+(prewar(d)?'<p>Vergleiche Italien mit dem Mai 1915. Welche Bindung hat den Kriegseintritt bestimmt?</p>':d==='1918-11-11'?'<p>Die Einfärbung endet mit dem Waffenstillstand im Westen.</p>':'')
 }
 function colorMap(day){
 const names=groupNames(day)
 field('moment').value=milestones.some(x=>x[0]===day)?day:''
 field('key').innerHTML='<b class="sideA">■</b> '+names[1]+' &nbsp; <b class="sideB">■</b> '+names[2]
 const sides=Object.keys(DATA.participation)
 field('members').innerHTML=[1,2].map(n=>'<p><b>'+names[n]+'</b> · '+(sides.filter(id=>camp(id,day)===n).map(id=>link('lexikon/'+id,partyTitle(id))).join(', ')||'Kein Eintrag')+'</p>').join('')
 for(const p of field('edges').children){
 const code=+p.dataset.code
 const side=camp(profile[code],day)
 p.setAttribute('fill',blocs?['#47575b','#a84e38','#326e95'][side]:palette[tint[code]??code%palette.length])
 }
 }
 const obs=new ResizeObserver(paint);obs.observe(box)
 const pause=()=>{if(document.hidden||owner.closest('[data-still]')||document.querySelector('dialog[open]'))stop()}
 const toggles=new MutationObserver(pause);toggles.observe(document.documentElement,{attributeFilter:['data-still']});const modal=document.querySelector('dialog');if(modal)toggles.observe(modal,{attributeFilter:['open']})
 document.addEventListener('visibilitychange',pause)
 show(current,false)
 const target=location.hash.split('/')[1]
 if(target==='fronten')toggleFront(true)
 else if(target==='buendnisse')q('[data-layer=blocs]').click()
 else if(target?.startsWith('staat-')){
 const id=target.slice(6),code=Object.keys(profile).find(k=>profile[k]===id)
 if(code){q('[data-layer=blocs]').click();setDay(DATA.participation[id][0]);inspect(+code,true)}
 }else if(target)focus()
 dispose=()=>{stop();cancelAnimationFrame(frame);obs.disconnect();toggles.disconnect();document.removeEventListener('visibilitychange',pause)}
}
window.worldCleanup=()=>{dispose();dispose=()=>{}}
})()
