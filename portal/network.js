;(()=>{
const {nodes,edges,types}=DATA.july
const lex=id=>DATA.lex.find(o=>o.id===id)
const journal='https://encyclopedia.1914-1918-online.net/article/july-crisis-1914-1-1/'
const dispatch='https://history.state.gov/historicaldocuments/frus1914Supp/d35'
const notes='https://www.firstworldwar.com/source/austrianultimatum.htm'
const debate='https://api.parliament.uk/historic-hansard/commons/1914/aug/03/germany-and-belgium'
const paper=(id,title)=>{
 const p=DATA.passages.find(p=>p.id===id)
 return [title,p.locator,p.summary,'#stelle/'+id]
}
const documents=[
 paper('s70','US-Schulbuch · 1918'),
 paper('b5','Bericht aus Berlin · 5. Juli'),
 ['Forschung · Ministerrat','Annika Mombauer · July Crisis 1914','Tisza widersprach dem sofortigen militärischen Vorgehen. Die Beratung zeigt, dass mehrere Handlungsoptionen im Raum standen.',journal],
 ['Diplomatische Note · 23. Juli','Wien an Belgrad · Punkt 6','Wien verlangt die Einleitung eines gerichtlichen Verfahrens und die Mitwirkung eigener Organe an den Ermittlungen.',notes],
 ['Antwortnote · 25. Juli','Belgrad an Wien · Punkt 6','Serbien unterscheidet zwischen eigenen Ermittlungen und der Mitwirkung fremder Beamter. Für Letztere verweist es auf verfassungsrechtliche Grenzen.',notes],
 ['Forschung · Vermittlung','Annika Mombauer · July Crisis 1914','Grey erkennt in der Antwort aus Belgrad Verhandlungsspielraum. Seine Initiativen finden in Berlin und Wien zu wenig Unterstützung.',journal],
 ['Telegramm · 28. Juli','Penfield an Washington · FRUS 35','Der US-Botschafter übermittelt die Wiener Mitteilung zum Kriegszustand. Die Begründung gibt die Sicht der Regierung in Wien wieder.',dispatch],
 ['Forschung · Russland','1914–1918 Online · Russian Empire','Nikolaus II. zögert vor der Entscheidung zur allgemeinen Mobilmachung am 30. Juli. Der Schritt lässt sich von der deutschen Kriegserklärung zwei Tage später unterscheiden.','https://encyclopedia.1914-1918-online.net/article/russian-empire/?format=pdf#page=4'],
 ['US-Schulbuch · 1918','Chronik · S. 181','Die Chronik führt die deutschen Kriegserklärungen an Russland und Frankreich unter verschiedenen Daten auf. Ihre knappe Form erklärt die jeweiligen Gründe kaum.','https://www.gutenberg.org/cache/epub/17211/pg17211-images.html#Page_181'],
 ['Parlamentsdebatte · 3. August','Edward Grey im britischen Unterhaus','Grey berichtet vor dem Einmarsch von der deutschen Forderung nach freiem Durchzug durch Belgien. Was konnte er an diesem Tag bereits wissen?',debate],
 paper('l33','Lichnowskys Rückblick'),
 ['Forschung · Sarajevo','1914–1918 Online · Sarajevo Incident','Princips politisches Umfeld und die Unterstützung der Attentäter sind getrennt von der Frage nach einem Regierungsauftrag zu untersuchen.',lex('princip').url],
 ['Biografische Forschung','1914–1918 Online · Franz Ferdinand','Die Rolle des Thronfolgers hilft zu verstehen, weshalb sein Tod die Doppelmonarchie politisch traf.',lex('franz-ferdinand').url],
 ['Telegramm · 28. Juli','Wien über den US-Botschafter · FRUS 35','Wien begründet seine Forderungen mit der Bedrohung der Monarchie. Die Darstellung rechtfertigt das eigene Handeln gegenüber Dritten.',dispatch],
 ['Antwortnote · 25. Juli','Die Regierung Serbiens · Punkt 6','Die Antwort sagt Ermittlungen zu. Sie schränkt die Beteiligung österreichisch-ungarischer Vertreter ein.',notes],
 paper('b5','Gesprächsbericht · 5. Juli'),
 ['Parlamentsdebatte · 3. August','Britisches Unterhaus · Hansard','Grey legt die Lage Belgiens dar. Die Debatte erlaubt Einblick in die britische Diskussion am Tag vor dem Kriegseintritt.',debate]
]
const citations={
 11:[lex('blankoscheck').url,'Forschung zur deutschen Zusage'],13:['#stelle/s70','Schulbuch · S. 70'],
 14:[lex('princip').url,'Forschung zu Sarajevo'],15:[lex('franz-ferdinand').url,'Biografische Forschung'],
 16:[lex('princip').url,'Forschung zu Sarajevo'],17:[lex('franz-ferdinand').url,'Biografische Forschung'],
 23:['#stelle/b5','Bericht vom 5. Juli'],24:[lex('blankoscheck').url,'Forschung zur deutschen Zusage'],
 25:[lex('blankoscheck').url,'Forschung zur deutschen Zusage'],26:['https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf','Imperial War Museums · 4. August'],27:[journal,'Forschung zur Julikrise']
}
const order=[0,11,12,13,14,1,15,2,3,4,5,6,7,8,9,16,10]
const icon=id=>{
 const face=DATA.faces.find(f=>f.id===id)?.image
 if(face)return '<img draggable="false" alt="" src="'+(DATA.images[face]||face)+'">'
 if(id==='place'||id==='document')return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2">'+(id==='place'?'<path d="M24 43Q9 28 9 18a15 15 0 1 1 30 0Q39 28 24 43Z"/><circle cx="24" cy="18" r="5"/>':'<path d="M10 4h19l9 9v31H10ZM29 4v10h9M16 21h16M16 28h16M16 35h10"/>')+'</svg>'
 return window.stateFlags(id)
}
const sample=t=>'<svg width="26" height="10" aria-hidden="true"><path d="M0 5H26" stroke-width="2.6" stroke="'+types[t][1]+'" stroke-dasharray="'+types[t][2]+'"/></svg>'
const css=`
#nn{padding:26px 0 50px;--gold:#e4bd7b;--blue:#101f26}
#nn h1{font:normal clamp(31px,4.2vw,62px)/1.07 Georgia;letter-spacing:-.03em;margin:8px 0 22px;text-wrap:balance}
#nn .ey{color:var(--red);font:700 11px/1.5 Arial;letter-spacing:.14em;text-transform:uppercase}
#nn .netGrid{display:grid;grid-template-columns:minmax(0,2fr) minmax(295px,1fr);align-items:start;gap:18px}
#nn .netTools,#nn .filters{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
#nn button,#nn select{font:14px/1.35 Arial;letter-spacing:normal;text-transform:none;padding:9px 12px;color:var(--ink);border:1px solid var(--line);border-radius:3px;background:var(--card);cursor:pointer}
#nn button:disabled{opacity:.42}
#nn button:focus-visible,#nn select:focus-visible{outline:3px solid #e2a457;outline-offset:3px}
#nn .netTools{margin-bottom:12px}
#nn select{min-width:0;max-width:100%;flex:1}
#nn .board{background:var(--blue);color:#fff3dc;border:1px solid #91acaf4a;position:relative}
#nn .nv{height:clamp(465px,57vh,680px);overflow:clip;touch-action:none;position:relative;cursor:grab;background:radial-gradient(ellipse at center,#36565877,transparent 71%),radial-gradient(#9fbaba32 1px,transparent 1px);background-size:auto,21px 21px}
#nn .nv:active{cursor:grabbing}
#nn .sceneNet{position:absolute;inset:0 auto auto 0;transform-origin:0 0;transition:transform .48s ease}
#nn .threads{position:absolute;inset:0;overflow:visible}
#nn .edgeHit{stroke:transparent;stroke-width:22;cursor:pointer;pointer-events:stroke}
#nn .thread{pointer-events:none}
#nn .edgeHit:hover+.thread{stroke:white;stroke-width:4}
#nn .dot{position:absolute;transform:translate(-50%,-50%);border:none;background:none;display:grid;justify-items:center;gap:6px;padding:0;width:170px;height:80px;color:#ffefd6;transition:top .45s ease,left .45s ease}
#nn .disc{box-sizing:border-box;width:80px;height:80px;border:3px solid #102127;outline:1px solid #ba9a66;border-radius:50%;background:#21383e;display:flex;align-items:center;justify-content:center;overflow:hidden;color:var(--gold);box-shadow:0 5px 16px #04141891}
#nn .disc img{width:100%;height:100%;object-fit:cover;object-position:50% 24%}
#nn .disc svg{width:44px;display:block}
#nn .disc span+span{margin-left:2px}
#nn .disc span:nth-last-child(2) svg,#nn .disc span+span svg{width:30px}
#nn .dot:is(:hover,[aria-pressed=true],:focus-visible) .disc{outline:2px solid #ffdc92;box-shadow:0 0 0 9px #edbd6f25,0 0 36px #f4cf7445}
#nn .dot[aria-pressed=true] .disc{background:#694e31}
#nn .captionNet{background:#101f26f5;padding:3px 6px;font:18px/1.12 Georgia;border-radius:3px}
#nn .captionNet small{display:block;color:#ffcf87;font:700 12px/1.4 Arial;letter-spacing:.06em}
#nn .filters{padding:10px;border-top:1px solid #cde2e52b}
#nn .filters button{display:flex;align-items:center;gap:6px;border-color:#536466;background:none;color:#f4ead8;font-size:13px;padding:6px 8px}
#nn .filters button[aria-pressed=false]{opacity:.56;text-decoration:line-through}
#nn .netTools [aria-pressed=true]{color:var(--paper);background:var(--ink)}
#nn .hint{display:block;margin-top:8px;font:14px/1.45 Arial;color:var(--muted)}
#nn .nside{border:1px solid var(--line);padding:clamp(16px,1.8vw,28px);background:var(--card);overflow-wrap:anywhere;min-width:0}
#nn h2{font:normal clamp(26px,2.4vw,38px)/1.1 Georgia;margin:7px 0 14px}
#nn .nside p{font:17px/1.43 Georgia;margin:10px 0;opacity:1!important}
#nn .nside a{display:inline-block;margin:4px 8px 4px 0;font:14px/1.45 Arial;text-decoration:underline}
#nn .nside details{margin:12px 0}
#nn summary{cursor:pointer;font:600 15px/1.45 Arial}
#nn .doc{background:linear-gradient(120deg,#f6ecd5,#dfca9e);color:#2e271e;border-left:4px solid #b4874b;padding:15px;box-shadow:0 3px 10px #0001}
#nn .doc :is(summary,a){color:#372a1c}
#nn .doc small{color:#514027;display:block;margin-top:4px;font:12px/1.45 Arial}
#nn .relations{display:grid;gap:5px;margin:12px 0}
#nn .relations button{text-align:left;display:flex;align-items:center;gap:8px}
#nn .relations svg{background:#0d2229;flex:none}
#nn .relations button:hover,#nn .relations button[aria-pressed=true]{border-color:var(--red)}
#nn .why{border-left:3px solid var(--red);padding-left:12px;margin:12px 0}
#nn .why button{background:var(--ink);color:var(--paper)}
#nn [hidden]{display:none!important}
#nn .board:fullscreen{display:flex;flex-direction:column}
#nn .board:fullscreen .nv{flex:1}
#nn .fullExit{display:none}
#nn .board:fullscreen .fullExit{display:block;position:absolute;top:8px;right:8px}
#nn .board:fullscreen .fullRead:not(:empty){padding:12px;background:#102127;font:17px Georgia}
@media(max-width:930px){#nn .netGrid{grid-template-columns:minmax(0,1fr)}#nn .nv{height:clamp(404px,55vh,560px)}}
@media(max-width:580px){#nn .netTools select{flex-basis:60%}#nn .netTools button{padding:8px 10px}#nn .filters{gap:4px;padding:7px}#nn .filters button{font-size:12px;padding:6px}#nn .filters svg{width:18px}}
@media(prefers-reduced-motion:reduce){#nn *{transition:none!important}}
html[data-still] #nn *{transition:none!important}
`
let dispose=()=>{}
window.networkCleanup=()=>dispose()
window.networkView=id=>{
const current=nodes[Number(id)-1]?Number(id)-1:0
return `<section id="nn" class="stillText" data-start="${current}"><style>${css}</style><div class="ey">Julikrise · 28. Juni bis 4. August 1914</div><h1>Wie wurde aus dem Attentat ein Krieg?</h1>
<div class="netGrid"><div><div class="netTools"><button data-act="prev" aria-label="Vorige Station">←</button><select aria-label="Station wählen">${order.map((i,j)=>'<option value="'+i+'">'+(j+1)+' · '+nodes[i][1]+'</option>').join('')}</select><button data-act="next" aria-label="Nächste Station">→</button>
<button data-act="overview" aria-pressed="false">Übersicht</button><button data-act="minus" aria-label="Verkleinern">−</button><button data-act="plus" aria-label="Vergrößern">+</button><button data-act="reset">Einpassen</button><button data-act="full" aria-label="Vollbild">⛶</button></div>
<div class="board"><div tabindex="0" role="group" aria-label="Mindmap · Pfeiltasten zum Verschieben, Plus und Minus zum Zoomen" class="nv"><div class="sceneNet"><svg class="threads" aria-hidden="true"></svg>${nodes.map(([d,title,id],i)=>`<button class="dot" data-node="${i}"><span class="disc" aria-hidden="true">${icon(id)}</span><span class="captionNet"><small>${d}</small>${title}</span></button>`).join('')}</div></div>
<div class="filters">${types.map(([t],i)=>`<button aria-pressed="true" data-filter="${i}">${sample(i)}${t}</button>`).join('')}</div>
<button class="fullExit" data-act="full">Vollbild verlassen</button><div class="fullRead"></div></div>
<small class="hint">Wähle ein Bild für die nächste Station oder eine Linie für die Begründung. Die Legende filtert die Verbindungen. Die Reihenfolge allein belegt keine Ursache.</small></div>
<section class="nside" aria-label="Station und Quellen"></section></div></section>`
}
window.networkMount=()=>{
 dispose()
 const root=document.querySelector('#nn'),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
 const board=q('.board'),view=q('.nv'),scene=q('.sceneNet'),svg=q('.threads'),side=q('.nside'),select=q('select'),dots=all('.dot')
 const act=s=>q('[data-act="'+s+'"]')
 let current=+root.dataset.start,overview=false,chosen=-1,scale=1,x=0,y=0,w,h,pan,block=false
 const filters=types.map(()=>true)
 const adjacent=()=>edges.map(([a,b,t],j)=>({j,t,dest:a===current?b:b===current?a:-1})).filter(e=>e.dest>=0&&filters[e.t])
 function paint(fast=false){
 const clamp=(n,min,max)=>Math.max(min,Math.min(n,max))
 x=clamp(x,65-w*scale,view.clientWidth-65);y=clamp(y,65-h*scale,view.clientHeight-65)
 scene.style.transitionDuration=fast?'0s':''
 scene.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
 }
 function zoom(mult,px=view.clientWidth/2,py=view.clientHeight/2,fast=false){
 const next=Math.max(.22,Math.min(3,scale*mult))
 x=px-(px-x)*next/scale;y=py-(py-y)*next/scale;scale=next;paint(fast)
 }
 function layout(reset=true){
 const near=adjacent(),n=near.length,small=view.clientWidth<520
 const pos=new Map()
 if(overview){
 w=1040;h=840
 const grid=[[12,0,11,14,null],[13,1,15,3,4],[2,10,8,7,6],[null,9,16,5,null]]
 grid.forEach((row,j)=>row.forEach((v,i)=>{if(v!==null)pos.set(v,[105+i*207,78+j*205])}))
 }else{
 w=small?400:Math.max(740,Math.min(1050,view.clientWidth));h=small?565:520
 const cx=w/2,cy=h/2-22,dx=w/2-(small?96:125),dy=small?185:165
 pos.set(current,[small&&n===5?cx-dx:cx,cy])
 const offsets= n===1?[[0,-1]]:n===2?(small?[[0,-1],[0,1]]:[[-1,0],[1,0]]):n===3?[[-1,-1],[1,-1],[0,1]]:n===5?(small?[[-1,-1],[1,-1],[1,0],[-1,1],[1,1]]:[[-1,-1],[0,-1],[1,-1],[-1,1],[1,1]]):[[-1,-1],[1,-1],[-1,1],[1,1]]
 const sorted=current===0?[...near].sort((a,b)=>[11,12,1,10].indexOf(a.dest)-[11,12,1,10].indexOf(b.dest)):near
 sorted.forEach(({dest},i)=>pos.set(dest,[cx+dx*offsets[i][0],cy+dy*offsets[i][1]]))
 }
 svg.setAttribute('width',w);svg.setAttribute('height',h)
 scene.style.width=w+'px';scene.style.height=h+'px'
 dots.forEach((el,i)=>{
 el.hidden=!pos.has(i)
 if(el.hidden)return
 const [a,b]=pos.get(i)
 el.style.left=a+'px';el.style.top=b+'px'
 el.setAttribute('aria-pressed',String(i===current))
 el.style.opacity=overview&&i!==current&&!near.some(e=>e.dest===i)?'.78':'1'
 })
 const rest=overview?edges.map(([a,b,t],j)=>({j,t,dest:b,start:a})).filter(e=>e.start!==current&&e.dest!==current&&filters[e.t]):[]
 
 svg.innerHTML=[...rest,...near].map(({j,t,dest,start=current},idx)=>{
 const [a,b]=pos.get(start),[c,d]=pos.get(dest)
 const bend=overview?(Math.max(Math.abs(c-a),Math.abs(d-b))>300?(j%2?174:-174):0):0
 const path='M'+a+' '+b+'Q'+((a+c)/2+(b===d?0:bend))+' '+((b+d)/2-(b===d?bend:0))+' '+c+' '+d
 const tag=overview||small||Math.abs(c-a)<210||n===5?'':'<g data-edge="'+j+'" style="cursor:pointer" transform="translate('+((a+c)/2)+' '+((b+d)/2)+')"><rect x="-'+(types[t][0].length*3.6+10)+'" y="-12" width="'+(types[t][0].length*7.2+20)+'" height="24" rx="12" fill="#101f26" stroke="'+types[t][1]+'" stroke-opacity=".6"/><text y="4" fill="'+types[t][1]+'" font-family="Arial" font-size="13" text-anchor="middle">'+types[t][0]+'</text></g>'
 return `<path class="edgeHit" d="${path}" fill="none" data-edge="${j}"><title>${types[t][0]} · ${nodes[dest][1]}</title></path><path class="thread" d="${path}" fill="none" stroke="${types[t][1]}" stroke-width="${chosen===j?5:2.6}" stroke-dasharray="${types[t][2]}" opacity="${start!==current?.32:chosen<0||chosen===j?1:.36}"/>${tag}`
 }).join('')
 if(reset&&!document.documentElement.hasAttribute('data-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 svg.getAnimations().forEach(a=>a.cancel())
 svg.animate([{opacity:0},{opacity:0,offset:.46},{opacity:1}],{duration:480})
 }
 if(reset){scale=Math.min(view.clientWidth/w,view.clientHeight/h);x=(view.clientWidth-w*scale)/2;y=(view.clientHeight-h*scale)/2;paint()}
 act('overview').setAttribute('aria-pressed',String(overview))
 act('overview').textContent=overview?'Fokus':'Übersicht'
 }
 function showEdge(j){
 chosen=chosen===j?-1:j
 const hit=adjacent().find(e=>e.j===chosen)
 let html=''
 if(hit){
 const {t,dest}=hit
 const source=edges[j][1],ref=citations[j]||[documents[source][3],documents[source][0]]
 html=`<div class="ey">${types[t][0]} · ${nodes[dest][1]}</div><p>${edges[j][3]}</p><button data-follow="${dest}">Weiter zu „${nodes[dest][1]}“ →</button><br>${sourceLink(ref[0],'Zum Vergleich · '+ref[1])}`
 }
 q('.why').innerHTML=html;q('.why').hidden=!hit
 q('.fullRead').innerHTML=hit?edges[chosen][3]+' <button data-follow="'+hit.dest+'">Weiter →</button>':''
 all('.relations button').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.edge===chosen)))
 layout(false)
 }
 function sourceLink(url,title){
 return url.startsWith('#')?'<a href="'+url+'">'+title+' →</a>':external(url,title)
 }
 function panel(){
 const [day,title,,text,ask,answer,topics]=nodes[current],idx=order.indexOf(current)
 const [doc,loc,summary,url]=documents[current]
 select.value=String(current)
 act('prev').disabled=idx===0;act('next').disabled=idx===order.length-1
 const related=adjacent()
 side.innerHTML=`<div class="ey" aria-live="polite">${idx+1} / ${nodes.length} · ${day}</div><h2>${title}</h2><p>${text}</p>
 <div class="why" aria-live="polite" hidden></div>
 <div class="relations"><div class="ey">Verbindungen · ${related.length}</div>${related.map(({j,t,dest})=>`<button data-edge="${j}" aria-pressed="false">${sample(t)}<span>${types[t][0]} · ${nodes[dest][1]}</span></button>`).join('')||'<button data-act="clear">Alle Linien wieder einblenden</button>'}</div>
 <details class="doc" open><summary>${doc}</summary><small>${loc} · Eigene Zusammenfassung</small><p>${summary}</p>${sourceLink(url,url.startsWith('#')?'Im Leseraum öffnen':'Zum Nachweis')}${[1,10,15].includes(current)?'<a href="#vergleich/b5/l33">Bericht und Rückblick vergleichen →</a>':''}</details>
 ${[3,4,14].includes(current)?'<details class="doc"><summary>Punkt 6 im Vergleich</summary><small>Redaktionelle Gegenüberstellung · Juli 1914</small><p><b>Wien · 23. Juli</b><br>'+documents[3][2]+'</p><p><b>Belgrad · 25. Juli</b><br>'+documents[4][2]+'</p><p>Welcher Teil der Forderung bleibt strittig?</p>'+external(notes,'Beide Noten in englischer Fassung')+'</details>':''}
 <details><summary>${ask}</summary><p>${answer}</p></details>
 <div class="ey">Vertiefen</div>${topics.map(id=>link('lexikon/'+id,lex(id).title)).join('')}${external(journal,'A. Mombauer · July Crisis 1914')}${current===16?external('https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf','Imperial War Museums · 4. August'):''}
 <a href="#weg/juli">Vier Stellen zur Julikrise →</a>`
 annotate(side);q('.fullRead').innerHTML=''
 }
 function visit(id,save=true){
 if(!nodes[id])return
 if(save&&id!==current){remember();history.pushState({},'','#netz/'+(id+1))}
 current=id;chosen=-1;overview=false;panel();layout()
 }
 function redraw(){chosen=-1;panel();layout()}
 function reveal(id){
 const el=dots[id]
 x=view.clientWidth/2-parseFloat(el.style.left)*scale;y=view.clientHeight/2-parseFloat(el.style.top)*scale;paint()
 }
 root.onclick=e=>{
 const b=e.target.closest('button,[data-edge]');if(!b||block)return
 const {act:a,node,edge,filter,follow}=b.dataset
 if(node!==undefined||follow!==undefined){
 visit(+(node??follow))
 if(follow!==undefined){dots[current].focus({preventScroll:true});view.scrollIntoView({block:'center'})}
 }
 if(edge!==undefined){
 const [a,b]=edges[+edge]
 if(a!==current&&b!==current)visit(a)
 showEdge(+edge)
 if(!document.fullscreenElement&&!q('.why').hidden)q('.why').scrollIntoView({block:'nearest'})
 }
 if(filter!==undefined){
 filters[filter]=!filters[filter];b.setAttribute('aria-pressed',String(filters[filter]));redraw()
 }
 if(a==='clear'){filters.fill(true);all('[data-filter]').forEach(t=>t.setAttribute('aria-pressed','true'));redraw()}
 if(a==='prev'||a==='next')visit(order[order.indexOf(current)+(a==='prev'?-1:1)])
 if(a==='overview'){overview=!overview;layout()}
 if(a==='reset')layout()
 if(a==='plus'||a==='minus')zoom(a==='plus'?1.26:1/1.26)
 if(a==='full')document.fullscreenElement?document.exitFullscreen():board.requestFullscreen()
 }
 if(!document.fullscreenEnabled)act('full').hidden=true
 select.onchange=()=>visit(+select.value)
 view.onfocusin=e=>{
 const el=e.target.closest('.dot');if(!el||!el.matches(':focus-visible'))return
 const r=el.getBoundingClientRect(),box=view.getBoundingClientRect()
 if(r.top<box.top||r.bottom+40>box.bottom||r.left<box.left||r.right>box.right)reveal(+el.dataset.node)
 }
 view.onkeydown=e=>{
 const step={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowDown:[0,-60],ArrowUp:[0,60]}[e.key]
 if(step){e.preventDefault();x+=step[0];y+=step[1];paint()}
 if(['+','-','='].includes(e.key)){e.preventDefault();zoom(e.key==='-'?.8:1.25)}
 }
 view.onwheel=e=>{if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();const r=view.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top,true)}
 const pointers=new Map()
 const gap=()=>{const [a,b]=pointers.values();return Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
 view.onpointerdown=e=>{
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 pan=[e.clientX,e.clientY,x,y]
 block=pointers.size>1
 }
 view.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 const dist=pointers.size===2?gap():0
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 if(dist){zoom(gap()/dist,undefined,undefined,true);pan=null;return}
 if(!pan)return
 const a=e.clientX-pan[0],b=e.clientY-pan[1]
 if(Math.hypot(a,b)>6){block=true;view.setPointerCapture(e.pointerId);x=pan[2]+a;y=pan[3]+b;paint(true)}
 }
 const up=e=>{pointers.delete(e.pointerId);pan=null;if(!pointers.size)setTimeout(()=>block=false,0)}
 window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)
 const observer=new ResizeObserver(()=>layout());observer.observe(view)
 dispose=()=>{observer.disconnect();window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)}
 visit(current,false)
}
})()
