'use strict';
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const sections=[...document.querySelectorAll('main section')];
const steps=[...document.querySelectorAll('.steps>div')];
const stage=document.querySelector('.stage'),ticks=document.querySelector('.ticks');
let current=-1,chapter='',queued=false;
function enter(el){
 if(!reduce.matches)el.animate([{opacity:.25,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
}
steps.forEach((s,i)=>{
 const b=document.createElement('button');b.textContent='0'+(i+1);
 b.setAttribute('aria-label','Zur Passage '+(i+1));b.onclick=()=>{
 const sticky=getComputedStyle(stage.parentElement).position==='sticky';
 const offset=document.querySelector('header').offsetHeight+(sticky&&innerWidth<=850?stage.parentElement.offsetHeight:0);
 window.scrollBy({top:s.getBoundingClientRect().top-offset-Math.max(0,(innerHeight-offset-s.offsetHeight)/2)});
};
 ticks.append(b);
});
function updateScroll(){
 queued=false;
 const head=document.querySelector('header').offsetHeight;
 document.documentElement.style.setProperty('--top',head+'px');
 const id=sections.filter(s=>s.getBoundingClientRect().top<=head+75).at(-1)?.id||'quelle';
 if(id!==chapter){
 chapter=id;
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 $('progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
 const target=innerWidth<=850&&innerHeight>630?Math.min(innerHeight*.76,head+stage.parentElement.offsetHeight+110):innerHeight*.49;
 const i=Math.max(0,steps.filter(s=>s.getBoundingClientRect().top<target).length-1);
 if(i!==current){
 current=i;
 steps.forEach((s,n)=>{s.classList.toggle('active',n===i);ticks.children[n].setAttribute('aria-pressed',n===i)});
 stage.classList.toggle('guest',i>=2);
 $('phrase').firstElementChild.textContent='„'+steps[i].dataset.tr+'“';
 $('phrase').lastElementChild.textContent=steps[i].dataset.de;
 enter($('phrase'));
 }
}
function schedule(){if(!queued){requestAnimationFrame(updateScroll);queued=true}}
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
updateScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){enter(e.target);observer.unobserve(e.target)}
}),{threshold:.04});
document.querySelectorAll('article,.facts,section>h2,.spread,.reader').forEach(el=>observer.observe(el));
$('enlarge').onclick=()=>document.querySelector('dialog').showModal();
$('close').onclick=()=>document.querySelector('dialog').close();
function choose(id,fn){
 const buttons=[...$(id).querySelectorAll('button')];
 function show(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));fn(i)}
 buttons.forEach((b,i)=>b.onclick=()=>show(i));show(0);return show;
}
function link(text,url){
 const a=document.createElement('a');a.textContent=text;a.href=url;
 const p=document.createElement('p');p.append(a);$('sources').append(p);
}
const readings=[
['Katalog · Türk Tarih Kurumu, A.II/7042','Kore hatıralarım : birinci Türk tugayında','Meine Korea-Erinnerungen in der Ersten Türkischen Brigade','https://kutuphane.ttk.gov.tr/details?id=423483&materialType=KT','Ein persönlicher Rückblick','Die Form hatıralarım markiert die Erinnerungen als die des Autors. Der Titel nennt eine militärische Einheit. Über Beziehungen zu Koreanerinnen und Koreanern sagt er noch nichts aus.','Wo wechselt die Erzählung vom Einzelnen zur Gruppe?'],
['Vergleich · Ahmet Davutoğlu, Ankara, 20. Januar 2012','… bizi kan kardeşi yapan …','… der uns zu Blutsbrüdern machte …','https://www.mfa.gov.tr/sayin-bakanimizin-kore-cumhuriyeti-disisleri-ve-ticaret-bakani.tr.mfa','Ein „Uns“ im Rückblick','Bei der gemeinsamen Pressekonferenz bezeichnet Davutoğlu den Koreakrieg als das Ereignis, das beide Länder verbunden habe. Mit bizi („uns“) bezieht er sein Publikum in eine gemeinsame Geschichte ein. Das Bild der Blutsbrüder macht aus der Kriegserfahrung eine bis in die Gegenwart reichende Bindung.','Wer ist in diesem „uns“ eingeschlossen? Wer spricht für die Beteiligten von 1950?'],
['Vergleich · Türkisches Außenministerium, undatiert','… kardeş ülke …','… Bruderland …','https://www.mfa.gov.tr/turkiye-guney-kore-siyasi-iliskileri.tr.mfa','Eine zugeschriebene Stimme','Laut dem türkischen Außenministerium nennt die koreanische Bevölkerung die Türkei ein Bruderland. Damit schreibt das Ministerium einer ganzen Bevölkerung eine Bezeichnung zu. Der Ausdruck kardeş ist geschlechtsneutral. Auch „Geschwisterland“ wäre als Übersetzung denkbar. Im Unterschied zur Rede fehlt das Bild des Blutes.','Mit welchen koreanischsprachigen Zeugnissen ließe sich diese Zuschreibung prüfen?']
];
readings.forEach(r=>link(r[0],r[3]));
link('Khalkedon Rare Books · Exemplar und Angaben zum Kommandeur','https://khalkedonrarebooks.com/products/war-journal-by-commander-of-the-turkish-armed-forces-in-korea-birinci-turk-tugayinda-kore-hatiralarim-i-e-my-memories-of-korea-in-the-first-turkish-brigade');
document.querySelectorAll('#karte a').forEach(a=>link('10. Askerî Tarih Sempozyumu · '+a.textContent,a.href));
choose('texts',i=>{
 const [kind,quote,translation,url,focus,reading,question]=readings[i];
 for(const [k,v] of Object.entries({kind,quote,translation:'Arbeitsübersetzung: '+translation,focus,reading,question}))$(k).textContent=v;
 $('reference').href=url;
 enter($('quote').closest('.spread'));
});
document.querySelectorAll('#quiz button').forEach((b,i)=>b.onclick=()=>{
 $('feedback').textContent=['Dafür bräuchten wir Aussagen beider Seiten. Die geschilderte Hilfe allein verrät wenig über die Gefühle der Familie.','Das trägt der Beleg. Für die Deutung als Brüderlichkeit wären weitere Hinweise auf Wortwahl, Sprecher und Adressaten nötig.','Prüfe, ob die Soldaten selbst zu Wort kommen. Der Erzähler könnte ihr Handeln auch erst im Rückblick so deuten.'][i];
});
const stops=[
[92,75,'İskenderun','Die Brigade kommt aus Etimesgut an die türkische Mittelmeerküste. Von hier beginnt die Seereise.','Wer gehört schon bei der Abfahrt zum „Wir“?',12,-5],
[64,105,'Suez','Die Schiffe passieren den Suezkanal und fahren durch das Rote Meer.','Beschreibt der Erzähler die Reise persönlich oder aus der Perspektive des Kommandos?',-48,26],
[127,238,'Bab al-Mandab','Die Meerenge verbindet das Rote Meer mit dem Golf von Aden.','Welche Ortsnamen helfen, Reiseberichte von späteren Rückblicken zu unterscheiden?',12,2],
[304,286,'Colombo','Die Route führt an Colombo auf dem damaligen Ceylon vorbei.','Ist eine Begegnung belegt oder nur ein Ort genannt?',-49,31],
[451,311,'Singapur','Die Schiffe erreichen die Gewässer vor Singapur. Die weitere Route führt Richtung Philippinen und Taiwan.','Wird Asien als einheitlicher Raum erzählt? Welche Unterschiede werden sichtbar?',-12,32],
[590,92,'Busan','Pusan ist eine ältere Schreibweise für Busan. Dort geht der erste Teil der Brigade am 16. Oktober 1950 an Land.','Wer begrüßt wen? Sind koreanische Stimmen direkt zitiert oder durch den Autor vermittelt?',-4,-23]
];
stops.forEach(([x,y,name,,,dx,dy],i)=>{
 const b=document.createElement('button');b.textContent=name;$('ports').append(b);
 $('dots').insertAdjacentHTML('beforeend','<g transform="translate('+x+' '+y+')"><circle r="8" stroke="white" stroke-width="2"/><text x="'+dx+'" y="'+dy+'">'+name+'</text></g>');
});
let autoplay=false,leg=0,frame,delay,position=0;
const course=$('course'),trail=$('trail');
trail.setAttribute('d',course.getAttribute('d'));
const length=course.getTotalLength();
const lengths=stops.map(([x,y],i)=>{
 if(i===0)return 0;
 if(i===5)return length;
 let best=Infinity,at=0;
 for(let d=0;d<=length;d+=.5){
 const p=course.getPointAtLength(d),dist=(x-p.x)**2+(y-p.y)**2;
 if(dist<best){best=dist;at=d}
 }
 return at;
});
function draw(v){
 position=v;
 const a=Math.min(4,Math.floor(v)),d=lengths[a]+(lengths[a+1]-lengths[a])*(v-a);
 const point=course.getPointAtLength(d);
 trail.style.strokeDasharray=d+' '+(length+1);
 $('traveller').setAttribute('cx',point.x);$('traveller').setAttribute('cy',point.y);
 $('scrub').value=Math.round(v*100);
 $('scrub').setAttribute('aria-valuetext',stops[Math.round(v)][2]);
}
function pause(){
 autoplay=false;cancelAnimationFrame(frame);clearTimeout(delay);
 $('play').textContent=position>=5?'↺ Erneut abspielen':'▶ Reise starten';
}
function travel(i){
 cancelAnimationFrame(frame);clearTimeout(delay);
 const from=position,start=performance.now(),duration=reduce.matches?0:autoplay?2100:850;
 function step(now){
 const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
 draw(from+(i-from)*t*t*(3-2*t));
 if(t<1){frame=requestAnimationFrame(step);return}
 showStop(i);
 if(autoplay&&i<5)delay=setTimeout(()=>travel(i+1),3200);
 else pause();
 }
 step(start);
}
function station(i){pause();travel(i)}
function showStop(i){
 leg=i;
 [...$('ports').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 enter($('port').parentElement);
 const [,,name,location,prompt]=stops[i];
 $('count').textContent='Station '+(i+1)+' / '+stops.length;
 $('port').textContent=name;$('location').textContent=location;$('prompt').textContent=prompt;
 [...$('dots').children].forEach((g,j)=>{g.querySelector('circle').setAttribute('fill',i===j?'#ac392b':'#183540');g.onclick=()=>station(j)});
 $('prev').disabled=i===0;$('prev').onclick=()=>station(i-1);
 $('next').textContent=i===stops.length-1?'Zum Start ↺':'Weiter →';$('next').onclick=()=>station((i+1)%stops.length);
}
[...$('ports').children].forEach((b,i)=>b.onclick=()=>station(i));
draw(0);showStop(0);
$('play').onclick=()=>{
 if(autoplay){pause();showStop(Math.round(position));return}
 if(position>=5){draw(0);showStop(0)}
 autoplay=true;$('play').textContent='Ⅱ Pause';travel(Math.floor(position)+1);
};
$('scrub').oninput=e=>{pause();draw(+e.target.value/100);if(leg!==Math.round(position))showStop(Math.round(position))};
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting&&autoplay)pause()}).observe($('sea'));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&autoplay)pause()});
let files=[],index=0,zoom=100,url;
function view(){
 if(url)URL.revokeObjectURL(url);
 const f=files[index],pdf=f?.type==='application/pdf'||/\.pdf$/i.test(f?.name);
 $('back').disabled=!index;$('forward').disabled=index>=files.length-1;
 $('plus').disabled=$('minus').disabled=!f||pdf;
 $('number').textContent=f?(index+1)+' / '+files.length+' · '+f.name:'Keine Datei';
 if(!f)return;
 url=URL.createObjectURL(f);
 const el=document.createElement(pdf?'iframe':'img');
 el.title=f.name;el.src=url;
 if(!pdf){el.alt=f.name;el.style.width='100%';zoom=100}
 $('viewer').replaceChildren(el);$('viewer').scrollTo(0,0);
}
view();
$('files').onchange=e=>{if(e.target.files.length){files=Array.from(e.target.files);index=0;view()}};
$('forward').onclick=()=>{index++;view()};$('back').onclick=()=>{index--;view()};
for(const [id,d] of [['plus',25],['minus',-25]])$(id).onclick=()=>{
 zoom=Math.min(600,Math.max(25,zoom+d));$('viewer').firstChild.style.width=zoom+'%';
};
const terms=['kardeş','biz','dost','yardım','Kore'];
terms.forEach(t=>{const b=document.createElement('button');b.textContent=t;$('terms').append(b)});
let term;
function mark(){
 const raw=$('original').value,txt=raw.toLocaleLowerCase('tr'),key=term.toLocaleLowerCase('tr');
 let start=0,n=0,pos;$('marked').replaceChildren();
 while((pos=txt.indexOf(key,start))!==-1){
 const m=document.createElement('mark');m.textContent=raw.slice(pos,pos+key.length);
 $('marked').append(raw.slice(start,pos),m);start=pos+key.length;n++;
 }
 $('marked').append(raw.slice(start));$('hits').textContent=n+' Treffer für „'+term+'“ · Teilwörter eingeschlossen';
}
choose('terms',i=>{term=terms[i];mark()});$('original').oninput=mark;
const notes=[];
$('export').disabled=true;
$('save').onclick=()=>{
 const fields=['page','original','german','group','note'].map(k=>$(k).value.trim());
 if(!fields[0]||!fields[1]){$('status').textContent='Bitte Fundstelle und Originaltext eintragen.';return}
 notes.push(['Datei: '+(files[index]?.name||'ohne Datei'),...fields.map((v,i)=>['Fundstelle','Original','Arbeitsübersetzung','Bezugsgruppe','Deutung'][i]+': '+v)].join('\n'));
 const item=document.createElement('li');item.textContent=notes.at(-1);$('list').append(item);
 $('status').textContent='Abgelegt · '+notes.length+' Notiz(en) in dieser Sitzung.';$('export').disabled=false;
};
$('export').onclick=()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([notes.join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='Yazici-Notizen.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};