const ends={ru:'Frieden von Brest-Litowsk',me:'Kapitulation der Armee, die Regierung arbeitet im Exil weiter',bg:'Waffenstillstand von Saloniki',oeu:'Waffenstillstand von Villa Giusti, wirksam am Folgetag',osman:'Waffenstillstand von Mudros',ro:'Frieden von Bukarest'}
const formatDay=d=>d.split('-').reverse().join('.')
function stateFacts(id){
 const x=DATA.states[id]
 if(!x)return ''
 const [start,why,end,again]=DATA.participation[id],a=DATA.arms[id]
 const notes={siam:'Trikolore ab Herbst 1917, nach dem Kriegseintritt.',oeu:'Habsburgische Farben und ungarische Trikolore als Zeichen der beiden Reichshälften.',ru:'Trikolore des Zarenreichs. Das Profil bezieht sich auf den Kriegseintritt.',gr:'Landflagge mit weißem Kreuz.',usa:'48 Sterne für die damaligen Bundesstaaten.',cn:'Fünffarbige Flagge der frühen Republik.',br:'21 Sterne in schematischer Anordnung.'}
 const sources={url:'Staatsdaten',capitalUrl:'Hauptstadt',rulerUrl:'Staatsoberhaupt',populationUrl:'Bevölkerungsnachweis',contextUrl:'Kontext'}
 const label={oeu:'Dreibund',reich:'Dreibund',it:'Dreibund, bei Kriegsbeginn neutral',fr:'Triple Entente',ru:'Triple Entente',gb:'Triple Entente'}[id]
 const side=['reich','oeu','bg','osman'].includes(id)?'Mittelmächte':id==='usa'?'Assoziierte Macht':'Alliierte Seite'
 return `<section class="countryFile">
 <div class="heraldry">${a?`<a href="${a.url}" target="_blank" rel="noopener"><img src="${a.image}" alt="Historisches Staatszeichen · ${partyTitleSafe(id)}"></a>`:''}<div><b>Flagge und Staatszeichen</b><p>${notes[id]||'Vereinfachte Flagge der Kriegszeit.'} ${a?.note||''}</p></div></div>
 ${a?`<details><summary>Bildnachweis · Ausgabe oder Nachzeichnung ${a.year}</summary><p>${external(a.url,a.title)} · ${a.author} · ${a.year} · ${a.licenseUrl?external(a.licenseUrl,a.license):a.license} · WebP-Fassung</p></details>`:''}
 <h3>Staatsprofil · ${x.year}</h3><dl>${Object.entries({capital:'Hauptstadt',government:'Staatsform',ruler:'Staatsoberhaupt',population:'Bevölkerung'}).map(([k,t])=>'<div><dt>'+t+'</dt><dd>'+x[k]+'</dd></div>').join('')}</dl>
 <h3>${side}</h3>${label?'<p>Vor dem Krieg · '+label+'</p>':''}<p><b>${formatDay(start)}</b> · ${why}${end?'<br><b>'+formatDay(end)+'</b> · '+ends[id]:''}${again?'<br><b>'+formatDay(again)+'</b> · Erneuter Kriegseintritt':''}</p>
 ${link('welt/staat-'+id,'Im Bündnissystem verorten →')}<p>${x.context}</p>
 <details><summary>Quellen zum Profil</summary>${Object.entries(sources).filter(([k])=>x[k]).map(([k,v])=>external(x[k],v)).join(' · ')} · ${link('lexikon/flaggen','Flaggenverzeichnis')}</details></section>`
}
const partyTitleSafe=id=>DATA.lex.find(o=>o.id===id).title
const {chapters,faces,scenes}=DATA
const num=n=>String(n).padStart(2,'0')
const photo=i=>scenes.find(s=>+s.id===+i)||scenes[i-1]||{image:DATA.prussia,title:'',year:''}
const faceThumb=id=>{let f=faces.find(x=>x.id===id);return f?.image?`<img class="portrait" src="${images[f.image]||f.image}" alt="${pick(lex,id)?.title}">`:''}
const relatedChapters=id=>chapters.filter(c=>c.terms.includes(id)).map(c=>`<p>${link('kapitel/'+c.id,c.question+' ↗')}</p>`).join('')
const shotPic=(i,alt='')=>`<img class="scene" src="${photo(i).image}" alt="${alt}">`
const era=['Vor 1914','Juni 1914','Juli 1914','August 1914','1914 – 1918','1914 – 1918','1914 – 1918','November 1918','1919','Seit 1918']
function opening(){
return `<section class="cinema stillText">
<div id="montage">${shotPic(5)}</div><div class="vignette"></div>
<div class="movieText"><div class="stamp">1914 <i></i> 1918</div>
<h1>Der Große<br>Krieg</h1>
<p>Wie wurde aus einem Attentat ein Weltkrieg?</p>
<div class="actions">${link('kapitel/2','Geschichte entdecken <span>⟶</span>','gold')}${link('film','<b>▶</b> Film ansehen','playFilm')}</div>
</div>
<div class="reel"><div class="reelstep"><button data-reel="-1" aria-label="Vorheriges Foto">←</button><button data-reel="1" aria-label="Nächstes Foto">→</button></div><div id="caption" aria-live="polite"></div>${link('kapitel','Alle 10 Kapitel &nbsp; ↗','allchap')}</div>
</section>
<div class="foyer julyIntro"><div>${tag('Die Julikrise · 1914')}<h2>Wer entschied im Juli 1914?</h2><p>Was versprach Wilhelm II. dem Botschafter aus Wien? Verfolge, wie sich die Krise von der Zusage in Berlin bis zur Mobilmachung in Russland zuspitzte.</p>${link('netz','Julikrise erkunden →','gold')}</div>
<ol class="julyFaces" aria-label="Drei Stationen der Julikrise und ihre Staatsoberhäupter">${[
 ['wilhelm-ii','5. Juli','Deutscher Kaiser','Berlin sagt Wien Unterstützung zu'],
 ['franz-joseph','28. Juli','Kaiser von Österreich und König von Ungarn','Wien erklärt Serbien den Krieg'],
 ['nikolaus','30. Juli','Russischer Zar','Der Zar ordnet die Generalmobilmachung an']
].map(([id,day,role,event])=>`<li><a href="#lexikon/${id}" aria-label="Profil öffnen · ${pick(lex,id).title}"><span class="julyDay">${day}</span><span class="julyPhoto">${faceThumb(id)}</span><span class="julyBio"><strong>${pick(lex,id).title}</strong><small>${role}</small></span><span class="julyEvent">${event}</span></a></li>`).join('')}</ol></div>
<div class="band">${tag('Drei Wege zum Quellenvergleich')}${pathCards()}</div>`}
function chapterView(id){
 const c=chapters[+id-1]
 if(!c)return `<div class="sectionTop">${tag('1914 — 1918  /  Zehn Leitfragen')}<h1>Die Kapitel</h1></div><div class="contact">${chapters.map(q=>link('kapitel/'+q.id,`${shotPic(q.id)}<span>${num(q.id)} &nbsp; / &nbsp; ${era[q.id-1]}</span><h2>${q.title}</h2><p>${q.question}</p>`)).join('')}</div>`
 const routes=['welt','netz','netz','atlas','atlas/front-1','welt','film','atlas/front-9','welt','bibliothek']
 const commands=['Bündnisse verorten','Folgen im Netz erkunden','Entscheidungen verfolgen','Zeitstrahl öffnen','Westfront im Film','Weltkarte erkunden','Archivfilm untersuchen','Westfront im November','Europa verorten','An den Lesetisch']
 return `<div class="chapterBanner stillText" data-photo="${c.id}">${shotPic(c.id)}<div class="vignette"></div><div>${link('kapitel','← Kapitel '+num(c.id)+' / 10')}<h1>${c.question}</h1>${link(routes[c.id-1],commands[c.id-1]+' →','gold')}</div></div>
 <div class="negative">${link('medien/'+c.id,`${photo(c.id).title} · ${photo(c.id).year} ↗`)}</div>
 <div class="investigate"><div>${tag(era[c.id-1]+'  /  '+c.title)}<p class="summary">${c.intro}</p><div class="chips">${c.terms.map(chip).join('')}</div>
 ${c.id===3?`<h3>Vier Stimmen zum 5. Juli</h3>${link('weg/juli','Bericht, Erinnerung und Schulbuch vergleichen →')}<p>${link('vergleich/b5/l33','Bericht und Rückblick nebeneinander ↗')}</p>`:''}
 ${c.id===6?`<h3>Brief oder Tagebuch?</h3><p>Singhs Brief konnte kontrolliert werden. Was schreibt ein Soldat, der seine Gedanken für sich behält?</p>${link("vergleich/k6/jerusalem","Singh und Turjman vergleichen →")}`:''}
 ${c.passages.length?`<h3>Im Leseraum</h3>${c.passages.map(passageLink).join(' ')}`:''}</div>
 <article class="paper">${tag('Quellenprobe · eigene Zusammenfassung')}<h2>${c.source}</h2><small>${c.creator} · ${c.locator}</small><p>${c.observation}</p>${external(c.url,'Fundstelle in der Edition')}<p>${link('vergleich/k'+c.id+'/'+(c.id===6?'jerusalem':c.id===3?'l33':c.id===7?'s169':c.id===8?'s151':'k3'),'Mit einer anderen Stelle vergleichen →','readLink')}</p>
 <h3>${c.task}</h3><div class="answers">${c.options.map((o,i)=>`<button data-answer="${i}" aria-pressed="false">${String.fromCharCode(65+i)} &nbsp; ${o}</button>`).join('')}</div><p role="status" id="feedback"></p>
 <details id="reason"><summary>Antwort und offene Fragen</summary><p>${c.answer}</p><p><em>${c.debate}</em></p>${external(c.researchUrl,c.research)}</details></article></div>
 <div class="actions band">${link('kapitel','← Kapitelübersicht')}${c.id<10?link('kapitel/'+(c.id+1),'Weiter zu '+chapters[c.id].title+' →','gold'):link('bibliothek','Im Archiv weiterforschen →','gold')}</div>`
}
function filmView(){return `<div class="sectionTop">${tag('Filmarchiv  /  Flucht im Ersten Weltkrieg')}<h1>Was zeigt die Kamera?</h1></div>
<div class="investigate filmLab"><div><video controls playsinline preload="metadata" aria-label="Stummer Archivausschnitt mit Bildbeschreibung darunter" src="${DATA.film}#t=0.1"></video><p class="fine">14 Sekunden · ohne Ton · Original ab 01:22</p>
<details><summary>Bildbeschreibung</summary>Eine Straße führt an einer Reihe von Bäumen entlang. Eine Gruppe auf einem Wagen nähert sich der Kamera. Menschen und Gepäck kommen ins Bild. Einige schauen in Richtung der Kamera.</details></div>
<div>${tag('01  /  Beobachten')}<h2>Wer ist unterwegs?</h2><p>Achte auf die Blicke, die Kleidung und die mitgeführten Gegenstände. Kannst du erkennen, woher die Menschen kommen?</p>
<details><summary>02  /  Den Katalog prüfen</summary><p>Der Titel nennt belgische Geflüchtete. Die Beschreibung bei Open Beelden spricht von Menschen aus Nordfrankreich nahe der niederländischen Grenze bei Stramproy gegen Kriegsende. Die Herkunft lässt sich aus dieser Einstellung allein nicht bestimmen.</p>${external('https://www.openbeelden.nl/media/704572','Eintrag und vollständiger Film')}</details>
<div class="actions">${link('kapitel/7','Zum Alltag im Krieg →','gold')}${link('medien','Filmnachweis')}</div></div></div>`}
function creditsView(id){
 const item=f=>`<article>${tag(f.year||f.date||'Porträt')}<h3>${f.title||pick(lex,f.id)?.title}</h3><p>${[f.author||f.credit,f.archive].filter(Boolean).join(' · ')}</p><small>${f.licenseUrl?external(f.licenseUrl,f.license):f.license} · ${external(f.url,'Original')}</small></article>`
 return `${head('Arbeitsstand · 15. Dezember 2026','Medienverzeichnis','Historische Fotografien sind zeitgebundene Einblicke. Ein Kapitelbild steht für ein Thema und kann aus einem anderen Jahr als das behandelte Ereignis stammen.')}
 ${id?`<figure class="selectedPhoto">${shotPic(id,photo(id).title)}${item(photo(id))}</figure>`:''}
 <div class="method">
 <h2>Film</h2><p>${external('https://www.openbeelden.nl/media/704572','Belgische vluchtelingen 1e Wereldoorlog')} · Polygoon-Profilti laut Katalog, Nederlands Instituut voor Beeld en Geluid, Open Beelden, Erster Weltkrieg, Datierung und Herkunft uneindeutig. Public Domain Mark 1.0 laut Archiv. Ausschnitt 01:22–01:36, verkleinert, ohne Ton, WebM. ${link('film','Zur Filmkritik')}</p>
 <h2>Fotografien und Porträts</h2><p>Verkleinerte WebP-Fassungen, teils monochrom und beschnitten. Bearbeitungen unter der beim Motiv genannten Lizenz. Abruf der Medien am 15. Dezember 2026.</p></div>
 <div class="catalogue">${[...scenes,...faces].map(f=>`<div><img loading="lazy" src="${images[f.image]||f.image}" alt="">${item(f)}</div>`).join('')}</div>
 <div class="method"><h2>Weitere Medien</h2>
 <p>${link('bibliothek','Lesetisch')} · Titel und Impressum des Schulbuchs, Library of Congress, 1918, ${external('https://tile.loc.gov/storage-services/public/gdcmassbookdig/schoolhistoryofg01mcki/schoolhistoryofg01mcki.pdf','Digitalisat S. 5–6')}, Public Domain laut Sammlung. Buchgestaltung, Archivmappen und Netzgrafik sind eigene Illustrationen.</p>
 <p>${link('staaten','Wappen und Hoheitszeichen')} · Historische Tafeln und moderne Nachzeichnungen. Urheber, zeitliche Einordnung und Lizenz stehen direkt beim jeweiligen Profil unter „Bildnachweis“.</p><p>${link('welt','Weltkarte')} · Küstenlinien nach ${external('https://www.naturalearthdata.com/about/terms-of-use/','Natural Earth')}, Public Domain. Gebietsgrenzen nach ${external("https://icr.ethz.ch/data/cshapes/","CShapes 2.0")} · Schvitz u. a. (2022), projiziert und gerundet, ${external("https://creativecommons.org/licenses/by-nc-sa/4.0/","CC BY-NC-SA 4.0")}. ${link('atlas','Westfront')} und ${link('lexikon/flaggen','Flaggen')} mit Einzelnachweisen in den Ansichten. Historische Preußenkarte unter ${link('methode','Methode')}.</p>
 <details><summary>Oswald · SIL Open Font License</summary><pre style="white-space:pre-wrap">${DATA.ofl.replaceAll('<','&lt;')}</pre></details></div>`
}
function exhibitionMount(v,id){
 if(v==='start'){
 const seq=[5,2,7,6,8];let current=0
 function reel(d){
 current=(current+d+seq.length)%seq.length
 const n=seq[current],s=photo(n);$("#montage").dataset.photo=n
 if(d)$('#montage').innerHTML=shotPic(n)
 $('#caption').innerHTML=link('medien/'+n,`<small>Bild ${num(current+1)} / 05</small> ${s.title} · ${s.year} ↗`)
 }
 reel(0);app.querySelectorAll('[data-reel]').forEach(b=>b.onclick=()=>reel(+b.dataset.reel))
 }
 if(v==='kapitel'&&chapters[+id-1]){
 const c=chapters[+id-1]
 app.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
 app.querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)))
 $('#feedback').textContent=(+btn.dataset.answer===c.correct?'Diese Deutung passt zur Quelle. ':'Schau noch einmal auf die Aussage der Quelle. ')+c.feedback
 fade()
 })
 }
}

const menuButton=document.getElementById('menu')
function toggleNav(on){document.getElementById('nav').classList.toggle('shown',on);menuButton.setAttribute('aria-expanded',String(on))}
menuButton.onclick=()=>toggleNav(menuButton.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){toggleNav(false);menuButton.focus()}})
