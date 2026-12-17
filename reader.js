// Original SVG miniatures and fabric animation adapted from src/weltkrieg/index.html.
(() => {
'use strict';
const codes='- reich fr ru be osman serbien usa gb it jp oeu oeu bg me pt ro cu pa gr siam lr cn br gt ni cr ht hn'.split(' ');
const flagNames=['','Deutsches Kaiserreich','Frankreich','Russisches Reich','Belgien','Osmanisches Reich','Serbien','USA','Großbritannien','Italien','Japan','Österreich-Ungarn · Österreich','Österreich-Ungarn · Ungarn'];
function ensign(i){
 const red='#bb2332',blue='#16386e',white='#fffdf4',black='#161619',gold='#ffd046',green='#13754b';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const bands=(colors,v=false)=>colors.map((c,j)=>v?rect(j*90/colors.length,0,90/colors.length,60,c):rect(0,j*60/colors.length,90,60/colors.length,c)).join('');
 const star=(x,y,r)=>'<polygon fill="white" points="'+Array.from({length:10},(_,k)=>[x+Math.sin(k*Math.PI/5)*r*(k%2?.39:1),y-Math.cos(k*Math.PI/5)*r*(k%2?.39:1)].join(',')).join(' ')+'"/>';
 const signs=['',bands([black,white,red]),bands([blue,white,red],true),bands([white,blue,red]),bands([black,gold,red],true),
 rect(0,0,90,60,red)+'<circle cx="34" cy="30" r="16" fill="white"/><circle cx="39" cy="30" r="13" fill="'+red+'"/>'+star(55,30,8),
 bands([red,blue,white]),bands(Array.from({length:13},(_,n)=>n%2?white:red))+rect(0,0,39,60*7/13,blue)+Array.from({length:48},(_,k)=>star(2.5+k%8*4.85,2.7+Math.floor(k/8)*5.35,2.1)).join(''),
 rect(0,0,90,60,blue)+'<path d="M0 0L90 60M90 0L0 60" stroke="white" stroke-width="12"/><path d="M0 0L45 30V35L0 5ZM90 60L45 30V25L90 55ZM90 0L45 30H38L83 0ZM0 60L45 30H52L7 60Z" fill="'+red+'"/><path d="M0 30H90M45 0V60" stroke="white" stroke-width="19"/><path d="M0 30H90M45 0V60" stroke="'+red+'" stroke-width="11"/>',
 bands([green,white,red],true)+'<path d="M34 17H56V34Q56 42 45 45Q34 42 34 34Z" fill="'+red+'" stroke="'+blue+'" stroke-width="2"/><path d="M36 29H54M45 19V43" stroke="white" stroke-width="5"/>',
 rect(0,0,90,60,white)+'<circle cx="44" cy="30" r="18" fill="'+red+'"/>',bands([black,gold]),bands([red,white,green])];
 return '<svg class="ensign" viewBox="0 0 90 60" aria-hidden="true">'+signs[i]+'</svg>';
}

flagNames.push('Bulgarien','Montenegro','Portugal','Rumänien','Kuba','Panama','Griechenland','Siam','Liberia','China','Brasilien','Guatemala','Nicaragua','Costa Rica','Haiti','Honduras');
function cloth(i){
 if(i<=12)return ensign(i);
 const r='#be2233',b='#173b78',w='#fffdf6',g='#158259',y='#f5cb40',sky='#438ccb';
 const rec=(x,y,W,H,c)=>'<rect x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'" fill="'+c+'"/>';
 const circle=(x,y,R,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="'+c+'"/>';
 const star=(x,y,R,c)=>'<polygon fill="'+c+'" points="'+Array.from({length:10},(_,k)=>[x+Math.sin(k*Math.PI/5)*R*(k%2?0.39:1),y-Math.cos(k*Math.PI/5)*R*(k%2?0.39:1)].join(',')).join(' ')+'"/>';
 const bands=(colors,vert=false)=>colors.map((c,j)=>vert?rec(j*90/colors.length,0,90/colors.length+.1,60,c):rec(0,j*60/colors.length,90,60/colors.length+.1,c)).join('');
 const a={
 13:bands([w,g,r]),14:bands([r,'#426aa0',w]),
 15:rec(0,0,90,60,r)+rec(0,0,36,60,'#096046')+circle(36,30,15,y)+'<path d="M27 20H45V32Q45 39 36 42Q27 39 27 32Z" fill="white" stroke="#ad2033" stroke-width="3"/>'+[[36,25],[31,30],[36,30],[41,30],[36,35]].map(([x,y])=>rec(x-1.6,y-2,3.2,4,b)).join(''),
 16:bands([b,y,r],true),
 17:bands([b,w,b,w,b])+'<path d="M0 0L48 30L0 60Z" fill="'+r+'"/>'+star(17,30,10,w),
 18:rec(0,0,90,60,w)+rec(45,0,45,30,r)+rec(0,30,45,30,b)+star(22,15,10,b)+star(67,45,10,r),
 19:rec(0,0,90,60,'#2559a1')+rec(39,0,12,60,w)+rec(0,24,90,12,w),
 20:bands([r,w,'#252454','#252454',w,r]),
 21:bands(Array.from({length:11},(_,n)=>n%2?w:r))+rec(0,0,28,27,b)+star(14,14,10,w),
 22:bands([r,y,b,w,'#151921']),
 23:rec(0,0,90,60,'#138452')+'<path d="M8 30L45 6L82 30L45 54Z" fill="'+y+'"/>'+circle(45,30,14,b)+'<path d="M32 25Q45 23 58 34" stroke="white" stroke-width="3" fill="none"/>'+Array.from({length:21},(_,j)=>circle(45+Math.cos(j*2.4)*Math.sqrt(j)*2.65,30+Math.sin(j*2.4)*Math.sqrt(j)*2.65,.65,w)).join(''),
 24:bands([sky,w,sky],true),25:bands([b,w,b])+'<path d="M37 36L45 23L53 36Z" fill="#d5ecf2" stroke="#b08c33"/><path d="M38 35l3 -4 3 2 3 -3 5 5Z" fill="#529054"/>',
 26:bands([b,w,r,r,w,b]),27:bands([b,r]),
 28:bands([b,w,b])+[[33,25],[57,25],[45,30],[33,35],[57,35]].map(([x,y])=>star(x,y,3.8,b)).join('')
 };
 return '<svg viewBox="0 0 90 60" aria-hidden="true">'+a[i]+'</svg>';
}

const css=`<style>
#flagStage{position:relative;isolation:isolate}
#flagStage .windCanvas{position:absolute;left:-2.6667%;top:-.986%;width:105.3334%;height:101.972%;pointer-events:none;filter:drop-shadow(1px 3px 2px #30201936)}
#flagStage .windHit{position:absolute;display:grid;place-items:center;transform:translate(-50%,-50%);z-index:4;border-radius:20%;background:none;border:none;text-decoration:none}
#flagStage .windHit:hover,#flagStage .windHit:focus-visible{outline:2px solid var(--red);outline-offset:1px;z-index:5}
#flagStage .windHit:is(:hover,:focus-visible):after{content:attr(aria-label);position:absolute;bottom:104%;width:max-content;max-width:145px;background:var(--ink);color:var(--paper);font:600 13px/1.35 system-ui;padding:.45rem .7rem;border-radius:3px;text-align:center;pointer-events:none}
#flagStage .windHit.start:after{left:0}
#flagStage .windHit.end:after{right:0}
#flagStage .windHit.upper:after{bottom:auto;top:104%}
#flagStage .windHit svg{width:85%;height:auto}
.flagDirectory{display:grid;gap:.45rem 1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))}
.flagDirectory a{display:flex;align-items:center;gap:.75rem;min-height:48px;color:inherit;font:500 1rem/1.35 system-ui;text-decoration:none;border-bottom:1px solid var(--line);hyphens:auto}
.flagDirectory a:hover{text-decoration:underline}
.flagDirectory svg{width:42px;height:28px;flex-shrink:0;outline:1px solid #8885}
.flagReferences a{text-decoration:underline;overflow-wrap:anywhere}
@media print{#flagStage .windHit:after{display:none}}
</style>`;
const order=[11,12,1,13,5,6,14,2,8,3,4,10,9,15,7,16,17,18,19,20,21,22,23,24,25,26,27,28];
window.stateFlags=id=>order.filter(i=>codes[i]===id).map(i=>'<span title="'+flagNames[i]+'">'+cloth(i)+'</span>').join('')
window.flagList=()=>css+`<div class="flagDirectory">${order.map(i=>'<a href="#lexikon/'+codes[i]+'">'+cloth(i)+'<span>'+flagNames[i]+'</span></a>').join('')}</div>
<details class="flagReferences"><summary>Auswahl und Herkunft der Flaggen</summary>
<p>Die 28 Motive stehen für die 27 Kriegsparteien in <a target="_blank" rel="noopener" href="https://www.worldwar1centennial.org/index.php/edu-home/edu-topics/583-the-world-at-war.html">The World at War</a> der US-Gedenkkommission. Auch Menschen in Kolonien und Dominions waren betroffen und beteiligt. Ihre Perspektiven gehen in dieser Auswahl weitgehend verloren.</p>
<p>Die Reihenfolge folgt dem Buchrahmen von oben über die linke und rechte Seite nach unten. Sie sagt nichts über Bündnisse oder Zeitpunkte aus. Die habsburgischen Farben Schwarz-Gold und die ungarische Trikolore führen zum selben Staat. Die Motive zeigen eine Auswahl aus den Jahren 1914 bis 1918. Griechenland ist durch die Landflagge vertreten.</p>
<p>Eigene schematische Zeichnungen aus der ersten Projektfassung, hier überarbeitet. Format, Farben und Wappen sind vereinfacht, einzelne Embleme entfallen. Sie dienen als Wegweiser. Zum Vergleich bietet die <a target="_blank" rel="noopener" href="https://www.loc.gov/resource/rbpe.24101100/">Library of Congress eine zeitgenössische Auswahl vom Juni 1917</a> aus Sicht der Gegner Deutschlands.</p>
<p>Einzelnachweise, abgerufen am 15. Dezember 2026 · <a target="_blank" rel="noopener" href="https://www.si.edu/spotlight/flag-day/flag-facts">USA, 48 Sterne</a> · <a target="_blank" rel="noopener" href="https://www.crwflags.com/fotw/flags/cn-nqta.html">China, fünf Farben</a> · <a target="_blank" rel="noopener" href="https://www.finearts.go.th/storage/contents/2024/01/file/01sb4xTcSwsVGZ2fRvQiH76sPzDyOyZmmCdFB2yG.pdf#page=141">Siam, Trikolore ab 1917</a> · <a target="_blank" rel="noopener" href="https://www.mined.gob.ni/biblioteca/wp-content/uploads/2024/09/No-12-Escudos-de-armas-coloniales-de-Nicaragua.pdf#page=14">Nicaragua, Art. 3</a> · <a target="_blank" rel="noopener" href="https://se.gob.hn/media/files/coleccion_civica/documentos/Guia_de_Simbolos_Pr%C3%B3cers_Hero%C3%ADnas_y_H%C3%A9roes_Patrios_de__meQafbh.pdf#page=13">Honduras, fünf Sterne</a>.</p></details>`;

let dispose=()=>{};
window.stopFlags=()=>{dispose();dispose=()=>{}};
window.startFlags=()=>{
 window.stopFlags();
 const stage=document.getElementById('flagStage');
 if(!stage)return;
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const layer=document.createElement('div');
 layer.style.display='contents';
 layer.innerHTML=css+'<canvas class="windCanvas" width="1264" height="1448" aria-hidden="true"></canvas>';
 stage.append(layer);
 const ring=layer.querySelector('canvas'),ctxWind=ring.getContext('2d');
 let stopped=false;
const stations=[],shade=document.createElement('canvas');shade.width=180;shade.height=120;
// Mittelpunkt, Breite, Neigung und Ansatzseite der Stoffbahn
function row(ids,x,y,w,angles,edge){
 ids.forEach((id,j)=>{
 const angle=angles[j]*Math.PI/180;
 const image=new Image(),src=cloth(id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="270" height="180" ');
 const flag={id,x:x[j],y:y[j],width:w[j],angle,left:edge===0?j<3:edge<0,image,phase:id*2.399};
 stations.push(flag);
 const target=document.createElement('a');
 target.href='#lexikon/'+codes[id];
 target.id='wind-link-'+id;
 target.className='windHit '+(flag.x<150?'start':flag.x>450?'end':'')+(flag.y<110?' upper':'');
 target.setAttribute('aria-label',flagNames[id]);
 target.style.cssText='left:'+flag.x/6+'%;top:'+flag.y/7.1+'%;width:'+Math.min(78,flag.width+9)/6+'%;height:8.8%';
 target.innerHTML=cloth(id);
 layer.append(target);
 image.onload=()=>{
   if(stopped||!ctxWind)return;
   const base=document.createElement('canvas');base.width=180;base.height=120;
   base.getContext('2d').drawImage(image,0,0,180,120);
   flag.image=base;flag.ready=true;flag.target=target;requestWind()
 };
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);
 });
}
row([11,12,1,13,5,6,14],[46,126,207,297,389,477,555],[86,60,48,42,49,65,91],[59,63,78,59,80,62,55],[-20,-12,-8,3,13,16,24],0);
row([2,8,3,4,10,9,15],[51,42,36,38,38,44,55],[159,229,299,369,439,509,578],[69,64,59,63,57,65,65],[-9,-18,6,-6,9,18,8],-1);
row([7,16,17,18,19,20,21],[556,563,562,566,562,553,546],[163,233,302,372,440,510,580],[68,59,62,58,66,61,57],[14,-7,11,4,-12,7,-15],1);
row([22,23,24,25,26,27,28],[71,148,225,302,379,456,531],[643,658,665,668,664,657,641],[55,60,55,58,57,58,55],[19,12,6,-6,5,-11,-19],0);
let windFrame=0,windTime=0,windLast=0,inView=true;
function requestWind(){if(!stopped&&ctxWind&&!windFrame&&inView&&!document.hidden)windFrame=requestAnimationFrame(blow)}
function blow(now){
 windFrame=0;
 const moving=!reduce.matches&&!root.hasAttribute('data-still');
 if(moving&&now-windLast<32){requestWind();return}
 if(moving)windTime+=Math.min(150,now-windLast)/1000;
 windLast=now;
 const c=ctxWind;
 c.setTransform(2,0,0,2,32,14);c.clearRect(-16,-7,632,724);
 for(const f of stations){
 if(!f.ready)continue;
 if(f.target){f.target.replaceChildren();f.target=null;}
 const t=windTime*(2.3+.32*Math.sin(f.phase))+f.phase;
 const w=f.width,h=w*.62,d=f.left?-1:1;
 c.save();c.translate(f.x,f.y);c.rotate(f.angle+.035*Math.sin(t*.72));c.translate(-d*w*.5,0);
 const brass=c.createLinearGradient(-1.6,0,1.6,0);
 brass.addColorStop(0,'#614324');brass.addColorStop(.5,'#edd19a');brass.addColorStop(1,'#856438');
 c.fillStyle=brass;c.fillRect(-1.25,-h*.55,2.5,h*1.35);c.beginPath();c.arc(0,-h*.58,2.75,0,Math.PI*2);c.fill();
 const slices=60,step=w/slices;
 const sc=shade.getContext('2d');
 sc.drawImage(f.image,0,0);
 const gloss=sc.createLinearGradient(d<0?180:0,0,d<0?0:180,0);
 for(let j=0;j<=18;j++){
 const u=j/18,p=u*6.6-t+.32*Math.sin(t*.53),light=(.255*Math.cos(p)+.066*Math.cos(p*1.83+.8))*(.5+.5*u)-.055;
 gloss.addColorStop(u,(light>0?'rgba(255,244,208,':'rgba(24,15,32,')+Math.abs(light)+')');
 }
 sc.fillStyle=gloss;sc.fillRect(0,0,180,120);
 for(let j=0;j<slices;j++){
 const u=j/slices,phase=u*6.6-t+.32*Math.sin(t*.53),fold=Math.sin(phase),ripple=Math.sin(phase*1.83+.8);
 const top=h*u*(.158*fold+.047*ripple+.05*Math.sin(t*.58))-.5*h;
 const height=h*(1+.05*u*Math.cos(phase+.3));
 const x=d*(j+(d<0?1:0))*step,sw=step+.34;
 c.drawImage(shade,(d<0?slices-j-1:j)*3,0,3,120,x,top,sw,height);
 }
 c.restore();
 }
 if(moving)requestWind();
}

 const visible=new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(inView)requestWind()});
 visible.observe(ring);
 const toggle=new MutationObserver(requestWind);
 toggle.observe(root,{attributes:true,attributeFilter:['data-still']});
 document.addEventListener('visibilitychange',requestWind);
 reduce.addEventListener('change',requestWind);
 dispose=()=>{
  stopped=true;cancelAnimationFrame(windFrame);
  visible.disconnect();toggle.disconnect();
  document.removeEventListener('visibilitychange',requestWind);
  reduce.removeEventListener('change',requestWind);layer.remove();
 };
};
})();
;
// Kartenformen und ausgewählte Kommentare aus src/weltkrieg/index.html.
const atlasEngine = (()=>{
const events=[["1914-06-28","Sarajevo","18.41,43.86","70","181","Das Attentat","Ein Attentäter erschießt Franz Ferdinand und Sophie in Sarajevo.","Die Autoren kennen den Ausgang und erzählen den Mord als schicksalhaften Beginn des Weltkriegs. Die Chronik verzeichnet den Mord am Thronfolger. Welche Entscheidungen verschwinden, wenn schon im Juni alles festzustehen scheint?"],["1914-07-28","Wien","16.37,48.21","72","181","Krieg gegen Serbien","Österreich-Ungarn erklärt Serbien den Krieg.","Im Kapitel steht vor der Kriegserklärung eine Bewertung der serbischen Antwort auf das Ultimatum. Die Chronik reduziert diesen Übergang auf einen staatlichen Akt. Wie könnte eine serbische Darstellung beginnen?"],["1914-07-31","Berlin","13.4,52.52","73–74","181","Zwei Ultimaten","Die Chronik bezeichnet die deutschen Forderungen an Russland und Frankreich als Ultimaten.","Der Text wechselt von der Regierung zur jubelnden Menge und zur Rede des Kaisers. Die Autoren deuten seine Verteidigungsrhetorik als bewusste Irreführung. Was belegt die Szene über die Zuschauer außerhalb Berlins?"],["1914-08-04","Belgien","5.55,50.64","78–79","181","Einmarsch in Belgien","Deutsche Truppen überschreiten die belgische Grenze. Großbritannien tritt in den Krieg ein.","Die Chronik zählt besetzte Städte auf. Im Kapitel erhalten König und Bevölkerung eine gemeinsame moralische Rolle. Das Lob ihrer Entscheidung macht aus einer Ortsfolge eine Geschichte über Mut."],["1914-09-06","Marne","3.39,48.96","81","181","Die erste Marneschlacht","Der deutsche Vormarsch wird an der Marne aufgehalten.","Im Buch rettet Frankreich seine Hauptstadt im letzten Augenblick. Die Autoren erzählen den Westen vor dem Osten. Welche Augustereignisse liegen vor dieser Septembergeschichte?"],["1914-08-26","Tannenberg","20.14,53.49","85–86","181","Die Ostfront","In Ostpreußen erleiden russische Truppen eine schwere Niederlage.","Die Chronik nennt die unterlegene Seite. Die Erzählung führt Landschaft und Hindenburg ein. Seine hervorgehobene Rolle lädt dazu ein, den Erfolg einer einzelnen Person zuzuschreiben."],["1914-08-23","Tokio","139.69,35.68","89–90","181","Japans Kriegseintritt","Japan erklärt Deutschland den Krieg. Der Konflikt erfasst auch deutsche Besitzungen im Pazifik.","Den Kriegseintritt leitet das Buch über Japans Bündnis mit Großbritannien ein. Die Ereignisse in Asien folgen im Text erst auf die europäischen Schauplätze. Was erfahren wir über japanische Ziele?"],["1915-04-25","Gallipoli","26.28,40.22","96","182","Landung an den Dardanellen","Alliierte Truppen landen auf der Halbinsel Gallipoli. Die Kampagne endet mit ihrem Rückzug.","Der Chronikeintrag zur Landung lässt den Ausgang offen. Das Kapitel greift bis Januar 1916 vor und bilanziert die Kosten für die Alliierten. Wie viel Raum bleibt für die osmanische Perspektive?"],["1915-05-07","Vor Irland","-8.55,51.42","102","183","Untergang der Lusitania","Vor der irischen Küste sinkt das britische Passagierschiff nach einem deutschen Angriff.","Beide Darstellungen heben unter den Toten ausdrücklich die Amerikaner hervor. Der Fließtext erwähnt zusätzlich Frauen und Kinder. Schon vor dem Kriegseintritt der USA gibt es eine amerikanische Perspektive."],["1916-02-21","Verdun","5.38,49.16","107–108","184","Wann endet Verdun?","Im Februar beginnt die Schlacht um Verdun. Die Kämpfe dauern bis Dezember.","Das Schulbuch begrenzt die zentrale Kampfphase auf Februar bis Juli. Das Deutsche Historische Museum betrachtet auch die folgenden Monate. Ein Enddatum hängt davon ab, welche Phase der Darstellung zugrunde liegt."],["1916-07-01","Somme","2.69,50.0","108–109","184","Die Somme","Britische und französische Truppen beginnen eine Offensive an der Somme.","Der Text räumt ein, dass der Durchbruch ausblieb. Dann verschiebt er den Maßstab auf die Entlastung Verduns. Welche Bilanz ergibt sich, wenn man nur den Geländegewinn betrachtet?"],["1917-03-15","Petrograd","30.32,59.94","121–122","185","Abdankung des Zaren","Nikolaus II. dankt ab. In Russland entsteht eine provisorische Regierung.","Als politisches Zentrum ist Petrograd markiert. Der Text verknüpft die Hoffnung auf Demokratisierung mit der Erwartung stärkerer russischer Unterstützung im Krieg. Wessen Interesse prägt diese Hoffnung?"],["1917-03-11","Bagdad","44.37,33.32","125","185","Britischer Einzug in Bagdad","Britische Truppen ziehen in die bis dahin osmanisch regierte Stadt ein.","Im Buch folgt der Ortswechsel auf die russische Revolution. Die Autoren messen den Verlauf vor allem an britischen Zielen. Die Bevölkerung der Stadt kommt in diesem Abschnitt nicht selbst zu Wort."],["1917-04-06","Washington","-77.04,38.91","132","185","Die USA treten ein","Die Vereinigten Staaten erklären Deutschland den Krieg.","Die Chronik hält den Schritt in einer Zeile fest. Im Kapitel unterscheiden die Autoren Deutschland von seinen Verbündeten. Die Rolle der USA erhält danach ein ganzes eigenes Kapitel ab Seite 152."],["1918-03-03","Brest-Litowsk","23.69,52.1","137–138","187","Frieden im Osten","Sowjetrussland und die Mittelmächte unterzeichnen einen Friedensvertrag.","Die Chronik spricht verkürzt von den Bolschewiki und Deutschland. Der Fließtext nennt die Mittelmächte und bewertet die Gebietsverluste. Selbst die Liste der Beteiligten hängt von der Textform ab."],["1918-07-18","Marne","3.42,49.05","146–147","188","Die zweite Marne","Eine alliierte Gegenoffensive beginnt an der Marne.","Die Chronik nennt zuerst französische, dann amerikanische Kräfte. Im Abschnitt zum 18. Juli kehrt sich diese Reihenfolge um. Das ist eine Beobachtung zur Wortstellung. Allein daraus folgt noch keine Absicht."],["1918-11-11","Compiègne","2.91,49.43","151","189","Waffenstillstand","Der Waffenstillstand beendet die Kämpfe an der Westfront.","Im Fließtext kommen die Bedingungen einer Kapitulation praktisch gleich. Die Chronik streicht diese Einschränkung. Wie verändert sich die Aussage, wenn aus einer Deutung ein scheinbar eindeutiger Fakt wird?"]];
const regions=[
[-13,49,31,63,'Europa und Westasien',[
'-6,36 -5.3,36.1 -4.5,36.7 -2.2,36.7 -.8,37.6 -.2,38.5 .2,38.7 -.3,39.6 .8,41 3,41.9 3.2,42.4 3,42.8 3.5,43.3 4.7,43.4 5.2,43.3 6,43 7.5,43.8 9,44.4 10.1,44 10.6,42.9 11.6,42 12.6,41.5 14.1,40.8 15.6,40 16.1,39 15.7,38 16.6,38.5 17.1,39 16.6,39.6 16.7,40.4 17.6,40.2 18.5,39.9 18.2,40.6 16,41.5 16.1,42 14.4,42.3 13,43.8 12.3,45.4 13.6,45.7 13.9,44.8 14.5,45.3 15.2,44 16.5,43.5 17.8,43 19.5,41.8 19.4,40.4 21.3,38.4 21.7,36.9 22.9,36.5 23.2,37.8 24,37.7 23,39.4 22.7,40.3 24.7,40.8 26,40.7 27.8,41 28.9,41 27.2,40.5 26.1,40 26.8,38.5 27,37.1 28.5,36.8 29.5,36.2 30.7,36.9 32,36.5 33,36 34.7,36.7 36,36.8 35.6,35 35.4,33.8 34.5,31 49,31 49,63 21,63 22,60 26,61 29,60 23,59 24,57 21,57 21,55 19,55 15,54 13,54 10,55 10,58 8,57 8,54 5.2,53.4 4.5,52.4 4,51.9 3.3,51.4 2,51 1.5,50 .1,49.5 -1.5,49.8 -1.6,48.6 -3.1,48.8 -4.8,48.4 -4.4,47.9 -2.1,47.2 -1.2,46 -1.4,43.5 -3,43.4 -5.8,43.6 -7.7,43.7 -9.2,43 -8.7,41.9 -9.4,39.4 -8.8,38.4 -8.9,37 -7,37.2 -6,36',
'-6,50 -4,51 -5,52 -3,53 -3,54 -5,55 -6,57 -5,59 -2,58 -3,57 -2,56 0,54 1,53 2,51 -1,50',
'-10,52 -9.8,53 -10,54 -8.5,54.3 -8,55.2 -6,55 -5.6,54.3 -6.4,53.4 -6.3,52.2 -8.5,51.6 -10.3,51.5','5,63 5,59 8,58 11,59 12,56 14,55 17,57 19,60 17,62 19,63','-8,31 -6,35 0,36 10,37 11,34 16,32 20,32 24,31','13,38 15,38 15,37 12,38','9,43 10,41 9,39 8,41','28,41 28,43 30,46 33,46 34,44 37,45 40,43 42,42 39,41 35,42 32,42'
]],
[123,148,30,46,'Japan und Ostasien',['123,46 129,46 131,42 129,40 130,36 128,35 126,35 126,38 123,40','130,34 135,35 139,37 140,41 141,40 141,36 140,35 138,34 136,33 135,34 133,34 131,33','140,42 142,45 145,43 143,42 141,43 140,41','130,33 132,33 131,31 130,32','132,33 134,34 134,33 133,32']],
[-89,-65,31,47,'Ostküste der USA',['-89,47 -66,47 -68,44 -71,42 -70,41 -74,40.5 -75,39 -76,38 -76,36 -75.5,35 -78,34 -81,31 -89,31']]];

const trench='170 94 185 116 178 140 178 162 185 182 180 201 185 219 193 225 214 223 236 215 255 220 282 222 311 221 326 207 340 226 345 252 350 267 359 269 400 278 423 294 418 331 423 365 428 395';
const jan='170 94 190 116 178 140 180 162 199 176 199 189 211 203 226 209 236 212 247 214 265 218 283 219 310 219 327 210 340 226 345 252 350 267 359 269 400 278 423 294 418 331 423 365 428 395';
const cut=[
['Aug. 1914','Der Weg durch Belgien','Deutsche Truppen überschreiten die belgische Grenze. Bei Lüttich beginnt der Vormarsch nach Westen.','Die Autoren erklären den Einmarsch aus der deutschen Planung. Welche Rolle spielt Belgiens Neutralität?',78,'Belgium',337,119,'355 108 337 119 346 129 362 133 361 161 353 182 355 201 363 219 370 225 365 249 393 261 411 269 426 267 450 281 438 302 427 323 415 367 428 395'],
['Sept. 1914','Vor Paris','An der Marne stoppen französische und britische Truppen den deutschen Vormarsch. Die deutschen Verbände ziehen sich zur Aisne zurück.','Betrachte den Abstand zu Paris. Warum beginnen die Autoren ihre Schilderung mit der Gefahr für die Hauptstadt?',81,'Marne',214,274,'181 268 207 274 233 281 252 288 267 277 291 268 310 260 321 243 333 236 348 247 365 256 390 265 418 280 433 306 422 334 422 365 428 395'],
['Ende 1914','Bis zur Nordsee','Beide Seiten versuchen, einander im Norden zu umgehen. Im Herbst erstarrt die Front von der belgischen Küste bis zur Schweiz.','Auf S. 82 wechselt der Maßstab. Nach den Kämpfen in Flandern ziehen die Autoren eine Bilanz für das ganze Jahr.',82,'Flanders',180,106,trench],
['1915','Kaum Bewegung','Auch nach mehreren Offensiven bleibt der Verlauf der Front im Westen weitgehend stabil. Der Film lässt die Linie hier bewusst fast stillstehen.','Das Kapitel beginnt mit dem Wort „deadlock“. Was sagt ein unveränderter Strich über die Menschen in den Gräben aus?',95,'deadlock',182,110,trench.replace('185 116','180 116')],
['1916','Verdun und die Somme','Im Februar beginnt der deutsche Angriff auf Verdun. Ab Juli greifen britische und französische Truppen an der Somme an. Die Geländegewinne bleiben begrenzt.','Auf S. 108 stehen Verdun und die Somme auf derselben Seite. Was vermittelt die Sprache, das der Karte fehlt?',108,'Somme',328,261,trench.replace('185 182 180 201','195 182 194 201').replace('326 207 340 226','324 224 335 232')],
['März 1917','Eine kürzere Front','Deutsche Truppen räumen den Frontbogen bei Noyon und ziehen sich auf die Siegfriedstellung zurück. Die Linie zwischen Arras und Soissons wird kürzer.','Das Buch nennt die Stellung „Hindenburg line“. Welche Erklärung gibt es für den Rückzug?',118,'Hindenburg',202,213,jan.replace('190 116','181 116')],
['1. Jan. 1918','Der erste Kartenstand','Die durchgezogene Linie der Buchkarte zeigt die Lage zum Jahresbeginn. Merke dir den Abstand der Front zu Amiens und Paris.','Warum beginnt der Vergleich auf S. 145 erst im Januar? Der Rückzug von 1917 ist auf der gedruckten Karte nicht zu sehen.',145,'July',150,189,jan],
['18. Juli 1918','Drei Frontbögen','Seit März sind deutsche Truppen in Flandern, an der Somme und bis an die Marne vorgedrungen. Am 18. Juli beginnt die alliierte Gegenoffensive an der Marne.','Die Autoren sprechen von drei Keilen. Im Film ist der Januarstand jetzt gestrichelt, damit der Juli im Vordergrund steht.',145,'wedges',213,275,'170 94 179 110 157 125 178 145 185 166 157 185 160 207 177 218 202 223 210 251 210 271 224 277 248 258 251 234 267 228 284 219 310 219 327 210 340 226 345 252 350 267 359 269 400 278 423 294 418 331 423 365 428 395'],
['11. Nov. 1918','Die Front am Ende','Seit dem Sommer drängen die Alliierten die deutschen Truppen zurück. Bei Compiègne wird der Waffenstillstand unterzeichnet. Die Kämpfe an der Westfront enden.','Die Karte im Buch endet im Juli. Lies auf S. 151 nach, wie die Autoren den Waffenstillstand vier Monate später bewerten.',151,'virtually',177,231,'222 81 231 102 241 126 243 146 259 157 276 166 292 173 305 184 310 197 325 210 344 219 356 229 363 242 368 253 400 278 423 294 418 331 423 365 428 395']
];

const base=`<svg id="frontMap" viewBox="0 0 600 422" role="img" aria-label="Westfront zwischen Nordsee und Schweiz">
<defs><pattern id="at-sea" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7 7 0" stroke="#698695" opacity=".19"/></pattern>
<pattern id="at-dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#534d38" opacity=".18"/></pattern></defs>
<path fill="#f2e4bf" d="M0 0H600V422H0Z"/>
<path fill="#b7cfd5" d="M0 0H319L304 46 263 70 216 85 175 99 122 107 104 131 103 170 76 189 0 216Z"/>
<path fill="#e3c2a9" d="M311 0H600V422H446L421 374 420 340 402 317 359 295 363 278 350 255 355 235 365 214 362 186 367 166 352 131 367 96 352 68Z"/>
<g stroke="#53483c" stroke-width="1.25" stroke-linejoin="round">
<path fill="#b2cbb8" d="M0 0H86L92 66 44 85 0 89Z"/>
<path fill="#b2cbb8" d="M0 216L76 189 103 170 104 131 122 107 160 102 163 118 182 117 194 111 203 129 214 146 236 149 250 161 256 178 280 169 296 176 299 161 309 182 332 196 350 220 363 218 371 225 365 250 392 262 407 270 426 267 450 281 438 302 427 323 415 367 428 398 446 389 433 398 442 422H0Z"/>
<path fill="#f3d996" d="M160 102L216 85 263 70 282 78 305 58 328 73 351 65 360 92 348 116 366 128 367 166 354 183 355 198 365 214 363 218 350 220 332 196 309 182 299 161 296 176 280 169 256 178 250 161 236 149 214 146 203 129 185 131 163 118Z"/>
<path fill="#e1dec9" d="M263 70L278 50 259 48 294 41 277 32 300 24 312 0H408L398 42 376 47 381 76 364 106 375 123 348 116 360 92 351 65 328 73 305 58 282 78Z"/>
<path fill="#e1dec9" d="M367 166L383 186 391 205 379 219 363 218 365 214 355 198 354 183Z"/>
<path fill="#e1dec9" d="M442 422L433 398 446 389 462 405 481 403 494 392 510 399 543 388 572 393 600 378V422Z"/>
</g>
<path fill="url(#at-dots)" d="M0 0H600V422H0Z"/>
<path fill="url(#at-sea)" d="M0 89L44 85 92 66 86 0H312L300 24 277 32 294 41 259 48 278 50 263 70 216 85 175 99 122 107 104 131 103 170 76 189 0 216Z"/>
<g fill="none" stroke="#628d9d" stroke-width="2" opacity=".85">
<path d="M0 234Q82 209 80 248T136 277L149 292 160 279 175 285Q206 305 178 324T236 378"/>
<path d="M152 288Q173 300 204 274T269 277L306 300 311 346"/>
<path d="M77 189Q100 206 145 189T202 196L231 185"/>
<path d="M380 56L361 98Q345 115 320 125T298 162L297 181 287 191Q337 211 328 256T354 314L352 375"/>
<path d="M513 397Q473 385 468 343T492 282L517 243 495 216 470 181Q499 160 455 119L419 89 411 49 383 19 338 18 305 10"/>
</g>
<g fill="#363828" font-size="16" letter-spacing="1.5"><text x="21" y="46">GB</text><text x="310" y="39">NL</text><text x="238" y="133">BELGIEN</text><text x="432" y="61">DEUTSCHES</text><text x="459" y="80">REICH</text><text x="55" y="367">FRANKREICH</text><text x="491" y="418">SCHWEIZ</text></g>
<g fill="#214853" font-size="17" font-style="italic"><text x="134" y="56">Nordsee</text><text x="194" y="300">Marne</text><text x="90" y="183">Somme</text><text x="505" y="309">Rhein</text></g>
`;
events.sort((a,b)=>a[0].localeCompare(b[0]));
const cities=[[149,285,'Paris',-9,6],[150,189,'Amiens',-8,20],[271,99,'Brüssel',-8,5],[337,119,'Lüttich',17,12],[328,261,'Verdun',-10,15],[374,260,'Metz',10,-9],[268,232,'Reims',7,17],[193,122,'Lille',6,28],[464,308,'Straßburg',9,4],[418,94,'Köln',9,5],[179,231,'Compiègne',-10,17]];
const css=`
#chrono{margin:0 auto 4rem;max-width:1220px;color:var(--ink);font:1rem/1.5 system-ui}
#chrono h1,#chrono h2{font-family:Georgia,serif;font-weight:400;line-height:1.04;letter-spacing:-.04em;margin:.4em 0}
#chrono h1{font-size:clamp(2.4rem,5vw,5rem)}
#chrono h2{font-size:clamp(1.7rem,3vw,2.7rem)}
#chrono .atRow{display:flex;align-items:center;gap:.45rem;flex-wrap:wrap}
#chrono button,#chrono select{padding:.5rem .85rem;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:1.6rem;cursor:pointer;min-height:44px;font:inherit;font-size:.92rem;max-width:100%}
#chrono button:is([aria-pressed=true],:hover){color:var(--paper);background:var(--ink)}
#chrono input{flex:1;min-width:72px;width:100%;accent-color:var(--red);cursor:pointer;height:44px}
#chrono .atCols{display:grid;grid-template-columns:1.4fr 1fr;gap:4%;border-block:1px solid var(--line);padding:1.6rem 0;margin:1.4rem 0}
#chrono .atCols>*{min-width:0}
#chrono svg{display:block;width:100%;height:auto}
#chrono p{font-size:1.03rem;line-height:1.55;margin:.8rem 0}
#chrono small{font:600 .77rem/1.5 system-ui;color:var(--red);text-transform:uppercase;letter-spacing:.1em}
#chrono .atNote{color:var(--muted);font: .9rem/1.5 system-ui}
#chrono summary{cursor:pointer;padding:.6rem 0}
#chrono details{border-top:1px solid var(--line);margin-top:.8rem}
#chrono .atLegend{font-size:.87rem;color:var(--muted);margin:.55rem 0}
#chrono .atLegend i{display:inline-block;width:25px;border-top:3px solid #bb4a31;vertical-align:middle;margin-right:.35rem}
#chrono .atLegend i+i{margin-left:1rem;border-top:2px dashed currentColor}
#chrono select{flex:1;min-width:0}
#chrono .atBrush{animation:mapInk .9s ease-out}
@keyframes mapInk{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@media(max-width:780px){#chrono .atCols{grid-template-columns:100%;gap:1.2rem;padding:1rem 0}#chrono button{padding:.5rem .65rem}}
@media(prefers-reduced-motion:reduce){#chrono .atBrush{animation:none}}
html[data-still] #chrono .atBrush{animation:none}
@media print{#chrono .atRow{display:none}#chrono .atCols{display:block}}
`;
const date=e=>new Date(e[0]+'T00:00:00Z').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
function map(e){
 const [x,y]=e[2].split(',').map(Number),i=x< -20?2:x>60?1:0;
 const [west,east,south,north,label,shapes]=regions[i];
 const project=([lon,lat])=>[(lon-west)*600/(east-west),(north-lat)*390/(north-south)];
 const [px,py]=project([x,y]);
 const land=shapes.map((s,k)=>'<polygon '+(i===0&&k===7?'fill="#c6d9d9"':'')+' points="'+s.split(' ').map(v=>project(v.split(',')).join(',')).join(' ')+'"/>').join('');
 const dots=events.map((item,k)=>{
 const [u,v]=item[2].split(',').map(Number);
 if(u<=west||u>=east||v<=south||v>=north)return '';
 const [cx,cy]=project([u,v]);
 return `<circle cx="${cx}" cy="${cy}" r="5" fill="#364d49" stroke="#fff" data-at="${k}" style="cursor:pointer"><title>${item[1]} · ${date(item)}</title></circle>`
 }).join('');
 const tx=Math.max(95,Math.min(505,px)),ty=py>64?py-42:py+42;
 return `<svg role="img" aria-label="${e[1]} in der Region ${label}" viewBox="0 0 600 390">
 <defs><pattern id="atgrid" width="50" height="39" patternUnits="userSpaceOnUse"><path d="M0 39V0H50" stroke="#4d6c68" fill="none" opacity=".35"/></pattern></defs>
 <rect width="600" height="390" fill="#c6d9d9"/><g fill="#f1e4c8" stroke="#958870" stroke-width="1.2">${land}</g>
 <rect width="600" height="390" fill="url(#atgrid)"/>${dots}
 <g pointer-events="none"><path d="M${px} ${py}L${tx} ${ty}" stroke="#983824" stroke-width="2"/><circle cx="${px}" cy="${py}" r="17" stroke="#983824" stroke-width="2" fill="#98382433"/><circle cx="${px}" cy="${py}" r="8" fill="#983824" stroke="white" stroke-width="2"/>
 <rect x="${tx-87}" y="${ty-18}" width="174" height="36" rx="3" fill="#813724"/>
 <text x="${tx}" y="${ty+7}" font-size="22" font-family="Georgia,serif" text-anchor="middle" fill="#fff">${e[1]}</text></g></svg>
 <div class="atLegend">${label} · Bezugsorte ohne Staatsgrenzen</div>`
}
function front(e,n){
 return base+`<g stroke-linecap="round" stroke-linejoin="round" fill="none">
 ${n?'<polyline points="'+cut[n-1][8]+'" stroke="#433629" stroke-dasharray="4 7" stroke-width="3"/>':''}
 <polyline class="atBrush" stroke="#a12f1a" stroke-width="5" pathLength="1" stroke-dasharray="1" points="${e[8]}"/></g>
 <g fill="#212520" font-size="17" font-family="Georgia,serif">${cities.map(([x,y,t,a,b])=>`<circle cx="${x}" cy="${y}" r="3.7"/><text x="${x+a}" y="${y+b}" text-anchor="${a<0?'end':'start'}" style="paint-order:stroke;stroke:#f9edda;stroke-width:3px">${t}</text>`).join('')}</g>
 <circle cx="${e[6]}" cy="${e[7]}" r="13" fill="#b0342022" stroke="#99301f" stroke-width="2"/></svg>
 <div class="atLegend"><i></i>Skizzierte Front ${n?'<i></i>Vorige Szene':''}</div>`
}
let film=false,n=0,timer=null,box;
const list=()=>film?cut:events;
const field=id=>box.querySelector('[data-slot="'+id+'"]');
const slug=()=>film?'front-'+(n+1):events[n][0];
function view(id=''){
 cleanup();
 film=/^front-[1-9]$/.test(id);
 n=film?+id.slice(-1)-1:Math.max(0,events.findIndex(e=>e[0]===id));
 return `<section id="chrono"><style>${css}</style><small>Historischer Atlas · 1914 – 1918</small>
 <h1>Der Krieg in Bewegung</h1>
 <div class="atRow"><button data-slot="overview">17 Stationen</button><button data-slot="west">Westfront · 9 Szenen</button></div>
 <div class="atCols"><div>
 <div data-slot="graphic"></div>
 <div class="atRow"><button data-slot="play">▶ Abspielen</button><input data-slot="seek" type="range" min="0" aria-label="Zeitregler"><span data-slot="count"></span></div>
 <div class="atRow"><button aria-label="Zurück im Atlas" data-slot="prev">←</button><select data-slot="pick" aria-label="Liste der Ereignisse"></select><button aria-label="Weiter im Atlas" data-slot="next">→</button></div>
 </div><div data-slot="story" aria-live="polite"></div></div>
 <p class="atNote">Auswahl nach dem US-Schulbuch. Die Daten folgen der Chronik, bei längeren Ereignissen meist ihrem Anfang. Eine Szene dauert acht Sekunden. Die Punkte bezeichnen auch politische Zentren wie Petrograd bei der Abdankung. Preußen war ein Teilstaat des Deutschen Reichs. Die Westkarte zeigt die Reichsgrenze und lässt Binnengrenzen weg.</p>
 <details><summary>Karten lesen und nachprüfen</summary>
 <p>Eigene schematische Zeichnungen aus der ersten Projektfassung. Übersicht mit vereinfachten Küsten und angenäherten Orten. Bei räumlich nahen Ereignissen können Punkte übereinanderliegen. Über die Liste unter der Karte ist jede Station erreichbar.</p>
 <p>Die Flächen der Westkarte orientieren sich am politischen Raum vor Kriegsbeginn 1914. Ausgangspunkt sind die Buchkarte auf S. 145 und die dort gegenübergestellten Frontstände vom 1. Januar und 18. Juli 1918. Alle Linien sind Annäherungen. Die übrigen sieben Fronten veranschaulichen die Erzählung und bedürfen noch des Abgleichs mit datierten Karten. Der Zeichenverlauf ist keine rekonstruierte Marschrichtung. Der Ring markiert einen Bezugsort.</p>
 <p>McKinley, Coulomb und Gerson, <i>A School History of the Great War</i>, Copyright 1918, Kap. VII–XII und Chronik S. 181–189. Diese übernimmt Material aus der <i>War Cyclopedia</i>. Zur Einordnung siehe Jonathan Krause, <a href="https://encyclopedia.1914-1918-online.net/article/western-front/" target="_blank" rel="noopener">Western Front ↗</a>. Die Atlastexte sind eigene Zusammenfassungen und Lesefragen.</p></details>
 </section>`
}
function draw(sync=true){
 const e=list()[n],page=film?e[4]:e[3];
 field('graphic').innerHTML=film?front(e,n):map(e);
 field('seek').value=field('pick').value=n;
 field('seek').setAttribute('aria-valuetext',field('pick').selectedOptions[0].textContent);
 field('count').textContent=(n+1)+' / '+list().length;
 const key=film?(n===8?'v1':'t93'):n<3?'b5':n===16?'v1':'t93';
 field('story').innerHTML=`<small>${film?e[0]:date(e)+' · '+e[1]}</small>
 <h2>${film?e[1]:e[5]}</h2><p>${film?e[2]:e[6]}</p>
 <small>Im Schulbuch · S. ${page}</small><p>${film?e[3]:e[7]}</p>
 <a href="#stelle/${key}">${{b5:'Vorgeschichte · Bericht vom 5. Juli',v1:'Artikel I des Waffenstillstands',t93:'Perspektivwechsel · Alltag im Lazarett'}[key]} →</a>
 <details><summary>Fundstelle prüfen</summary><p>Lokale Inhaltsangabe zu <i>A School History of the Great War</i>, S. ${page}${film?'':', und Chronik S. '+e[4]}. ${film?'Die Linie ist eine schematische Interpretation.':'Das Buch erzählt die hier ausgewählten Ereignisse in anderer Reihenfolge. Die Chronik dient zum Gegenlesen.'}</p>
 <a href="https://www.gutenberg.org/cache/epub/17211/pg17211-images.html#Page_${String(page).split('–')[0]}" target="_blank" rel="noopener">Edition bei Project Gutenberg ↗</a>
 ${!film&&e[1]==='Verdun'?'<p><a href="https://www.dhm.de/lemo/kapitel/erster-weltkrieg/kriegsverlauf/verdun-1916" target="_blank" rel="noopener">DHM · Verdun ↗</a></p>':''}</details>`;
 if(sync)history.replaceState(history.state,'','#atlas/'+slug());
}
function reset(sync=true){
 field('overview').setAttribute('aria-pressed',!film);
 field('west').setAttribute('aria-pressed',film);
 field('pick').innerHTML=list().map((e,i)=>'<option value="'+i+'">'+(film?e[0]+' · '+e[1]:date(e)+' · '+e[1])+'</option>').join('');
 field('seek').max=list().length-1;
 draw(sync);
}
function stop(){
 clearInterval(timer);timer=null;
 if(box)field('play').textContent='▶ Abspielen';
}
function cleanup(){stop();box=null}
function mount(){
 box=document.getElementById('chrono');
 if(!box)return;
 function jump(k){stop();n=(k+list().length)%list().length;draw()}
 field('seek').oninput=e=>jump(+e.target.value);
 field('pick').onchange=e=>jump(+e.target.value);
 field('prev').onclick=()=>jump(n-1);
 field('next').onclick=()=>jump(n+1);
 field('graphic').onclick=e=>{if(e.target.hasAttribute('data-at'))jump(+e.target.getAttribute('data-at'))};
 for(const id of ['overview','west'])field(id).onclick=()=>{stop();film=id==='west';n=0;reset()};
 field('play').onclick=()=>{
 if(timer)return stop();
 if(n===list().length-1)jump(0);
 field('play').textContent='Ⅱ Pause';
 timer=setInterval(()=>{
 if(!box?.isConnected||document.hidden)return stop();
 if(n===list().length-1)return stop();
 n++;draw()
 },8000)
 };
 reset(false);
}
return {view,mount,cleanup}
})();
function atlasView(id){return atlasEngine.view(id)}
function atlasMount(){atlasEngine.mount()}
function atlasCleanup(){atlasEngine.cleanup()}

