(()=>{
 const groups={
 'Sarajevo & Juli':['franz-ferdinand','princip','franz-joseph','wilhelm-ii','bethmann','szoegyeny','lichnowsky','nikolaus'],
 'Gesellschaft':['bagnold','cavell','khudadad'],
 'Macht & Wandel':['bismarck','georg','mehmed','enver','lenin','wilson','clemenceau','lloyd-george'],
 'Front & Frieden':['foch','hindenburg','wilson','clemenceau','lloyd-george']
 }
 const find=id=>DATA.lex.find(e=>e.id===id)
 const face=id=>DATA.faces.find(f=>f.id===id)
 const order=['bagnold','wilhelm-ii','princip','franz-ferdinand','cavell','nikolaus','franz-joseph','mehmed','bethmann','foch','wilson']
 const ids=()=>Array.from(new Set([...order,...DATA.lex.filter(e=>e.type==='Person').map(e=>e.id)]))
 const card=(id,i)=>{
 const e=find(id),f=face(id)
 return `<a href="#lexikon/${id}" class="pcard">
 ${f?`<img loading="${i<5?'eager':'lazy'}" src="${DATA.images[f.image]||f.image}" alt="">`:`<div aria-hidden="true">${e.title.split(' ').map(x=>x[0]).slice(0,2).join('')}</div>`}
 <span class="pnum">${String(i+1).padStart(2,'0')}</span>
 <span class="pname"><small>${e.period}</small>${e.title} ↗</span></a>`
 }
 window.peopleView=()=>`<section class="pgallery">
 <style>
 .pgallery{padding:42px 0 80px}
 .pgallery h1{font-size:clamp(44px,6.6vw,104px);max-width:15em;margin:20px 0}
 .pgallery>p{max-width:44em}
 .pgallery .pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(204px,100%),1fr));gap:clamp(6px,1vw,18px);margin:28px 0}
 .pgallery .pcard{background:#121619;display:block;position:relative;overflow:hidden;isolation:isolate;text-decoration:none;min-height:230px;aspect-ratio:3/4;width:100%;border:1px solid var(--line);color:#fff3dc}
 .pgallery .pcard img,.pgallery .pcard div{width:100%;height:100%;display:grid;place-items:center;position:absolute;inset:0;object-fit:cover;object-position:50% 5%;filter:sepia(.32) contrast(1.05);font:italic 3.5em Georgia;color:#ad9c76;background:radial-gradient(ellipse at 50% 35%,#484337,#101311)}
 .pgallery .pcard:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#070e1433,transparent 28%,transparent 42%,#06090ce0 90%,#06090c)}
 .pgallery .pcard:hover,.pgallery .pcard:focus-visible{border-color:var(--red)}
 .pgallery .pcard:hover img,.pgallery .pcard:focus-visible img{filter:sepia(.1) contrast(1.09)}
 .pgallery .pname,.pgallery .pnum{position:absolute;z-index:1;left:8%;text-shadow:0 1px 5px #000}
 .pgallery .pname{bottom:7%;right:5%;font:clamp(19px,1.8vw,32px)/1.07 Georgia;letter-spacing:-.03em}
 .pgallery .pname small,.pgallery .pnum{font:600 11px/1.3 Arial;letter-spacing:.13em;color:#ffe0a6;display:block;margin-bottom:8px}
 .pgallery .pnum{top:6%;color:#fff}.pgallery .pctrl{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}
 .pgallery .pctrl button{font:14px Arial;padding:11px 12px}.pgallery button[aria-pressed=true]{color:var(--paper);background:var(--ink)}
 @media(max-width:550px){.pgallery .pgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.pgallery .pcard{min-height:210px;aspect-ratio:auto}.pgallery .pname{font-size:18px}}
 @media(prefers-reduced-motion:no-preference){.pgallery img{transition:filter .42s}}
 </style>
 <div class="tag">Porträtgalerie · ${ids().length} Biografien</div>
 <h1>Wer konnte entscheiden?</h1>
 <p>Wähle zwei Menschen aus verschiedenen Lebenswelten. Wer besaß politische Macht? Wer erlebte die Folgen? Ein Porträt öffnet die Biografie mit ihren Verbindungen.</p>
 <div class="pctrl">${['Alle',...Object.keys(groups)].map((name,i)=>`<button aria-pressed="${i===0}">${name}</button>`).join('')}</div>
 <div class="pgrid" aria-live="polite">${ids().map(card).join('')}</div>
 <details><summary>Die Fotografien lesen und nachweisen</summary>
 <p>Ein offizielles Studioporträt vermittelt ein anderes Bild als eine Aufnahme in Haft. Achte auf Kleidung, Blick und Bildausschnitt. Manche Fotos entstanden vor oder nach dem Krieg. Initialen kennzeichnen Einträge ohne Bild.</p>
 <p>Wikimedia Commons · Abruf 15. Dezember 2026 · Ausschnitte, verkleinert, WebP, Graustufen und leichte Tönung. Bearbeitete CC-Bilder stehen jeweils unter der genannten Originallizenz.</p>
 <ol>${DATA.faces.map(f=>`<li><a href="${f.url}" target="_blank" rel="noopener">${find(f.id).title} · ${f.date}</a> · ${f.credit} · ${f.licenseUrl?`<a href="${f.licenseUrl}" target="_blank" rel="noopener">${f.license}</a>`:f.license}</li>`).join('')}</ol></details></section>`
 window.peopleMount=()=>{const gallery=document.querySelector('.pgallery')
 const buttons=gallery.querySelectorAll('.pctrl button')
 for(const button of buttons)button.onclick=()=>{
 for(const b of buttons)b.setAttribute('aria-pressed',String(b===button))
 gallery.querySelector('.pgrid').innerHTML=(groups[button.textContent]||ids()).map(card).join('')
 }}
})()
