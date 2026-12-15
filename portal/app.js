
const {sources,passages,paths,lex,notes,images,method}=DATA
const $=q=>document.querySelector(q),app=$('#app'),modal=$('#entry'),root=document.documentElement
const pick=(arr,id)=>arr.find(x=>x.id===id),book=id=>pick(sources,id),loc=id=>pick(passages,id)
const external=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const link=(route,title,cl='')=>`<a class="${cl}" href="#${route}">${title}</a>`
const tag=t=>`<div class="tag">${t}</div>`
const head=(category,title,sub='')=>`<section class="intro">${tag(category)}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</section>`
const chip=id=>link('lexikon/'+id,pick(lex,id).title,'chip')
const topic=t=>chip(lex.find(e=>e.title===t).id)
const short={schule:'US-Schulbuch',london:'Lichnowsky',tagebuch:'Bagnold',bericht:'Botschafterbericht',vertrag:'Waffenstillstand'}
const label=p=>`${short[p.source]} · ${p.locator.split(',')[0]}`
const passageLink=id=>link('stelle/'+id,label(loc(id))+' →','chip')
const portrait=(id,name)=>`<img class="portrait" src="${images[id]}" alt="${name}">`
const ornament=`<svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true"><g transform="rotate(-17 60 45)"><circle cx="60" cy="45" r="36"/><circle cx="60" cy="45" r="33"/><ellipse cx="60" cy="45" rx="17" ry="33"/><ellipse cx="60" cy="45" rx="33" ry="12"/><path d="M60 2v86M17 45h86"/><ellipse cx="60" cy="45" rx="55" ry="7" transform="rotate(12 60 45)"/></g></svg>`
const cover=(b,i)=>`<div aria-hidden="true" class="cover c${i}"><span>${b.title}</span>${ornament}<small>✦ &nbsp; ${['1918','1912–1914','1918','5 · VII · 1914','11 · XI · 1918'][i]} &nbsp; ✦</small></div>`
const genres=['Schulbuch','Diplomatie','Tagebuch','Diplomatie','Abkommen']
const shelves=()=>sources.map((b,i)=>link('werk/'+b.id,`<div class="shelf">${cover(b,i)}</div>${tag(genres[i])}<h3>${b.title}</h3><span>${b.creator}</span>`,'volume')).join('')
const pathCards=()=>`<div class="grid">${paths.map((p,i)=>link('weg/'+p.id,`${tag(['01  /  Julikrise','02  /  Kriegsalltag','03  /  Waffenstillstand'][i])}<h3>${p.title}</h3><span>${p.passages.length} Fundstellen &nbsp; ⟶</span>`,'path')).join('')}</div>`
function nations(){return `<div class="hero"><section>${tag('1914 – 1918 · 27 Profile')}<h1>Staaten und<br><em>Symbole</em></h1><p>Wähle eine Flagge am Buch, um das zugehörige Länderprofil zu öffnen.</p><div class="actions">${link('bibliothek','Bibliothek öffnen &nbsp; ↗','primary')}${link('welt/buendnisse','Bündnisse erkunden →')}</div>
<a class="person" href="#lexikon/wilhelm-ii">${portrait('wilhelm','')}<span>${tag('Eine Person entdecken')}Wilhelm II. ↗</span></a></section>
<figure><div id="flagStage"><a id="openBook" href="#werk/schule" aria-label="US-Schulbuch öffnen">${cover(sources[0],0)}<span>Zum Buch →</span></a></div><figcaption>Buch öffnen oder Flagge wählen · ${link('lexikon/flaggen','Länderliste')}</figcaption></figure></div>
<section class="band">${tag('Drei Wege durch die Quellen')}<h2>Ein Krieg, viele Stimmen</h2>${pathCards()}<p class="fine">Die Auswahl umfasst drei Bücher und zwei Dokumente. Europäische und US-amerikanische Perspektiven überwiegen. ${link('methode','Zur Auswahl →')}</p></section>`}
function library(){return head('Sammlung · 01–05','Bibliothek','Drei Bücher und zwei Dokumente in ausgewählten Passagen. Öffne einen Einband, um die Quelle zu untersuchen.')+`<div class="actions">${['Alle',...new Set(genres)].map((t,i)=>`<button data-genre="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="volumes">${shelves()}</div>`}
function excerpts(ids){return ids.map(id=>{const p=loc(id);return link('stelle/'+id,`${tag(short[p.source])}<h3>${p.locator} ↗</h3><p>${p.summary}</p>`,'excerpt')}).join('')}
function work(b){const i=sources.indexOf(b);return `<div class="work"><div class="shelf">${cover(b,i)}</div><section>${link('bibliothek','← Bibliothek')}${head(genres[i],b.title,b.creator)}<p>${b.edition}</p><p>${b.limit}</p>${external(b.url,'Zur externen Ausgabe')}</section></div><h2>Ausgewählte Stellen</h2>${excerpts(passages.filter(p=>p.source===b.id).map(p=>p.id))}`}
function pathView(p){const n=notes[p.id];return head('Quellenweg · '+p.passages.length+' Stellen',p.title,p.question)+`<div class="chips">${p.topics.map(topic).join('')}</div><div class="duo">${excerpts(p.passages)}</div>${link('vergleich/'+p.passages.slice(0,2).join('/'),'Zwei Stellen vergleichen →','primary')}<details><summary>Lesart und Forschungsstand</summary><p>${n.reading}</p><p>${n.research}</p>${external(n.url,'Forschung nachschlagen')}</details>${pathCards()}`}
function panel(p){let b=book(p.source),n=notes[p.id];return `<article class="paper">${tag('Eigene Zusammenfassung · '+(b.language==='en'?'englische Ausgabe':'deutsche Ausgabe'))}<h2>${link('werk/'+b.id,b.title)}</h2><small>${b.creator} · ${p.locator}</small><p class="summary">${p.summary}</p><b>${n.speaker}</b><p>${n.context}</p><p><em>${n.question}</em></p><details><summary>Lesart einblenden</summary><p>${n.reading}</p></details><details><summary>Nachweis und Grenzen</summary><p>${b.edition} · ${p.locator}</p><p>${b.limit}</p>${external(b.url,'Externe Edition')}</details>${link('stelle/'+p.id,'Im Leseraum öffnen ↗','readLink')}</article>`}
function reader(p){let seq=passages.filter(x=>x.source===p.source),i=seq.indexOf(p),path=paths.find(w=>w.passages.includes(p.id));return `<div class="reader"><section>${tag('Leseraum · Auswahl '+(i+1)+' / '+seq.length)}${panel(p)}<div class="actions">${i?link('stelle/'+seq[i-1].id,'← Vorige Stelle'):''}${i<seq.length-1?link('stelle/'+seq[i+1].id,'Nächste Stelle →'):''}</div></section><aside>${tag('Im Zusammenhang')}<h2>${link('weg/'+path.id,path.title+' ↗')}</h2><div class="chips">${path.topics.map(topic).join('')}</div>${link('vergleich/'+p.id+'/'+path.passages.find(x=>x!==p.id),'Vergleichen →','primary')}<h3>Im selben Quellenweg</h3>${path.passages.filter(x=>x!==p.id).map(passageLink).join(' ')}</aside></div>`}
const more=chapters.map((c,i)=>({id:'k'+c.id,source:['zweibund','telegramm','bericht','schule','schule','singh','tagebuch','vertrag','versailles','schule'][i],chapter:c}))
const jerusalemUrl='https://www.palestine-studies.org/sites/default/files/jq-articles/30_tamari_1_0.pdf#page=10'
more.push({id:'jerusalem',source:'tamari',chapter:{
 id:6,title:'Jerusalem · Tagebuch',source:'Dienst in Jerusalem',
 creator:'Salim Tamari über Ihsan al-Turjman',locator:'Jerusalem Quarterly 30, S. 35 · In the Service of Roshen Bey',
 observation:'Tamari berichtet, dass der osmanische Rekrut Turjman über familiäre Kontakte einen Posten in seiner Heimatstadt erhielt. Anfang 1915 begann er, den Frust über seinen Dienst einem Tagebuch anzuvertrauen.',
 task:'Worauf stützt sich unser Wissen über Turjmans Beweggründe?',
 answer:'Hier lesen wir die Deutung eines Historikers. Er verbindet das Tagebuch mit der Familiengeschichte. Welche Formulierungen Turjman selbst wählte, lässt sich an dieser Zusammenfassung allein nicht erkennen.',
 debate:'Singh erklärt einem Freund seine Loyalität. Turjman schreibt für sich. Könnte ein und derselbe Mensch beides empfinden?',
 url:jerusalemUrl,researchUrl:jerusalemUrl.split('#')[0],research:'Salim Tamari · The Short Life of Private Ihsan'
}})
const matchPassage=id=>loc(id)||pick(more,id)
function chapterPanel(c){return `<article class="paper">${tag('Kapitel '+num(c.id)+' · Eigene Zusammenfassung')}<h2>${link('kapitel/'+c.id,c.source)}</h2><small>${c.creator} · ${c.locator}</small><p class="summary">${c.observation}</p><p><em>${c.task}</em></p><details><summary>Lesart einblenden</summary><p>${c.answer}</p><p>${c.debate}</p>${external(c.researchUrl,c.research)}</details>${external(c.url,c.url===jerusalemUrl?'Zum Forschungsbeitrag · S. 35':'Externe Edition')}</article>`}
function compare(a,b){return head('Quellenwerkstatt','Zwei Stellen vergleichen')+`<div class="duo">${[a,b].map((p,i)=>`<section id="side${i}"><label>${i?'B':'A'} · Fundstelle<select data-side="${i}">${[...passages,...more].map(q=>`<option value="${q.id}" ${q===p?'selected':''}>${q.chapter?'Kap. '+num(q.chapter.id)+' · '+q.chapter.title:label(q)}</option>`).join('')}</select></label>${p.chapter?chapterPanel(p.chapter):panel(p)}<button class="switch" data-scroll="side${1-i}">Zur Gegenseite ${i?'A':'B'}</button></section>`).join('')}</div><p class="notice">${a===b?'Beide Felder zeigen dieselbe Stelle. Wähle eine zweite aus.':a.source===b.source?'Gemeinsame Herkunft. Beide Stellen gehören zum selben Werk und sind keine unabhängigen Belege.':'Wer konnte das Geschehen selbst beobachten? Vergleiche die Rolle der Verfassenden und den Zeitpunkt ihrer Darstellung.'}</p>`}

function indexView(flags){return head('Nachschlagen · '+lex.length+' Einträge','Lexikon')+`<div class="actions"><input id="query" type="search" aria-label="Lexikon durchsuchen" placeholder="Name, Staat oder Begriff …"><select aria-label="Kategorie" id="category">${['Alle',...new Set(lex.map(x=>x.type))].map(x=>`<option>${x}</option>`).join('')}</select></div><details id="directory" ${flags?'open':''}><summary>Flaggen und Länder</summary>${link('staaten','Zum animierten Flaggenbuch →','primary')}${flagList()}</details><div id="results"></div>`}
const simplify=t=>t.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
function filter(){let q=simplify($('#query').value),c=$('#category').value
let res=lex.filter(x=>(c==='Alle'||x.type===c)&&simplify([x.title,...x.aliases,x.text].join(' ')).includes(q)).sort((a,b)=>a.title.localeCompare(b.title,'de'))
$('#results').innerHTML=`<p role="status">${res.length} Treffer</p><div class="grid">${res.map(e=>link('lexikon/'+e.id,tag(e.type)+`<h3>${e.title} ↗</h3>${e.period}`,'excerpt')).join('')}</div>`}
function annotate(scope=app,skip=''){
 const names=new Map(lex.flatMap(e=>[e.title,...e.aliases].map(t=>[t,e.id])).filter(([t])=>t.length>=3))
 const words=[...names.keys()].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
 const re=new RegExp('(?<![\\p{L}-])('+words.join('|')+')(?![\\p{L}-])','gu')
 for(const el of scope.querySelectorAll('.paper p,.method p,.notice,.work p,.investigate p,.pgBio p,.pgColumns p,.nside p,.winfo p')){
  const seen=new Set()
  for(const node of [...el.childNodes]){
   if(node.nodeType!==3)continue
   const frag=document.createDocumentFragment()
   let pos=0
   for(const hit of node.data.matchAll(re)){
    const id=names.get(hit[0]);if(seen.has(id)||id===skip||hit[0]==='Reichskanzler')continue
    if(hit[0]==='Kollwitz'&&node.data.slice(0,hit.index).endsWith('Peter '))continue
    if(el.closest('.pgBio,.pgColumns,.nside,.winfo,.investigate')&&pick(lex,id)?.type!=='Person'&&!el.closest('.paper'))continue
    seen.add(id)
    const a=document.createElement('a');a.textContent=hit[0];a.href='#lexikon/'+id;a.className='term'
    frag.append(node.data.slice(pos,hit.index),a);pos=hit.index+hit[0].length
   }
   if(pos){frag.append(node.data.slice(pos));node.replaceWith(frag)}
  }
 }
}
function entry(e){let list=paths.filter(p=>p.topics.includes(e.title))
if(e.type==='Person')return personDetail(e,list)
return `<div class="actions"><button id="closeEntry">← Zurück</button>${link('lexikon','Alle Einträge')}</div>${e.id==='wilhelm-ii'?portrait('wilhelm','Wilhelm II., 1914'):e.id==='oeu'?portrait('joseph','Franz Joseph I., 1910'):faceThumb(e.id)}${tag(e.type+' · '+e.period)}<h2 id="entryTitle">${e.title}</h2><div class="stateFlags">${stateFlags(e.id)}</div><p>${e.text}</p>${stateFacts(e.id)}<p>${e.meaning}</p>${e.id==='reich'?'<div class="political">Deutsches Kaiserreich · 1914<span>Preußen · Bundesstaat des Reichs</span><span>Weitere Bundesstaaten</span><p>Die Farben der historischen Karte unterscheiden preußische Provinzen. Auch das Gebiet am Rhein gehörte zu Preußen. Das Königreich Bayern südlich davon gehörte zum Reich, lag aber außerhalb Preußens.</p><details open><summary>Preußen um 1900</summary><div tabindex="0" style="overflow:auto"><img style="display:block;width:100%;max-width:none;cursor:zoom-in" id="province" src="'+DATA.prussia+'" alt="Provinzen Preußens vom Rheinland bis Ostpreußen"></div><button id="enlarge">Karte vergrößern</button><p>Meyers Konversationslexikon, 5. Auflage (1893–97). Historische Orientierung vor 1914. <a href="#methode">Nachweis</a></p></details></div>':''}${e.id==='oeu'?'<small>Porträt von Franz Joseph I. · Die beiden Flaggen stehen für die Reichshälften.</small>':''}${relatedChapters(e.id)}<h3>Verknüpfte Einträge</h3>${e.links.map(chip).join(' ')}${list.map(p=>`<p>${link('weg/'+p.id,p.title+' →','primary')}</p>`).join('')}<h3>Belege</h3>${e.refs.map(passageLink).join(' ')||'<p>Ergänzendes Länderprofil außerhalb der neun ausgewählten Stellen.</p>'}<p>${external(e.url,'Zum Fachnachweis')}</p>${link('methode','Zur Methode und den Bildern')}`}
const pref=matchMedia('(prefers-reduced-motion: reduce)')
let loadPref=k=>{try{return localStorage.getItem('portal-'+k)==='1'}catch{return false}}
function option(id,active){const theme=id==='theme',el=$('#'+id)
 root.toggleAttribute(theme?'data-dark':'data-still',active)
 el.textContent=theme?(active?'☀':'☾'):(active?'▷':'Ⅱ')
 el.title=theme?(active?'Hellmodus':'Dunkelmodus'):(active?'Animationen einschalten':'Animationen pausieren')
 el.setAttribute('aria-label',el.title)
 try{localStorage.setItem('portal-'+id,+active)}catch{}
}
for(let id of ['theme','motion']){option(id,id==='theme'?(()=>{try{return localStorage.getItem('portal-theme')!=='0'}catch{return true}})():loadPref(id));$('#'+id).onclick=()=>{option(id,!root.hasAttribute(id==='theme'?'data-dark':'data-still'));fade()}}
let last='',opener,items=[],frame
history.scrollRestoration='manual'
function remember(){let s=history.state||{}
 history.replaceState({...s,y:scrollY,q:$('#query')?.value,c:$('#category')?.value,genre:$('[data-genre][aria-pressed=true]')?.dataset.genre,opened:[...app.querySelectorAll('details')].map(d=>d.open)},'')}
function go(hash){
 if(hash==='#app'){app.focus();return}
 remember()
 let pop=hash.startsWith('#lexikon/')&&hash!=='#lexikon/flaggen'
 history.pushState(pop?{from:location.hash||'#start',under:history.state?.under||location.hash.slice(1)||last,base:history.state?.base||history.state}:{},'',hash)
 render()
}
function render(){
 let [r,id,b]=location.hash.slice(1).split('/')
 if((r==='stelle'&&!loc(id))||(r==='werk'&&!book(id))||(r==='weg'&&!pick(paths,id))){history.replaceState({},'','#bibliothek');return render()}
 let entity=r==='lexikon'&&pick(lex,id)
 let state=history.state||{},view=entity?(state.under||'lexikon'):(location.hash.slice(1)||'start')
 let restore=entity?state.base||{}:state
 if(['atlas','welt','netz'].includes(last.split('/')[0])&&view.split('/')[0]===last.split('/')[0]&&entity)last=view
 let same=last===view&&(entity||modal.open)
 if(!entity&&modal.open){modal.close();if(same&&opener?.isConnected)opener.focus({preventScroll:true})}
 if(!same){
 if(last==='staaten')stopFlags()
 if(last.startsWith('netz'))networkCleanup()
 if(last.startsWith('welt'))worldCleanup()
 if(last==='bibliothek')window.archiveCleanup?.()
 if(last.startsWith('personen'))window.peopleCleanup?.()
 $('#menu').setAttribute('aria-expanded','false')
 $('#nav').classList.remove('shown')
 if(last.startsWith('atlas'))atlasCleanup()
 last=view
 const [v,x,y]=view.split('/')
 app.innerHTML=({start:opening,staaten:nations,kapitel:()=>chapterView(x),welt:()=>worldView(x),netz:()=>networkView(x),personen:()=>peopleView(x,y),medien:creditsView,film:filmView,bibliothek:()=>archiveView(),werk:()=>work(book(x)),weg:()=>pathView(pick(paths,x)),stelle:()=>reader(loc(x)),vergleich:()=>compare(matchPassage(x)||loc('s70'),matchPassage(y)||loc('l33')),lexikon:()=>indexView(x==='flaggen'),atlas:()=>atlasView(x),methode:()=>head('Dokumentation','Quellen und Methode')+`<div class="method">${method}</div>`}[v]||opening)()
 annotate()
 root.dataset.page=v
 if(v==='staaten')startFlags()
 if(v==='welt')worldMount()
 if(v==='netz')networkMount()
 if(v==='bibliothek')window.archiveMount?.()
 if(v==='personen')window.peopleMount?.()
 exhibitionMount(v,x)
 if(v==='atlas')atlasMount()
 if(v==='lexikon'){$('#query').value=restore.q||'';$('#category').value=restore.c||'Alle';filter()}
 
 app.querySelectorAll('details').forEach((d,i)=>d.open=restore.opened?.[i]??d.open)
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+({werk:'bibliothek',stelle:'bibliothek',weg:'start'}[v]||v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 app.focus({preventScroll:true});scrollTo(0,restore.y||0)
 items=[...app.querySelectorAll('h1,h2,h3,p,.tag')].filter(el=>!el.closest('#flagStage,summary,button,svg,.stillText,#chrono'))
 }
 if(entity){if(!modal.open)opener=state.trigger?document.getElementById(state.trigger):opener
 modal.innerHTML=entry(entity);annotate(modal,entity.id);if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('#closeEntry').focus({preventScroll:true})}
 document.title=view==='start'?'Der Große Krieg · 1914 — 1918':(entity?.title||$('main h1')?.innerText||'Entdecken').replace(/\n/g,' ')+' · Der Große Krieg'
 fade()
}
function genre(g){document.querySelectorAll('[data-genre]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.genre===g));document.querySelectorAll('.volume').forEach((el,i)=>el.hidden=g!=='Alle'&&genres[i]!==g)}
function closeEntry(){if(history.state?.from)history.back();else go('#lexikon')}
modal.oncancel=e=>{e.preventDefault();closeEntry()}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]'),btn=e.target.closest('button')
 if(btn?.id==='enlarge'||e.target.id==='province'){
 const img=$('#province'),small=img.style.width==='100%'
 img.style.width=small?'1250px':'100%';img.style.cursor=small?'zoom-out':'zoom-in'
 $('#enlarge').textContent=small?'Karte verkleinern':'Karte vergrößern';return
 }
 if(e.defaultPrevented)return
 if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
 e.preventDefault();if(!modal.open)opener=a
 if(a.id==='openBook'&&!pref.matches&&!root.hasAttribute('data-still')){
 a.classList.add('opened');setTimeout(()=>{if(a.isConnected)go(a.hash)},580)
 }else go(a.hash)
 }else if(btn?.id==='closeEntry')closeEntry()
 else if(btn?.dataset.genre)genre(btn.dataset.genre)
 else if(btn?.dataset.scroll)$('#'+btn.dataset.scroll).scrollIntoView()
})
document.addEventListener('input',e=>{if(['query','category'].includes(e.target.id))filter()})
document.addEventListener('change',e=>{if(e.target.dataset.side!=null)go('#vergleich/'+[...document.querySelectorAll('[data-side]')].map(s=>s.value).join('/'))})
addEventListener('popstate',render)
function fade(){
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{
 let top=$('header').getBoundingClientRect().bottom,h=innerHeight-top,band=Math.min(h*.18,140),edge=.04*h
 const bottom=root.scrollHeight-innerHeight-scrollY,disabled=pref.matches||root.hasAttribute('data-still')
 const vals=items.map(x=>{const r=x.getBoundingClientRect(),d=Math.min(r.bottom-top+Math.max(0,band+edge-scrollY),innerHeight-r.top+Math.max(0,band+edge-bottom))
 return disabled||x.matches(':focus-within')?1:Math.max(0,Math.min(1,(d-edge)/band))})
 items.forEach((x,i)=>x.style.opacity=vals[i]===1?'':String(vals[i]))
 })
}
addEventListener('scroll',fade,{passive:true});addEventListener('resize',fade);pref.addEventListener('change',fade)
app.addEventListener('toggle',fade,true);app.addEventListener('focusin',fade)
render()
