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
const point=(x,y)=>cart(x,y).map(Math.round).join(' ')
const borders=[
 ['reich','9,55.4 9.8,55.44 10.1,54.8 10,54.12 11,54.41 12,54.15 13.42,54.5 14.2,53.92 16.3,54.3 18.4,54.8 18.7,54.37 20,54.95 21.05,55.85 21.1,55.95 22.9,55.1 22.75,54.36 22.8,53.9 21,53.15 20.2,53.25 19.7,53.16 19,53.17 18.2,52.85 17.98,52 18.6,51.8 18.2,51.3 19.2,50.4 19.1,49.99 18.3,49.94 17.7,50.27 16.9,50.36 16.62,50.09 16.26,50.55 15.58,50.76 14.9,50.95 14.35,51 13,50.53 12.2,50.25 12.7,49.4 13.8,48.8 13.4,48.56 12.8,48.16 13,47.73 12.7,47.5 11.6,47.55 10.3,47.3 9.65,47.55 8.67,47.7 7.57,47.6 7.06,47.48 6.9,47.85 7.09,48.22 6.88,48.56 6.16,48.99 5.94,49.44 6.4,49.5 6.1,50 6,50.75 6.19,51.3 6,51.85 7,52.25 7.21,53.31 7.2,53.65 8.5,53.87 8.8,54.1 8.65,54.8 9,55.4'],
 ['oeu','9.65,47.55 9.6,47.1 10.5,46.8 10.6,46.25 11.1,45.77 11.8,46 12.35,46.6 13.3,46.59 13.56,45.76 13.9,44.8 14.6,45.27 15.2,44 16.2,43.5 17.95,42.85 18.86,42.43 18.5,43.1 19.3,43.7 19.18,44.7 20.5,44.81 22.55,44.66 22.85,45.3 24.7,45.58 25.6,45.44 26.4,46 25.7,47 26.5,47.75 26.46,48.47 25.14,48.55 26.26,49.7 24.1,50.42 23.8,50.65 22.5,50.55 21,50.38 19.9,50.13 19.2,50.4']
]
const edgePath=coords=>'M'+coords.split(' ').map(s=>point(...s.split(',').map(Number))).join('L')
const grid=Array.from({length:37},(_,i)=>'M'+i*1000+' 0v36000'+(i<17?'M0 '+cart(0,10*i-80)[1]+'h36000':'')).join('')
const style=`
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
#world .wcaption{position:absolute;left:15px;top:15px;background:#06151fc9;padding:5px 12px;font:18px Georgia;pointer-events:none;color:var(--gold)}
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
 <div class="wbar"><button data-cam="global">Welt</button><button data-cam="europe">Europa</button><button data-cam="focus">Zum Ort</button><button data-layer="capitals" aria-pressed="false">Hauptstädte</button><button data-layer="edges" aria-pressed="true">Grenzskizze 1914</button><button data-layer="blocs" aria-pressed="false">Kriegsparteien 1915</button><a href="#netz">Beziehungsnetz ↗</a><a href="#atlas/front-1">Westfront ↗</a></div>
 <div class="wbar"><button data-w="back" aria-label="Vorige Station">←</button><button data-w="play">▶ Abspielen</button><button data-w="next" aria-label="Nächste Station">→</button><input data-w="time" type="range" aria-label="Zeitachse" min="0" max="${events.length-1}" value="${current}"><select data-w="list" aria-label="Station wählen">${events.map(([d,t],i)=>'<option value="'+i+'">'+date(d)+' · '+t+'</option>').join('')}</select></div>
 <div class="wgrid"><div class="wmap"><svg tabindex="0" aria-label="Weltkarte · Pfeiltasten zum Verschieben, Plus und Minus zum Zoomen" xmlns="http://www.w3.org/2000/svg"><g data-w="camera"><path d="${grid}" fill="none" stroke="#77a8b8" stroke-opacity=".29" stroke-width=".65" vector-effect="non-scaling-stroke"/><path d="${DATA.geo.land}" fill="#53645f" fill-rule="evenodd" stroke="#bbbaa2" stroke-width=".75" vector-effect="non-scaling-stroke"/><g data-w="edges">${borders.map(([k,l])=>'<path d="'+edgePath(l)+'" fill="none" stroke="#f8d8a4" stroke-dasharray="4 3" stroke-width="1.25" vector-effect="non-scaling-stroke"/>').join('')}</g></g></svg>
 <div data-w="points"></div><div class="wcaption"></div><div class="wctrl"><button data-w="plus" aria-label="Vergrößern">+</button><button data-w="minus" aria-label="Verkleinern">−</button><button data-w="full" aria-label="Vollbild">⛶</button></div></div><div class="winfo" aria-live="polite"></div></div>
 <div class="wmeta">● Ereignis &nbsp; ◆ Hauptstadt &nbsp; ┄ Nur zwei Grenzskizzen · Deutsches Reich und Österreich-Ungarn im Sommer 1914 · heutige Küstenlinien · Ziehen zum Verschieben, Strg + Mausrad zum Zoomen.</div>
 <div data-w="alliances" hidden>Stichtag Ende 1915 · Auswahl nach Kriegspartei, unabhängig vom Zeitregler. <b style="color:var(--red)">●</b> Mittelmächte (Berlin, Wien, Sofia, Konstantinopel) · ◆ Gegenseite (London, Paris, Rom, Petrograd, Belgrad, Brüssel und Tokio). Italien trat trotz seiner früheren Bindung an den Dreibund 1915 an der Seite der Entente in den Krieg ein. <a target="_blank" rel="noopener" href="${refs.g[1]}">GHDI ↗</a></div>
 <details><summary>Kartenkritik und Bildnachweis</summary>
 <p>Die heutige Küstenlinie dient der Orientierung. Mercator-Projektion, polare Gebiete abgeschnitten. Die Striche skizzieren ausgewählte Landgrenzen des Deutschen Reichs und Österreich-Ungarns im Sommer 1914. Küsten, Grenzdetails und Inseln sind vereinfacht. Die Linien bleiben beim Abspielen unverändert. Kontrollwechsel und Fronten sind hier nicht eingetragen.</p>
 <p>Die Kamera verbindet chronologisch ausgewählte Bezugspunkte. Weder Entfernung noch Dauer einer Kamerafahrt geben einen historischen Weg wieder. Gleichzeitig stattfindende Ereignisse können fehlen. Die Hauptstädte sind Bezugsorte, auch bei Regierungsverlagerungen. Tokio und Washington sind weit von vielen Kriegsschauplätzen entfernt.</p>
 <p><a target="_blank" rel="noopener" href="https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_land.geojson">Natural Earth · Land 1:50 Mio.</a> · <a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/about/terms-of-use/">Public Domain</a> · Eigene Vereinfachung und Projektion. Grenzlinien als eigene grobe Skizze, zur Einordnung <a href="${refs.g[1]}" target="_blank" rel="noopener">GHDI · Deutschland und Europa 1914–1918</a>. Zugang 15.12.2026.</p></details></section>`
}
window.worldMount=()=>{
 const owner=document.querySelector('#world'),q=s=>owner.querySelector(s),field=s=>q('[data-w="'+s+'"]'),box=q('.wmap'),svg=q('svg'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let [cx,cy]=cart(12,48),z=5,frame,timer,drag,capitals=false,blocs=false
 const W=()=>box.clientWidth,H=()=>box.clientHeight,unit=()=>W()*z/36000
 const pts=[...events.map((e,i)=>[e[1],...cart(e[2],e[3]),i]),...cities.map(([t,x,y,id])=>[t,...cart(x,y),id])]
 field('points').innerHTML=pts.map(([t,x,y,k])=>typeof k==='string'?'<a class="wmark city" aria-label="'+t+'" href="#lexikon/'+k+'"><span>'+t+'</span></a>':'<button class="wmark" aria-label="'+t+'"><span>'+t+'</span></button>').join('')
 const marks=[...owner.querySelectorAll('.wmark')],bloc1=['reich','oeu','osman','bg'],bloc2=['gb','fr','it','ru','serbien','be','jp']
 function paint(){
 const s=unit(),w=W(),h=H()
 cx=Math.min(36000-w/s/2,Math.max(w/s/2,cx));cy=Math.max(3000,Math.min(31000,cy))
 field('camera').setAttribute('transform','translate('+w/2+' '+h/2+') scale('+s+') translate('+-cx+' '+-cy+')')
 pts.forEach(([t,x,y,k],i)=>{
 const a=marks[i],city=typeof k==='string',X=(x-cx)*s+w/2,Y=(y-cy)*s+h/2
 a.hidden=!!(X<0||Y<0||X>w||Y>h||(city&&!capitals&&!(blocs&&(bloc1.includes(k)||bloc2.includes(k)))))
 if(a.hidden)return
 a.style.left=X+'px';a.style.top=Y+'px';a.classList.toggle('active',k===current)
 if(city){a.classList.toggle('cityLabel',z>14);a.style.color=blocs&&bloc1.includes(k)?'#ff8c63':'#bde7ff'}
 })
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
 q('.wcaption').textContent=date(d);field('next').disabled=i===events.length-1;field('back').disabled=i===0
 const evidence=refs[r]?'<a href="'+refs[r][1]+'" target="_blank" rel="noopener">'+refs[r][0]+' ↗</a>':Number(r)?'<a href="#atlas/'+d+'">Schulbuch · Chronik S. '+r+' →</a>':'<a href="#stelle/'+r+'">Zur Fundstelle →</a>'
 q('.winfo').innerHTML='<div class="wnum">'+(i+1)+' / '+events.length+' · '+title+'</div><h2>'+heading+'</h2><p>'+body+'</p><div>'+evidence+'</div><div>'+links.split(' ').map(id=>'<a href="#lexikon/'+id+'">'+DATA.lex.find(o=>o.id===id).title+'</a>').join(' ')+'</div><a href="#kapitel/'+chapter+'">Kapitel '+chapter+' erkunden →</a>'
 if(move){history.replaceState(history.state,'','#welt/'+d);focus()}else paint()
 if(i===events.length-1)stop()
 }
 const choose=i=>{stop();show(i)}
 events.forEach((_,i)=>marks[i].onclick=()=>choose(i))
 field('next').onclick=()=>choose(current+1);field('back').onclick=()=>choose(current-1)
 field('time').oninput=field('list').onchange=e=>choose(+e.target.value)
 field('play').onclick=()=>{
 if(timer)return stop()
 if(current===events.length-1)show(0);else focus()
 timer=setInterval(()=>show(current+1),7500);field('play').textContent='Ⅱ Pause'
 }
 field('plus').onclick=()=>{stop();camera(cx,cy,z*1.6)}
 field('minus').onclick=()=>{stop();camera(cx,cy,z/1.6)}
 field('full').hidden=!document.fullscreenEnabled
 field('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():owner.requestFullscreen()
 owner.querySelectorAll('[data-cam]').forEach(btn=>btn.onclick=()=>{stop();const k=btn.dataset.cam;if(k==='focus')focus();else if(k==='global')camera(...cart(0,20),1);else camera(...cart(14,49),Math.min(6.6,360*H()/W()/54))})
 owner.querySelectorAll('[data-layer]').forEach(btn=>btn.onclick=()=>{
 const k=btn.dataset.layer,on=btn.getAttribute('aria-pressed')!=='true'
 btn.setAttribute('aria-pressed',String(on))
 if(k==='capitals')capitals=on
 if(k==='blocs'){blocs=on;field('alliances').hidden=!on}
 if(k==='edges')field('edges').style.display=on?'':'none'
 paint()
 })
 svg.onpointerdown=e=>{stop();cancelAnimationFrame(frame);drag=[e.clientX,e.clientY,cx,cy];svg.setPointerCapture(e.pointerId)}
 svg.onpointermove=e=>{if(!drag)return;cx=drag[2]+(drag[0]-e.clientX)/unit();cy=drag[3]+(drag[1]-e.clientY)/unit();paint()}
 svg.onlostpointercapture=()=>drag=null
 svg.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();stop();camera(cx,cy,z*Math.exp(-e.deltaY*.002),true)}},{passive:false})
 svg.onkeydown=e=>{
 let dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],'+':[0,0,1.6],'-':[0,0,1/1.6]}[e.key]
 if(!dir)return;e.preventDefault();stop();camera(cx+dir[0]*80/unit(),cy+dir[1]*80/unit(),z*(dir[2]||1),true)
 }
 const obs=new ResizeObserver(paint);obs.observe(box)
 const pause=()=>{if(document.hidden||owner.closest('[data-still]')||document.querySelector('dialog[open]'))stop()}
 const toggles=new MutationObserver(pause);toggles.observe(document.documentElement,{attributeFilter:['data-still']});const modal=document.querySelector('dialog');if(modal)toggles.observe(modal,{attributeFilter:['open']})
 document.addEventListener('visibilitychange',pause)
 show(current,false);if(location.hash.startsWith('#welt/'))focus()
 dispose=()=>{stop();cancelAnimationFrame(frame);obs.disconnect();toggles.disconnect();document.removeEventListener('visibilitychange',pause)}
}
window.worldCleanup=()=>{dispose();dispose=()=>{}}
})()
