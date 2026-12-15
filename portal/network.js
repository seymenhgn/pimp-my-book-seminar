// Julikrise. Index, Position und Verbindungen sind redaktionelle Angaben.
;(()=>{
const nodes=[
 [110,95,'28. Juni','Sarajevo','franz-ferdinand','Gavrilo Princip tötet den österreichisch-ungarischen Thronfolger Franz Ferdinand und dessen Frau Sophie. Über die Reaktion entscheiden nun Menschen in mehreren Hauptstädten.','Belegt die Herkunft eines Täters die Verantwortung seiner Regierung?','Die Netzwerke der Attentäter müssen gesondert untersucht werden. Princips Tat allein beweist keinen Regierungsauftrag.',['princip','franz-ferdinand','serbien'],'s70',3],
 [360,95,'5. Juli','Rückendeckung','wilhelm-ii','Der österreichisch-ungarische Botschafter meldet aus Berlin, der Kaiser habe Unterstützung zugesagt. Eine Rücksprache mit dem Reichskanzler stehe noch aus.','Wer spricht in dieser Quelle für Wilhelm II.?','Szögyény-Marich berichtet nach Wien. Wir lesen seine Wiedergabe des Gesprächs. Seine Nachricht ist kein Wortprotokoll.',['wilhelm-ii','szoegyeny','blankoscheck'],'b5',5],
 [610,95,'7. Juli','Beratung in Wien','joseph','Die Minister beraten über den Umgang mit Serbien. Ungarns Ministerpräsident István Tisza widerspricht einem sofortigen Angriff. Die Runde einigt sich auf harte Forderungen.','Sprach Wien mit einer Stimme?','Im gemeinsamen Ministerrat stießen unterschiedliche Vorstellungen aufeinander. Das Kaiserporträt steht für die Monarchie, nicht für den Vorsitz der Sitzung.',['oeu','franz-joseph'],'l33',6],
 [860,95,'23. Juli','Ultimatum','serbien','Österreich-Ungarn übergibt Serbien einen Forderungskatalog und lässt 48 Stunden für die Antwort.','Was verrät die Frist über den Verhandlungsspielraum?','Der kurze Zeitraum erschwerte eine internationale Abstimmung. Die Ministerratsdebatte hilft, die Funktion der Forderungen zu beurteilen.',['oeu','serbien'],'s181',8],
 [860,295,'25. Juli','Serbiens Antwort','serbien','Belgrad akzeptiert viele Punkte. Bei einer österreichisch-ungarischen Beteiligung an gerichtlichen Ermittlungen in Serbien zieht die Regierung eine Grenze.','Wäre „Serbien lehnt ab“ eine präzise Schlagzeile?','Sie verdeckt die Zugeständnisse. Auch eine weitgehende Zustimmung garantierte angesichts der Wiener Ziele keinen Frieden.',['serbien','oeu'],'s181',10],
 [610,295,'Ende Juli','Vermittlung','gb','Der britische Außenminister Edward Grey schlägt Gespräche vor. Berlin unterstützt die Initiative nur halbherzig. Wien greift sie nicht auf.','Bedeutete die Vermittlung bereits eine britische Zusage zum Kriegseintritt?','Im Londoner Kabinett war eine Beteiligung am Krieg auf dem Kontinent noch umstritten. Vermitteln und Krieg erklären waren getrennte Entscheidungen.',['gb','lichnowsky'],'l33',10],
 [860,495,'28. Juli','Krieg gegen Serbien','oeu','Österreich-Ungarn erklärt Serbien den Krieg. Ein europäischer Krieg ist damit noch nicht erklärt.','Welche Staaten befinden sich durch diese Erklärung im Krieg?','Die Erklärung betrifft Österreich-Ungarn und Serbien. Die folgenden Entscheidungen anderer Regierungen müssen einzeln erklärt werden.',['oeu','serbien'],'s181',12],
 [610,495,'Ende Juli','Mobilmachungen','nikolaus','Die russische Regierung trifft schon vor der Kriegserklärung Vorbereitungen. Ende Juli weitet sie die Mobilmachung aus. Berlin fordert einen Stopp.','Ist eine Mobilmachung dasselbe wie eine Kriegserklärung?','Mobilmachung bedeutet militärische Vorbereitung. Sie verschärfte den Zeitdruck. Die Kriegserklärungen folgten durch eigene politische Beschlüsse.',['ru','nikolaus','reich'],'s181',12],
 [360,495,'1. und 3. August','Berlin erklärt Krieg','reich','Deutschland erklärt am 1. August Russland und am 3. August Frankreich den Krieg. Die Schulbuchchronik verzeichnet beide Schritte getrennt.','Was verschwindet in einer chronologischen Liste?','Die Daten lassen erkennen, was zuerst geschah. Sie sagen wenig darüber aus, welche Alternativen Regierungen erwogen.',['reich','ru','fr'],'s181',12],
 [110,495,'4. August','Belgien und London','be','Deutsche Truppen überschreiten die Grenze des neutralen Belgien. Großbritannien erklärt Deutschland den Krieg.','War Belgien der einzige Gesichtspunkt für das britische Kabinett?','Belgiens Neutralität war entscheidend. Auch die Sicherheit Frankreichs und das europäische Kräfteverhältnis beschäftigten London.',['be','gb'],'s181',12],
 [360,295,'Rückblick','Wer wollte Krieg?','lichnowsky','Der frühere Botschafter Lichnowsky schreibt später von einer entscheidenden Besprechung. Das US-Schulbuch verbindet die Konferenz mit einem vermuteten Beschluss.','Belegt die Rückendeckung vom 5. Juli einen Beschluss zum Weltkrieg?','Die Zusage stärkte Wien. Ob die deutsche Führung einen großen Krieg wollte oder eine begrenzte Konfrontation riskierte, bleibt umstritten. Vergleiche die Herkunft der Aussagen.',['blankoscheck','julikrise'],'l33',12]
]
const types=[
 ['Abfolge','#e2c89b','2 6'],['Beschluss','#ffa879',''],['Beziehung','#80d7cb','10 4'],['Einfluss','#e9d26a','14 6 2 6'],['Deutung','#c9afff','6 6'],['Streitfrage','#ffa3b3','3 5 12 5']
]
const edges=[
 [0,1,0,'Nach dem Attentat sucht Wien Rückhalt in Berlin. Der zeitliche Abstand verweist auf politische Beratungen.'],
 [1,2,2,'Die deutsche Zusage gibt dem Bündnispartner Wien Rückhalt für die nächsten Beratungen.'],
 [2,3,1,'Die Minister einigen sich auf harte Forderungen. Die Übergabe folgt erst über zwei Wochen später.'],
 [3,4,0,'Die gesetzte Frist bestimmt den Zeitpunkt der serbischen Antwort.'],
 [4,5,3,'Grey sieht im serbischen Entgegenkommen eine Chance für Gespräche.'],
 [4,6,1,'Trotz der Zugeständnisse erklärt Wien den Krieg. Dies ist eine politische Entscheidung.'],
 [5,6,0,'Die Vorschläge für Gespräche verhindern die Kriegserklärung nicht. Daraus folgt keine britische Verantwortung für den Beschluss.'],
 [6,7,3,'Die Kriegserklärung verschärft die Lage. In Russland hatten die Vorbereitungen bereits zuvor begonnen.'],
 [7,8,1,'Berlin reagiert mit einem Ultimatum an Russland und beschließt später die Kriegserklärung.'],
 [8,9,0,'Die deutsche Kriegserklärung an Frankreich geht der britischen an Deutschland voraus.'],
 [5,9,2,'London berücksichtigt die Lage Frankreichs und die Neutralität Belgiens. Britische Vermittlung und Kriegseintritt gehören in diesen Zusammenhang.','M610 295 C540 154 87 160 110 495'],
 [1,10,5,'Was wollte Berlin mit der Zusage erreichen? Historiker gewichten die Absichten der Reichsleitung unterschiedlich.'],
 [10,8,4,'Vom Kriegsausgang zurückzublicken kann dazu verleiten, den August schon im Juli als unausweichlich zu sehen.'],
 [0,10,4,'Das Schulbuch deutet das Attentat als Vorwand. Diese Aussage über Motive geht über den Bericht des Ereignisses hinaus.']
]
const journal='https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/1059461/pdf/1914-1918-Online-july_crisis_1914-2018-09-20-V1.1.pdf'
const css=`
#nn{--n-ac:#e5bc7b;--n-dim:#cac5b7;padding:24px 0;font:15px/1.5 Arial,sans-serif}
#nn .nw{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(265px,1fr);gap:20px}
#nn h1{font:normal clamp(31px,4.2vw,64px)/1.07 Georgia;margin:10px 0 20px}
#nn .nt{font:bold 11px/1.5 Arial;letter-spacing:2px;text-transform:uppercase;color:var(--red)}
#nn .nv{position:relative;isolation:isolate;overflow:hidden;height:clamp(420px,58vh,720px);background-color:#0f1b23;background-image:radial-gradient(ellipse at 42% 42%,#35526665,#09111890),radial-gradient(#91aeb74a 1px,transparent 1px);background-size:auto,19px 19px;border:1px solid #9fa89959;cursor:grab;touch-action:none}
#nn .nv:active{cursor:grabbing}
#nn .ncanvas{position:absolute;inset:0 auto auto 0;width:970px;height:590px;transform-origin:0 0;transition:transform .65s cubic-bezier(.15,.83,.23,1)}
#nn .ncanvas svg.nline{position:absolute;inset:-28px 0 auto;width:100%;height:100%;overflow:visible}
#nn .npoint{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0;width:178px;height:150px;border:0;background:none;color:#f5eede;line-height:1.12}
#nn .nglyph{width:77px;height:77px;box-shadow:0 0 0 4px #0f1b23,0 0 0 5px #ad9162,0 4px 26px #000b;border-radius:50%;background:#22333d;display:grid;place-items:center;overflow:hidden;transition:box-shadow .3s;margin-bottom:8px}
#nn .nglyph img{width:100%;height:100%;object-position:center 22%;object-fit:cover;filter:sepia(.4)}
#nn .nglyph svg{width:50px;max-height:47px}
#nn .npoint:is([aria-pressed=true],:hover,:focus-visible) .nglyph{box-shadow:0 0 0 4px #0f1b23,0 0 0 7px #ffe4a8,0 0 0 15px #f4bf7522,0 0 40px #ffbd6eb0}
#nn .npoint span:not(.nglyph),#nn .npoint b{background:#0d1921ed;font:20px/1.12 Georgia;padding:1px 5px}
#nn .npoint span:not(.nglyph){font:bold 14px Arial;letter-spacing:.5px;color:var(--n-ac)}
#nn .nbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0 12px}
#nn button:not(.npoint),#nn select{font:14px/1.3 Arial;padding:9px 11px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:3px;letter-spacing:normal;text-transform:none}
#nn button:disabled{opacity:.4;cursor:default}
#nn button:not(.npoint):hover{border-color:var(--red)}
#nn .nlegend{display:flex;flex-wrap:wrap;gap:6px;padding:9px;background:#0f1b23}
#nn .nlegend button{background:transparent;color:#fff4df;display:flex;gap:5px;align-items:center;font-size:12px;padding:5px;border-color:#51616d}
#nn .nlegend button[aria-pressed=false]{opacity:.5;text-decoration:line-through}
#nn .nlegend svg,#nn .nroute svg{width:30px;height:10px}
#nn .nroute svg{background:#11222f;margin-right:5px}
#nn .nside{background:var(--card);border:1px solid var(--line);padding:clamp(15px,2vw,25px)}
#nn .nside h2{font:normal clamp(24px,2.4vw,36px)/1.08 Georgia;margin:8px 0 15px}
#nn .nside p{font:17px/1.46 Georgia;margin:10px 0;opacity:1!important}
#nn .nside a{display:inline-block;margin:4px 8px 3px 0;text-decoration:underline}
#nn .nside details{margin:12px 0;padding:10px 0;border-block:1px solid var(--line)}
#nn .nside summary{cursor:pointer;line-height:1.4}
#nn .nroute{display:block;width:100%;text-align:left;margin-top:6px}
#nn .npaper{background:#e8dac0;color:#302415;padding:14px;box-shadow:inset 4px 0 #af915f;font:16px/1.4 Georgia}
#nn .npaper a{color:#3f321b}
#nn .narrow{display:none}
@media(max-width:900px){#nn .nw{grid-template-columns:minmax(0,1fr)}#nn .nv{height:clamp(260px,43vh,490px)}#nn .narrow{display:inline-block}}
@media(prefers-reduced-motion:reduce){#nn *{transition:none!important}}
@media print{#nn .nv{height:360px;print-color-adjust:exact}#nn .ncanvas{transform:scale(.6)!important}#nn .nbar{display:none}}
`
let clear=()=>{},current=0
function glyph(id){
 const face=DATA.faces?.find?.(e=>e.id===id)?.image
 const image=DATA.images[id]||DATA.images[face]||face
 if(image&&image.startsWith('data:'))return '<img alt="" draggable="false" src="'+image+'">'
 if(window.flagList){
  const tmp=document.createElement('template');tmp.innerHTML=window.flagList()
  const match=tmp.content.querySelector('a[href="#lexikon/'+id+'"] svg')
  if(match)return match.outerHTML
 }
 return id==='lichnowsky'?'<svg viewBox="0 0 42 46" fill="none" stroke="#e5bc7b" stroke-width="1.5"><path d="M5 2H27L37 12V44H5ZM27 2V12H37M11 18H31M11 24H30M11 30H27M11 36H21"/></svg>':id==='nikolaus'?'N II':'✦'
}
const dash=i=>`<svg aria-hidden="true" viewBox="0 0 30 10"><path d="M1 5H30" stroke-width="2.5" stroke="${types[i][1]}" stroke-dasharray="${types[i][2]}"/></svg>`
window.networkView=id=>{
 current=Number(id)-1
 if(!nodes[current])current=0
 return `<section id="nn"><style>${css}</style><div class="nt">28. Juni – 4. August 1914 · Beziehungsnetz</div>
 <h1>Wann wurde aus der Krise ein Krieg?</h1>
 <div class="nw"><div><div class="nbar"><button data-n="prev" aria-label="Vorige Station">←</button><select aria-label="Station wählen">${nodes.map((n,i)=>'<option value="'+i+'">'+(i+1)+' · '+n[3]+'</option>').join('')}</select><button data-n="next" aria-label="Nächste Station">→</button><button data-n="out" aria-label="Verkleinern">−</button><button data-n="in" aria-label="Vergrößern">+</button><button data-n="fit">Übersicht</button></div>
 <div class="nv" tabindex="0" role="group" aria-label="Netz bewegen mit Pfeiltasten oder Ziehen. Plus und Minus zum Zoomen."><div class="ncanvas"><svg class="nline" viewBox="0 0 970 590" aria-hidden="true">${edges.map(([a,b,k,,d])=>`<path fill="none" stroke="${types[k][1]}" stroke-dasharray="${types[k][2]}" d="${d||'M'+nodes[a][0]+' '+nodes[a][1]+'L'+nodes[b][0]+' '+nodes[b][1]}"/>`).join('')}</svg>
 ${nodes.map(([x,y,date,title,icon],i)=>`<button class="npoint" data-node="${i}" style="left:${x}px;top:${y}px"><span class="nglyph" aria-hidden="true">${glyph(icon)}</span><span>${date}</span><b>${title}</b></button>`).join('')}</div></div>
 <div class="nlegend">${types.map(([label],i)=>`<button aria-pressed="true" data-toggle="${i}">${dash(i)}${label}</button>`).join('')}</div>
 <small>Wähle ein Bild oder folge den Pfeilen. Ziehe das Netz zum Verschieben. Die Legende schaltet Linien ein und aus. Abfolge allein belegt keine Ursache.</small></div>
 <section class="nside"></section></div></section>`
}
window.networkCleanup=()=>clear()
window.networkMount=()=>{
 clear()
 const area=document.getElementById('nn'),find=s=>area.querySelector(s),all=s=>[...area.querySelectorAll(s)]
 const canvas=find('.ncanvas'),view=find('.nv'),side=find('.nside'),select=find('select')
 let z=1,x=0,y=0,drag,block=false,focusMode=false
 const active=types.map(()=>true)
 function paint(fast=false){
   x=Math.min(view.clientWidth-48,Math.max(48-970*z,x));y=Math.min(view.clientHeight-48,Math.max(48-590*z,y))
   canvas.style.transitionDuration=fast||document.documentElement.hasAttribute('data-still')?'0s':''
   canvas.style.transform=`translate(${x}px,${y}px) scale(${z})`
 }
 function position(focus=true,fast=false){
   focusMode=focus
   z=Math.min(view.clientWidth/970,view.clientHeight/590)
   if(focus)z=Math.max(.94,z*1.35)
   x=view.clientWidth/2-(focus?nodes[current][0]:485)*z;y=view.clientHeight/2-(focus?nodes[current][1]:295)*z;paint(fast)
 }
 function zoom(by,mx=view.clientWidth/2,my=view.clientHeight/2){
  const next=Math.max(.25,Math.min(2.5,z*by));x=mx-(mx-x)*next/z;y=my-(my-y)*next/z;z=next;paint()
 }
 function lines(){
  all('.nline path').forEach((el,i)=>{
   let [a,b,t]=edges[i],touch=a===current||b===current
   el.style.opacity=!active[t]?'0':touch?'1':'.51';el.style.strokeWidth=touch?'4':'2'
  })
 }
 function show(i,edge=-1,initial=false){
   if(!nodes[i])return
   current=i;select.value=String(i)
   const [,,date,title,,text,ask,answer,topics,pass,page]=nodes[i]
   all('.npoint').forEach((p,j)=>p.setAttribute('aria-pressed',j===i))
   find('[data-n="prev"]').disabled=i===0;find('[data-n="next"]').disabled=i===nodes.length-1
   lines();position(!initial || view.clientWidth < 720,initial)
   const doc=DATA.passages.find(p=>p.id===pass)
   side.innerHTML=`<div class="nt" aria-live="polite">${i+1} / 11 · ${date}</div><h2>${title}</h2>
   ${edge<0?'':`<div class="npaper">${dash(edges[edge][2])} ${types[edges[edge][2]][0]} · ${edges[edge][3]}</div>`}
   <p>${text}</p>
   ${topics.map(id=>DATA.lex.find(e=>e.id===id)).filter(Boolean).map(e=>'<a href="#lexikon/'+e.id+'">'+e.title+'</a>').join('')}
   <details><summary>${ask}</summary><p>${answer}</p></details>
   <details><summary>Quelle und Forschung prüfen</summary>
   <div class="npaper">Vergleich · ${doc.locator}<p>${doc.summary}</p><a href="#stelle/${pass}">Zusammenfassung lesen ↗</a></div>
   <a href="${journal}#page=${page}" target="_blank" rel="noopener">A. Mombauer · July Crisis 1914, S. ${page} ff. ↗</a>
   <a href="#weg/juli">Vier Stellen zur Julikrise →</a>
   ${i>=8?'<a href="https://www.gutenberg.org/cache/epub/17211/pg17211-images.html#Page_181" target="_blank" rel="noopener">Schulbuchchronik S. 181 ↗</a><a href="https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf" target="_blank" rel="noopener">Imperial War Museums · 4 August 1914 ↗</a>':''}</details>
   <div class="nt">Verbindungen verfolgen</div>${edges.map(([a,b,t],j)=>{if(i!==a&&i!==b)return '';const dst=i===a?b:a;return `<button class="nroute" data-node="${dst}" data-edge="${j}">${dash(t)}${types[t][0]} · ${nodes[dst][3]} ↗</button>`}).join('')}`
   if(!initial&&location.hash.startsWith('#netz'))history.replaceState(history.state,'','#netz/'+(i+1))
 }
 const resize=new ResizeObserver(()=>position(focusMode,true))
 resize.observe(view)
 area.onclick=e=>{
  const btn=e.target.closest('button');if(!btn||block)return
  const d=btn.dataset
  if(d.node!=null){show(+d.node,+(d.edge??-1));if(d.edge!=null){find('.npoint[aria-pressed=true]').focus({preventScroll:true});view.scrollIntoView({block:'center'})}}
  if(d.toggle!=null){const t=+d.toggle;active[t]=!active[t];btn.setAttribute('aria-pressed',active[t]);lines()}
  if(d.n==='next')show(current+1)
  if(d.n==='prev')show(current-1)
  if(d.n==='fit')position(false)
  if(d.n==='in'||d.n==='out')zoom(d.n==='in'?1.25:.8)
 }
 select.onchange=()=>show(+select.value)
 view.onkeydown=e=>{
  const offsets={ArrowDown:[0,-55],ArrowUp:[0,55],ArrowRight:[-55,0],ArrowLeft:[55,0]}
  if(e.key==='+'||e.key==='-'){e.preventDefault();zoom(e.key==='+'?1.25:.8)}
  const delta=offsets[e.key];if(delta){e.preventDefault();x+=delta[0];y+=delta[1];paint()}
 }
 view.onwheel=e=>{if(!e.shiftKey)return;e.preventDefault();const r=view.getBoundingClientRect();zoom(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)}
 view.onpointerdown=e=>{block=false;drag=[e.clientX,e.clientY,x,y]}
 view.onpointermove=e=>{if(!drag)return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.abs(dx)+Math.abs(dy)>7){view.setPointerCapture(e.pointerId);block=true;x=drag[2]+dx;y=drag[3]+dy;paint(true)}
 }
 const release=()=>{drag=null;setTimeout(()=>block=false,0)}
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release)
 clear=()=>{resize.disconnect();window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release)}
 show(current,-1,current===0)
}
})();
