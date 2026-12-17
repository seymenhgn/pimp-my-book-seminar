// Cartographic keys are shared by the polygons, the legend and the reading pane.
const atlasInk={
 reich:['Deutsches Reich','#42454b'],oeu:['Österreich-Ungarn','#fffdf1'],ru:['Russland','#e9b64c'],
 osman:['Osmanisches Reich','#60d6ac'],gb:['Großbritannien','#d84542'],fr:['Frankreich','#3678d7'],
 jp:['Japan','#ae487b'],be:['Belgien','#f8db6c'],it:['Italien','#64aa61'],pt:['Portugal','#9972b6'],
 nl:['Niederlande','#e48637'],es:['Spanien','#d39b66'],dk:['Dänemark','#ac7268'],usa:['USA','#557ab0'],cn:['China','#df9161']
}
const atlasNeutrals=['#a69acb','#9ac6a0','#cdac87','#87bcb5','#b8809a','#a7b588','#7ca4bc','#d78a67','#ccc3a3']
const atlasKeys={210:'nl',230:'es',390:'dk'}
const atlasShort={200:'Großbritannien',432:'Franz. Sudan',510:'Dt.-Ostafrika',565:'Dt.-Südwestafrika',625:'Sudan',560:'Südafrika',750:'Britisch-Indien',710:'Republik China',815:'Annam u. a.',930:'Neukaledonien'}
const atlasCities=[
 ['Bar-le-Duc',5.16,48.773],['Souilly',5.287,49.029],['Sainte-Menehould',4.90,49.09],['Saint-Mihiel',5.543,48.889],['Étain',5.64,49.21],['Clermont-en-Argonne',5.07,49.106],['Brieulles',5.18,49.34],['Charny',5.36,49.21],['Étraye',5.37,49.33],['Fresnes-en-Woëvre',5.63,49.10],['Avocourt',5.14,49.21],['Bapaume',2.85,50.104],['Péronne',2.93,49.93],['Albert',2.65,50],['Arras',2.78,50.29],['Douai',3.08,50.37],['Bourlon',3.116,50.176],['Cambrai',3.235,50.176],['Çanakkale',26.41,40.15],['Eceabat',26.36,40.18],['Haifa',34.99,32.82],['Nazareth',35.3,32.7],['Nablus',35.26,32.22],

 ['Lüttich',5.57,50.64],['Namur',4.87,50.47],['Antwerpen',4.4,51.22],['Luxemburg',6.13,49.61],['Lille',3.06,50.63],['Nancy',6.18,48.69],['Sedan',4.94,49.70],['Longwy',5.77,49.52],['Dinant',4.91,50.26],['Bastogne',5.72,50],['Charleroi',4.44,50.41],['Mons',3.95,50.45],['Aachen',6.08,50.78],['Trier',6.64,49.75],['Köln',6.96,50.94],['Frankfurt',8.68,50.11],['München',11.58,48.14],['Hamburg',10,53.55],['Kiel',10.14,54.32],['Breslau',17.03,51.11],['Königsberg',20.5,54.71],['Danzig',18.65,54.35],['Posen',16.93,52.4],['Krakau',19.94,50.06],['Przemyśl',22.77,49.78],['Prag',14.42,50.08],['Budapest',19.04,47.5],['Zagreb',15.98,45.81],['Cetinje',18.92,42.39],['Athen',23.73,37.98],['Niš',21.9,43.32],['Odessa',30.73,46.48],['Kiew',30.52,50.45],['Riga',24.11,56.95],['Wilna',25.28,54.69],['Minsk',27.56,53.9],['Kopenhagen',12.57,55.68],['Stockholm',18.07,59.33],['Kristiania',10.75,59.91],['Helsingfors',24.94,60.17],['Amsterdam',4.9,52.37],['Bern',7.45,46.95],['Madrid',-3.7,40.42],['Marseille',5.37,43.3],['Bordeaux',-.58,44.84],['Dublin',-6.26,53.35],['Liverpool',-2.99,53.41],['Edinburgh',-3.19,55.95],['Portsmouth',-1.09,50.8],
 ['Kairo',31.24,30.04],['Alexandria',29.92,31.2],['Port Said',32.3,31.26],['Suez',32.55,29.97],['Damaskus',36.29,33.51],['Aleppo',37.16,36.2],['Bagdad',44.36,33.31],['Basra',47.78,30.51],['Kut',45.82,32.51],['Mossul',43.13,36.34],['Erzurum',41.27,39.9],['Smyrna',27.14,38.42],['Baku',49.87,40.41],['Tiflis',44.79,41.72],['Teheran',51.39,35.69],['Maskat',58.59,23.61],
 ['Bombay',72.88,19.08],['Kalkutta',88.36,22.57],['Delhi',77.22,28.65],['Singapur',103.85,1.29],['Batavia',106.81,-6.18],['Hongkong',114.17,22.3],['Shanghai',121.47,31.23],['Nanking',118.8,32.06],['Wladiwostok',131.88,43.12],['Port Arthur',121.26,38.81],['Manila',120.98,14.59],['Sydney',151.21,-33.87],['Melbourne',144.96,-37.81],['Wellington',174.78,-41.29],
 ['Algier',3.06,36.75],['Tunis',10.18,36.8],['Tripolis',13.19,32.89],['Dakar',-17.45,14.7],['Lagos',3.38,6.45],['Duala',9.7,4.05],['Khartum',32.56,15.5],['Addis Abeba',38.75,9.03],['Nairobi',36.82,-1.29],['Daressalam',39.28,-6.82],['Tanga',39.1,-5.07],['Windhuk',17.08,-22.56],['Kapstadt',18.42,-33.93],['Pretoria',28.19,-25.75],['Léopoldville',15.31,-4.32],
 ['New York',-74.01,40.71],['Ottawa',-75.7,45.42],['Halifax',-63.57,44.65],['San Francisco',-122.42,37.77],['Mexiko-Stadt',-99.13,19.43],['Buenos Aires',-58.38,-34.6],['Lima',-77.04,-12.05],['Santiago',-70.67,-33.45]
]
const atlasPresets={
 ardennen:[5.47,49.95,6.2,5.6,'Ardennen'],
 arabien:[44,23,26,30,'Arabien'],
 ostasien:[116,35,48,42,'Ostasien'],
 korea:[127.6,38,10,14,'Korea'],
 afrika:[17,3,80,89,'Afrika']
}
function atlasLegend(){
 return Object.entries(atlasInk).map(([k,[name,c]])=>`<span><i style="background:${c}"></i>${name}</span>`).join('')
}
const atlasPlaces=day=>[...atlasAsia.filter(d=>d.from<=day&&d.to>=day),...atlasTerrain]
function siteKey(d){return encodeURIComponent(d.name)}
const imperialKey=r=>geography.profile[r.id]||atlasKeys[r.id]
const chinaStatus=d=>d<'1916-06-06'?'Regierung Yuan Shikais':d<'1917-08-31'?'Regionale Militärmachthaber':'Rivalisierende Regierungen'
const sourceTree='https://github.com/seymenhgn/pimp-my-book-seminar/blob/main/atlas/'
const atlasGuides=()=>'<p class="fine">'+[['Kartenquellen','Kartografie'],['Asia','Arabien und Ostasien'],['Dominionen','Kolonialherrschaft'],['Terrain','Militärgeografie']].map(([key,title])=>external(sourceTree+key+'.md',title)).join(' · ')+'</p>'
function sitePicker(day){
 return choose('sitePicker','Schauplätze und Naturräume',atlasPlaces(day).sort((a,b)=>a.name.localeCompare(b.name,'de')).map(d=>[siteKey(d),d.name+' · '+d.tag]),'','Ort oder Region wählen')
}
function researchPane(d,day){
 return head(d.from?'Herrschaft · '+readable(day):'Militärgeografie · 1914 – 1918',d.name)+
 '<h2>'+d.tag+'</h2><p>'+d.note+'</p><div class="evidence">'+external(d.url,d.source)+'</div>'+
 (d.from?'<p class="fine">Die Marke zeigt einen Bezugsort. Der tatsächliche Einfluss örtlicher Akteure reichte unterschiedlich weit.</p>':'<p class="fine">Der Text bezieht sich auf den genannten Zeitraum. Die Ortsmarken bleiben über alle Kartenstände sichtbar. Die Frontlinien lassen sich im Menü „Fronten“ nach Datum vergleichen.</p>')+
 sitePicker(day)+addLinks([['karte','Kartenansicht und Ebenen'],[d.from?'kapitel/6':'fronten',d.from?'Globaler Krieg':'Frontverläufe vergleichen']])+atlasGuides()
}
