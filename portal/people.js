;(()=>{
const all=DATA.lex.filter(e=>e.type==='Person')
const person=id=>all.find(e=>e.id===id)
const face=id=>DATA.faces.find(f=>f.id===id)
const groups={
 'Alle':[],
 'Julikrise':['princip','franz-ferdinand','franz-joseph','wilhelm-ii','bethmann','szoegyeny','lichnowsky','nikolaus'],
 'Gesellschaft & Pflege':['bagnold','cavell','kollwitz','curie','dubois','tagore'],
 'Imperien & Kolonien':['khudadad','tagore','dubois','georg','mehmed','enver','franz-joseph'],
 'Politik & Diplomatie':['bismarck','georg','wilhelm-ii','bethmann','szoegyeny','lichnowsky','wilson','clemenceau','lloyd-george','mehmed','enver','nikolaus','lenin','franz-joseph'],
 'Front & Frieden':['khudadad','foch','hindenburg','lenin','wilson','lloyd-george','clemenceau','curie']
}
const pairs=[
 ['bagnold','cavell','Pflege im Krieg','Wessen Geschichte bleibt?','Die eine schreibt über den Alltag am Krankenbett. Die andere wird nach ihrer Hinrichtung zur Symbolfigur. Was erfahren wir über ihre Arbeit?'],
 ['franz-ferdinand','princip','Sarajevo · 28. Juni 1914','Wessen Blick auf Sarajevo?','Ein Thronfolger und sein Attentäter. Welche Aussagen über ihre Motive lassen die Bilder überhaupt zu?'],
 ['nikolaus','wilhelm-ii','Julikrise · 1914','Wer konnte noch eingreifen?','Zwei Monarchen schreiben einander. Welchen Spielraum hatten sie in den letzten Julitagen?'],
 ['tagore','khudadad','Britisch-Indien','Wer spricht für ein Imperium?','Ein Schriftsteller und ein Soldat aus Britisch-Indien. Wer überliefert ihre Geschichten und welche Stimmen fehlen?'],
 ['wilson','clemenceau','Paris · 1919','Welcher Frieden?','Der US-Präsident und der französische Regierungschef verhandeln in Paris. Welche Erfahrungen prägen ihre Vorstellungen vom Frieden?']
]
const ordered=[...new Set(['princip','kollwitz','franz-ferdinand','khudadad','curie','wilhelm-ii','dubois','cavell','mehmed','tagore','bagnold',...all.map(e=>e.id)])].filter(person)
const info=id=>DATA.bios[id]
const photo=(id,lazy=false)=>{
 const f=face(id)
 return f?'<img '+(lazy?'loading="lazy" ':'')+'src="'+(DATA.images[f.image]||f.image)+'" alt="Porträt von '+person(id).title+'">':'<span class="noPhoto">Kein freigegebenes Bild</span>'
}
const credit=id=>{
 const f=face(id)
 return f?`<details class="pgCredit"><summary>${id==='kollwitz'?'Selbstporträt · Radierung':id==='szoegyeny'?'Holzstich':'Porträtfoto'} · ${f.date} · Nachweis</summary>${external(f.url,person(id).title)} · ${f.credit} · ${f.licenseUrl?external(f.licenseUrl,f.license):f.license} · Webfassung, Ausschnitt und Tönung</details>`:''
}
const fold=t=>t.toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,' ').trim()
const choices=id=>[...all].sort((a,b)=>a.title.localeCompare(b.title,'de')).map(e=>`<option value="${e.id}" ${e.id===id?'selected':''}>${e.title}</option>`).join('')
const pairRoute=(a,b)=>'personen/'+a+'/'+b
const bioLink=(id,content,cls='')=>link('lexikon/'+id,content,cls)
const source=id=>{
 const o=info(id)
 return `<div class="pgDocument">${tag('Quelle untersuchen')}<h3>${o.document}</h3><p>${o.reading}</p>${o.documentUrl.startsWith('#')?link(o.documentUrl.slice(1),'Quelle öffnen →'):external(o.documentUrl,'Quelle öffnen')}</div>`
}
const companion=id=>{
 const o=info(id)
 return `<section class="pgRelation">${tag('Verbindung und Vergleich')}<h3>${bioLink(o.other,person(o.other).title+' ↗')}</h3><p>${o.relationship}</p>${link(pairRoute(id,o.other),'Beide Biografien vergleichen →')}</section>`
}
const moment=id=>{
 const o=info(id)
 return `<div class="pgMoment">${link(o.route,o.event+' ↗')}</div>`
}
window.personDetail=(e,paths)=>{
 const o=info(e.id)
 return `<div class="actions"><button id="closeEntry">← Zurück</button>${link('personen','Galerie')}${link('lexikon','Lexikon')}</div>
 <article class="pgBio"><div class="pgIdentity"><div>${photo(e.id)}</div><div>${tag(e.period)}<h2 id="entryTitle">${e.title}</h2><div class="pgRole">${o.role}</div></div></div>
 ${credit(e.id)}${moment(e.id)}<p>${e.text}</p>
 <div class="pgRoutes">${paths.map(p=>link('weg/'+p.id,p.title+' →')).join('')}${link('kapitel/'+o.chapter,'Kapitel · '+DATA.chapters[o.chapter-1].title+' →')}</div>
 ${source(e.id)}
 <details class="pgQuestion"><summary>Forschung und offene Fragen</summary><p>${e.meaning}</p>${external(e.url,'Biografie und Kontext')}</details>
 ${companion(e.id)}
 <div class="pgRoutes">${e.links.map(chip).join(' ')}</div>
 ${e.refs.length?'<h3>Im Leseraum</h3>'+e.refs.map(passageLink).join(' '):''}
 <p>${external(e.url,'Zum Fachnachweis')}</p></article>`
}
function compare(a,b){
 const pair=pairs.find(p=>p.includes(a)&&p.includes(b))
 return `<section class="pgallery pgCompare stillText">${link('personen','← Alle Porträts')}<h1>${pair?.[3]||'Zwei Lebenswege'}</h1>
 <p>${pair?.[4]||'Wer konnte Entscheidungen treffen? Vergleiche, was die beiden Quellen über die Handlungsmöglichkeiten der Personen erkennen lassen.'}</p>
 <div class="pgColumns">${[a,b].map((id,i)=>{
 const e=person(id)
 return `<article id="pair${i}"><label>${i?'Zweites':'Erstes'} Porträt<select data-choice="${i}">${choices(id)}</select></label>
 <div class="pgIdentity">${bioLink(id,photo(id))}<div>${tag(e.period)}<h2>${bioLink(id,e.title+' ↗')}</h2><span class="pgRole">${info(id).role}</span></div></div>${credit(id)}${moment(id)}<p>${e.text}</p>${source(id)}<p>${e.meaning}</p>${external(e.url,'Fachnachweis')}<button class="pgJump" data-jump="${1-i}">Zum ${i?'ersten':'zweiten'} Porträt ↕</button></article>`
 }).join('')}</div>
 <details class="pgQuestion"><summary>Wie lassen sich die Quellen vergleichen?</summary><p>Bestimme für beide Quellen, wer sie für welches Publikum verfasst hat. Markiere gedanklich, wo die Person selbst spricht und wo andere über sie sprechen. Prüfe, wie weit das Aufnahmedatum vom beschriebenen Ereignis entfernt ist.</p><p>Die Gegenüberstellung zeigt einen thematischen Zusammenhang. Sie belegt für sich genommen keinen persönlichen Kontakt.</p></details></section>`
}
const feature=i=>{
 const [a,b,topic,title,body]=pairs[i]
 const print=id=>bioLink(id,photo(id)+'<span>'+person(id).title+' ↗</span>','pgPrint')
 return `${print(a)}<div class="pgLead"><div class="pgKicker">${topic}</div><h2>${title}</h2><p>${body}</p>${link(pairRoute(a,b),'Lebenswege vergleichen →','gold')}
 <div class="pgStep"><button data-shift="-1" aria-label="Voriger Vergleich">←</button><span>0${i+1} / 0${pairs.length}</span><button data-shift="1" aria-label="Nächster Vergleich">→</button></div></div>${print(b)}`
}
window.peopleView=(a,b)=>{
 if(a!==b&&person(a)&&person(b))return compare(a,b)
 return `<section class="pgallery stillText">
 <div class="pgHead"><h1>Menschen im Krieg</h1><a href="#lexikon/flaggen">Staaten und Flaggen ↗</a></div>
 <section class="pgFeature" aria-label="Biografien im Vergleich" aria-live="polite"></section>
 <div class="pgHead"><h2>Porträtgalerie <small id="pgCount" role="status"></small></h2><input id="pgSearch" type="search" aria-label="Person oder Funktion suchen" placeholder="Name oder Funktion suchen"></div>
 <div class="pgFilters">${Object.keys(groups).map((g,i)=>'<button data-group="'+i+'">'+g+'</button>').join('')}<select id="pgSort" aria-label="Reihenfolge"><option value="curated">Auswahl der Redaktion</option><option value="name">Name A–Z</option><option value="year">Geburtsjahr</option></select></div>
 <div class="pgGrid"></div>
 <details class="pgQuestion"><summary>Wer fehlt im Bild?</summary><p>Wer ließ ein Foto anfertigen und wer bewahrte es auf? Die Porträts entstanden zu verschiedenen Zeiten, teils vor oder nach dem Krieg. Ein Studiobild und ein Foto aus der Haft dokumentieren unterschiedliche Situationen. Die Galerie bevorzugt Menschen, deren Bilder und Texte erhalten und zugänglich sind.</p><p>Die Galerie zeigt Ausschnitte. Das jeweilige Profil nennt Datierung, Herkunft und Rechte. Die Porträts von Käthe Kollwitz und Szögyény-Marich sind eine Radierung und ein Holzstich. Die Bildnachweise nennen auch die Lizenzen der Webfassungen.</p></details></section>`
}
window.peopleMount=()=>{
 const g=document.querySelector('.pgallery'),one=k=>g.querySelector(k)
 if(g.classList.contains('pgCompare')){
 for(const b of g.querySelectorAll('[data-jump]'))b.onclick=()=>one('#pair'+b.dataset.jump+' select').focus()
 const selects=[...g.querySelectorAll('select')]
 selects.forEach((s,i)=>{
 for(const opt of s.options)opt.disabled=opt.value===selects[1-i].value
 s.onchange=()=>go('#'+pairRoute(...selects.map(x=>x.value)))
 })
 return
 }
 const search=one('#pgSearch'),sort=one('#pgSort'),grid=one('.pgGrid')
 const state={group:0,spot:0,text:'',sort:'curated',...history.state?.gallery}
 const save=()=>history.replaceState({...history.state,gallery:state},'')
 search.value=state.text;sort.value=state.sort
 function update(){
 const list=Object.values(groups)[state.group]
 const people=ordered.filter(id=>{
 const e=person(id),o=info(id)
 return (!list.length||list.includes(id))&&fold([e.title,...e.aliases,o.role,o.event,e.text].join(' ')).includes(fold(state.text))
 })
 if(state.sort==='name')people.sort((a,b)=>person(a).title.localeCompare(person(b).title,'de'))
 if(state.sort==='year')people.sort((a,b)=>parseInt(person(a).period)-parseInt(person(b).period))
 for(const b of g.querySelectorAll('[data-group]'))b.setAttribute('aria-pressed',String(+b.dataset.group===state.group))
 one('#pgCount').textContent=people.length+' / '+all.length
 grid.innerHTML=people.map((id,i)=>bioLink(id,`<div>${photo(id,i>5)}<small>${person(id).period}</small></div><strong>${person(id).title} ↗</strong><span>${info(id).role}</span>`,'pgTile')).join('')||'<div>Kein Treffer. <button data-reset>Alle zeigen</button></div>'
 save()
 }
 const spotlight=()=>{one('.pgFeature').innerHTML=feature(state.spot);save()}
 g.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.shift){state.spot=(state.spot+pairs.length+Number(b.dataset.shift))%pairs.length;spotlight();one('[data-shift="'+b.dataset.shift+'"]').focus({preventScroll:true})}
 if(b.dataset.group!=null){state.group=+b.dataset.group;update()}
 if(b.hasAttribute('data-reset')){state.group=0;search.value=state.text='';update();search.focus()}
 }
 search.oninput=()=>{state.text=search.value;update()}
 sort.onchange=()=>{state.sort=sort.value;update()}
 spotlight();update()
}
})()
