'use strict';
const $=id=>document.getElementById(id);
function route(){
 const page=[...document.querySelectorAll('main section')].find(s=>'#'+s.id===location.hash)||$('quelle');
 document.querySelectorAll('main section').forEach(s=>s.hidden=s!==page);
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+page.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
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
['Vergleich · Ahmet Davutoğlu, Ankara, 20. Januar 2012','… bizi kan kardeşi yapan Kore savaşı …','… der Koreakrieg, der uns zu Blutsbrüdern machte …','https://www.mfa.gov.tr/sayin-bakanimizin-kore-cumhuriyeti-disisleri-ve-ticaret-bakani.tr.mfa','Ein „Uns“ im Rückblick','Bei der gemeinsamen Pressekonferenz spricht Davutoğlu über die Beziehungen beider Länder. Mit bizi („uns“) bezieht er sein Publikum in eine gemeinsame Geschichte ein. Das Bild der Blutsbrüder macht aus der Kriegserfahrung eine bis in die Gegenwart reichende Bindung.','Wer ist in diesem „uns“ eingeschlossen? Wer spricht für die Beteiligten von 1950?'],
['Vergleich · Türkisches Außenministerium, undatiert','Kore halkı, Türkiye’yi “kardeş ülke” olarak nitelendirmektedir.','Die koreanische Bevölkerung bezeichnet die Türkei als „Bruderland“.','https://www.mfa.gov.tr/turkiye-guney-kore-siyasi-iliskileri.tr.mfa','Eine zugeschriebene Stimme','Das Ministerium schreibt einer ganzen Bevölkerung eine Bezeichnung zu. Der Ausdruck kardeş ist geschlechtsneutral. Auch „Geschwisterland“ wäre als Übersetzung denkbar. Im Unterschied zur Rede fehlt das Bild des Blutes.','Mit welchen koreanischsprachigen Zeugnissen ließe sich diese Zuschreibung prüfen?']
];
readings.forEach(r=>link(r[0],r[3]));
link('Khalkedon Rare Books · Exemplar und Angaben zum Kommandeur','https://khalkedonrarebooks.com/products/war-journal-by-commander-of-the-turkish-armed-forces-in-korea-birinci-turk-tugayinda-kore-hatiralarim-i-e-my-memories-of-korea-in-the-first-turkish-brigade');
document.querySelectorAll('#karte a').forEach(a=>link('10. Askerî Tarih Sempozyumu · '+a.textContent,a.href));
choose('texts',i=>{
 const [kind,quote,translation,url,focus,reading,question]=readings[i];
 for(const [k,v] of Object.entries({kind,quote,translation:'Arbeitsübersetzung: '+translation,focus,reading,question}))$(k).textContent=v;
 $('reference').href=url;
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
const station=choose('ports',i=>{
 const [,,name,location,prompt]=stops[i];
 $('count').textContent='Station '+(i+1)+' / '+stops.length;
 $('port').textContent=name;$('location').textContent=location;$('prompt').textContent=prompt;
 [...$('dots').children].forEach((g,j)=>{g.querySelector('circle').setAttribute('fill',i===j?'#ac392b':'#183540');g.onclick=()=>station(j)});
 $('prev').disabled=i===0;$('prev').onclick=()=>station(i-1);
 $('next').textContent=i===stops.length-1?'Zum Start ↺':'Weiter →';$('next').onclick=()=>station((i+1)%stops.length);
});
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