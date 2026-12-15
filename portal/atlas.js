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