;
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
 if(save&&id!==current){remember();history.pushState({...history.state,back:true},'','#netz/'+(id+1))}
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
;
;(function(){
const plates=['media/scan1.webp','media/scan2.webp']
let item=0,folio=0,scale=1
const labels=['Schulbuch','Rückblick','Tagebuch','Bericht','Abkommen']
const dates=['USA · 1918','London · 1912–14','London · 1918','Berlin · 5. Juli 1914','11. November 1918']
const ids=[[10,3,7,8,8],[3],[7],[3],[8]]
const hints=['Welche Berufe nennen die Verfasser auf dem Titelblatt?','Finde den Stempel zum 13. Dezember 1918. Beweist er, wann das Buch geschrieben wurde?']
const solutions=['McKinley wird als Geschichtsprofessor vorgestellt, Coulomb und Gerson als Schulaufsichtsbeamte in Philadelphia. Damit stellen die Autoren ihre pädagogische Autorität heraus. Was sagt das über ihre Kenntnis diplomatischer Gespräche?','Der Stempel bezieht sich auf dieses Exemplar. Sein Datum liegt nach dem Waffenstillstand. Der gedruckte Copyrightvermerk nennt das Jahr 1918. Beides lässt die Entstehungszeit einzelner Kapitel offen.']
const css=`
#desk{padding:32px 0;--dsans:Arial,sans-serif}
#desk h1{font-size:clamp(38px,5vw,70px);margin:10px 0 24px}
#desk .cabinet{display:grid;grid-template-columns: minmax(155px, .7fr) minmax(0,1.8fr) minmax(240px,1fr);align-items:start;gap:clamp(14px,2vw,32px)}
#desk .cabinet>*{min-width:0}
#desk .folders{display:grid;gap:4px}
#desk button{font:14px/1.35 var(--dsans);min-height:42px;padding:8px 11px;background:transparent;color:inherit;border:1px solid var(--line);border-radius:3px}
#desk button:disabled{opacity:.5;cursor:default}
#desk .folders button{display:flex;align-items:center;text-align:left;gap:15px;min-height:85px;border-color:transparent;border-bottom-color:var(--line)}
#desk button:not(:disabled):hover,#desk button[aria-pressed=true]{border-color:var(--red);background:color-mix(in srgb,var(--red) 10%, transparent)}
#desk .folders b{display:block;font:normal 19px/1.4 Georgia,serif}
#desk .folders small{color:var(--muted);font:12px var(--dsans)}
#desk .mini{width:37px;aspect-ratio:.69;flex:none;display:grid;place-items:center; background:linear-gradient(90deg,#0009,transparent 11%,#0004 14%,transparent 17%),var(--book);box-shadow:1px 2px #d4bc91,2px 6px 9px #0005;color:#f6dfa6;outline:1px solid #e8c5859e;outline-offset:-4px;transform:rotate(-5deg);font:14px Georgia}
#desk .mini.file{color:#663623;outline-color:#7453439e;box-shadow:-3px -3px #ab8655,1px 3px #e2c47e,2px 6px 9px #0005;transform:rotate(5deg)}
#desk .wood{border:1px solid #906743;box-shadow:inset 0 0 0 5px #22140f,inset 0 0 0 6px #9a765c80,inset 0 0 48px #0f0503; background:radial-gradient(ellipse at 42% 25%,#ffb35444,#10090980 80%),repeating-linear-gradient(3deg,#bc8e6512 0 1px,#18090919 2px 3px,transparent 3px 8px),repeating-linear-gradient(-2deg,#17090915 0 2px,#5d332340 5px 13px,transparent 13px 15px),#503325;overflow:auto;overscroll-behavior-x:contain;height:clamp(415px,61vh,640px);position:relative;scrollbar-color:#ae8b62 #301b12}
#desk .tray{min-width:100%;min-height:100%;display:grid;place-items:center;padding:24px;isolation:isolate;width:max-content;perspective:1500px;margin:auto}
#desk .scan{display:block;cursor:zoom-in;max-width:none;box-shadow:1px 1px #715437,3px 3px #d5bd85,7px 8px 7px #130a0780,12px 19px 24px #150705bd}
#desk .slip{position:relative;text-align:left;line-height:1.55;color:#392c22;background:radial-gradient(ellipse,#f6ecd2,#dec79d);padding:10%;box-shadow:1px 1px #836940,3px 3px #e5dfcd,5px 6px #be9863,12px 15px 25px #170b07}
#desk .slip strong{display:block;font:normal 1.4em/1.13 Georgia;margin:.65em 0;letter-spacing:-.03em}
#desk .slip i{display:block;font:normal .77em/1.5 monospace;padding:.8em 0;border-block:1px solid #725f4c55;margin-bottom:1em}
#desk .slip span{font:bold .62em var(--dsans);text-transform:uppercase;letter-spacing:.13em;color:#863c28}
#desk .buttons{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:12px 0;font:14px var(--dsans)}
#desk .buttons button:nth-last-child(3){margin-left:auto}
#desk .notes h2{font-size:clamp(27px,2.4vw,36px);margin:10px 0}
#desk .notes p,#desk .notes details{font:17px/1.5 Georgia,serif;margin:14px 0}
#desk .notes a{display:block;margin:13px 0;line-height:1.4}
#desk .notes .primary{text-align:center}
#desk .notes .meta,#desk .credit{font:14px/1.5 var(--dsans);color:var(--muted)}
#desk .notes details{padding:12px 0}
#desk .credit{max-width:76ch}
@keyframes archiveReveal{from{opacity:.2;transform:rotateY(-27deg)}to{opacity:1;transform:rotateY(0)}}
@media(prefers-reduced-motion:no-preference){html:not([data-still]) #desk .tray>*{animation:archiveReveal .42s ease-out;transform-origin:left}}
@media(max-width:1020px){
#desk .cabinet{grid-template-columns:1.4fr 1fr}
#desk .folders{grid-column:1/-1;grid-template-columns:repeat(5,1fr)}
#desk .folders button{gap:7px;flex-direction:column;text-align:center;padding:5px}
#desk .folders small{display:none}
#desk .folders b{font-size:16px}
}
@media(max-width:720px){
#desk .cabinet{grid-template-columns:100%}
#desk .folders{grid-template-columns:repeat(3,minmax(0,1fr))}
#desk .folders b{font:13px var(--dsans)}
#desk .folders button{min-height:unset;padding:7px 0}
#desk .mini{width:26px;font-size:11px}
#desk .wood{height:clamp(340px,51vh,480px)}
#desk .buttons button{padding:6px 9px}
}
`
const papers=()=>DATA.passages.filter(p=>p.source===DATA.sources[item].id)
const scans=()=>item===0?2:0
const pad=n=>String(n).padStart(2,'0')
function list(){
 return DATA.sources.map((s,i)=>`<button data-index="${i}" aria-label="${labels[i]} · ${s.title}" aria-pressed="${item===i}"><span class="mini ${i>2?'file':''}" aria-hidden="true" style="--book:${['#9b462e','#315154','#603e49','#c5a677','#e3c9a1'][i]}">${pad(i+1)}</span><span><b>${labels[i]}</b><small>${dates[i]}</small></span></button>`).join('')
}
function read(){
 const book=DATA.sources[item],offset=folio-scans(),p=papers()[offset],n=p?DATA.notes[p.id]:null
 const c=ids[item][Math.max(0,offset)],related=DATA.chapters?.find(e=>Number(e.id)===c)
 const other=p&&DATA.paths.find(x=>x.passages.includes(p.id))?.passages.find(id=>DATA.passages.find(y=>y.id===id)?.source!==book.id)
 const count=papers().length+scans()
 const point=p?'Lesekarte · eigene Zusammenfassung':folio?'Originalscan · Rückseite':'Originalscan · Titelblatt'
 const plate=p?`<div class="slip"><span>Lesekarte · eigene Zusammenfassung</span><strong>${book.title}</strong><i>${p.locator}</i>${p.summary}</div>`:`<img class="scan" alt="${folio?'Copyrightvermerk 1918, Stempel vom 13. Dezember 1918':'Titelblatt des US-Schulbuchs mit den drei Verfassern und ihrem beruflichen Hintergrund'}" src="${plates[folio]}">`
 return `<div><div class="wood" aria-label="Dokumentansicht, vergrößerte Seiten mit Pfeiltasten verschieben" tabindex="0"><div class="tray">${plate}</div></div>
 <div class="buttons"><button data-move="-1" aria-label="Vorige Seite" ${!folio?'disabled':''}>←</button><span>${folio+1} / ${count}</span><button data-move="1" aria-label="Nächste Seite" ${folio+1===count?'disabled':''}>→</button>
 <button data-zoom="-1" aria-label="Verkleinern">−</button><button data-zoom="0" aria-label="Seite einpassen">${scale*100}%</button><button data-zoom="1" aria-label="Vergrößern">+</button></div></div>
 <div class="notes"><div aria-live="polite" class="tag">${point}</div><h2>${book.title}</h2><p class="meta">${book.creator} · ${book.edition}</p>
 <p>${n?n.question:hints[folio]}</p><details><summary>${n?'Lesart und Grenzen':'Spuren untersuchen'}</summary>${n?`<p>${n.reading}</p><p>${book.limit}</p>`:`<p>${solutions[folio]}</p>`}</details>
 ${p?`<a class="primary" href="#stelle/${p.id}">Stelle vertiefen ↗</a><a href="#vergleich/${p.id}/${other}">Mit einer zweiten Quelle vergleichen →</a>`:`<button data-move="${2-folio}">Zu den Lesekarten →</button>`}
 <a href="#werk/${book.id}">Zum Eintrag im Katalog →</a>
 <a href="#kapitel/${c}">Kapitel ${pad(c)} · ${related?.question||'Zur Leitfrage'} ↗</a></div>`
}
window.archiveView=()=>`<section id="desk"><style>${css}</style><div class="tag">Bibliothek · Drei Bücher und zwei Dokumente</div><h1>Am Lesetisch</h1>
 <div class="cabinet"><div class="folders">${list()}</div><div style="display:contents" id="deskPages">${read()}</div></div>
 <details class="credit"><summary>Original und Gestaltung unterscheiden</summary>
 <p>Die ersten zwei Ansichten des Schulbuchs zeigen Titelblatt und Rückseite. Albert E. McKinley, Charles A. Coulomb, Armand J. Gerson, A School History of the Great War, American Book Company, 1918. Library of Congress, schoolhistoryofg01mcki, <a href="https://tile.loc.gov/storage-services/public/gdcmassbookdig/schoolhistoryofg01mcki/schoolhistoryofg01mcki.pdf#page=5" target="_blank" rel="noopener">PDF-Blätter 5–6 (ca. 60 MB)</a>. Sammlung laut <a href="https://www.loc.gov/collections/selected-digitized-books/about-this-collection/rights-and-access/" target="_blank" rel="noopener">Library of Congress</a> gemeinfrei. Verkleinert und in WebP übertragen. Abruf 15. Dezember 2026.</p>
 <p>Die übrigen Seiten sind redaktionelle Lesekarten mit eigenen deutschen Zusammenfassungen. Einbände, Mappen und Tisch sind grafische Entwürfe. Der jeweilige Katalogeintrag führt zur digitalen Edition.</p></details></section>`
let resize
window.archiveCleanup=()=>{resize?.disconnect()}
window.archiveMount=()=>{
 const el=document.querySelector('#desk'),pages=el.querySelector('#deskPages')
 function fit(){
 const wood=el.querySelector('.wood'),paper=wood.querySelector('.tray>*'),width=Math.min(wood.clientWidth-48,(wood.clientHeight-48)*.629)
 paper.style.width=Math.floor(width*scale)+'px'
 if(paper.classList.contains('slip'))paper.style.fontSize=Math.max(16,width*.058)*scale+'px'
 el.querySelector('[data-zoom="0"]').textContent=scale*100+'%'
 el.querySelector('[data-zoom="-1"]').disabled=scale<=1
 el.querySelector('[data-zoom="1"]').disabled=scale>=3
 }
 el.onclick=e=>{
 const b=e.target.closest('button')
 if(e.target.matches('.scan')){scale=scale>=3?1:scale+1;fit();return}
 if(!b)return
 if(b.hasAttribute('data-zoom')){const dir=+b.dataset.zoom;scale=dir?Math.min(3,Math.max(1,scale+dir*.5)):1;fit();return}
 if(b.hasAttribute('data-index')){
 item=+b.dataset.index;folio=0
 el.querySelectorAll('[data-index]').forEach(x=>x.setAttribute('aria-pressed',x===b))
 }else if(b.hasAttribute('data-move'))folio+=+b.dataset.move
 else return
 scale=1;pages.innerHTML=read();fit()
 if(b.hasAttribute('data-move'))(pages.querySelector(`[data-move="${b.dataset.move}"]:not(:disabled)`)||pages.querySelector('.wood')).focus({preventScroll:true})
 }
 resize=new ResizeObserver(fit);resize.observe(el);fit()
}
})();
;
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
;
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
<h1>Der Erste<br>Weltkrieg</h1>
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
 const routes=['welt/buendnisse','netz','netz','atlas','atlas/front-1','welt','film','atlas/front-9','welt','bibliothek']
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
 })
 }
}
;
const {sources,passages,paths,lex,notes,images,method}=DATA
const $=q=>document.querySelector(q),app=$('#app'),root=document.documentElement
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
