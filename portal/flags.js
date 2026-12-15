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
