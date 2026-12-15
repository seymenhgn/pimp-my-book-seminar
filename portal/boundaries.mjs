// node boundaries.mjs path/to/CShapes-2.0.geojson
// CShapes 2.0, Schvitz et al. (2022), https://icr.ethz.ch/data/cshapes/
// Transformed geometry and names: CC BY-NC-SA 4.0, see Kartenquellen.md.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const raw=fs.readFileSync(process.argv[2])
if(createHash('sha256').update(raw).digest('hex')!=='384b1ea90b9419f30a858d7ec237c85a22c60d1b35b5f85f215a1204f9989d42')throw Error('Datenversion prüfen')
const date=(p,k)=>[p[k+'year'],p[k+'month'],p[k+'day']].map(n=>String(n).padStart(2,'0')).join('-')
const paths=[],rows=[]
const labels={
2:'Vereinigte Staaten',20:'Kanada',21:'Neufundland',40:'Kuba',42:'Dominikanische Republik',51:'Jamaika',52:'Trinidad und Tobago',70:'Mexiko',80:'Britisch-Honduras',100:'Kolumbien',110:'Britisch-Guayana',115:'Suriname',120:'Französisch-Guayana',140:'Brasilien',145:'Bolivien',160:'Argentinien',
200:'Großbritannien und Irland',210:'Niederlande',211:'Belgien',212:'Luxemburg',220:'Frankreich',225:'Schweiz',230:'Spanien',255:'Deutsches Reich',290:'Polen',300:'Österreich-Ungarn',305:'Österreich',310:'Ungarn',315:'Tschechoslowakei',325:'Italien',339:'Albanien',340:'Serbien',345:'Königreich der Serben, Kroaten und Slowenen',350:'Griechenland',352:'Zypern',355:'Bulgarien',360:'Rumänien',365:'Russland',366:'Estland',367:'Lettland',368:'Litauen',375:'Finnland',380:'Schweden',385:'Norwegen',390:'Dänemark',395:'Island',
402:'Kap Verde',404:'Portugiesisch-Guinea',411:'Spanisch-Guinea',432:'Französischer Sudan (Gebiet Mali)',434:'Dahomey',435:'Mauretanien',437:'Elfenbeinküste',438:'Französisch-Guinea',452:'Goldküste',460:'Togo',481:'Gabun',482:'Ubangi-Schari',483:'Tschad',484:'Französisch-Kongo',490:'Belgisch-Kongo',501:'Britisch-Ostafrika',510:'Deutsch-Ostafrika',511:'Sansibar',521:'Britisch-Somaliland',522:'Französisch-Somaliland',530:'Äthiopien',541:'Mosambik',551:'Nordrhodesien',552:'Südrhodesien',553:'Njassaland',560:'Südafrikanische Union',565:'Deutsch-Südwestafrika',570:'Basutoland',571:'Betschuanaland',572:'Swasiland',580:'Madagaskar',585:'Réunion',600:'Marokko',602:'Spanisch-Marokko',610:'Spanisch-Westafrika',615:'Algerien',616:'Tunesien',620:'Libyen',625:'Anglo-Ägyptischer Sudan',630:'Persien',640:'Osmanisches Reich',651:'Ägypten',678:'Jemen',694:'Katar',696:'Vertragsküste',698:'Oman',713:'Taiwan',740:'Japan',750:'Britisch-Indien',780:'Ceylon',781:'Malediven',800:'Siam',811:'Kambodscha',815:'Annam, Tonkin und Cochinchina',821:'Föderierte Malaiische Staaten',822:'Nichtföderierte Malaiische Staaten',823:'Britisch-Nordborneo',840:'Philippinen',850:'Niederländisch-Indien',860:'Portugiesisch-Timor',900:'Australien',912:'Nordost-Neuguinea',920:'Neuseeland',930:'Neukaledonien und Nebengebiete',940:'Salomonen',950:'Fidschi',960:'Französisch-Polynesien',5200:'Italienisch-Somaliland',7020:'Buchara',7030:'Chiwa',7351:'Süd-Sachalin'}
const project=([x,y])=>[Math.round((180+x)*100),Math.round(18000-18000/Math.PI*Math.asinh(Math.tan(y*Math.PI/180)))]
for(const {properties:p,geometry:g} of JSON.parse(raw).features){
 const from=date(p,'gws'),to=date(p,'gwe')
 if(from>'1918-12-31'||to<'1914-06-28')continue
 let best=0,box,anchor
 const d=(g.type==='Polygon'?[g.coordinates]:g.coordinates).map(poly=>poly.map((ring,i)=>{
 const pts=ring.map(project)
 const xs=pts.map(v=>v[0]),ys=pts.map(v=>v[1])
 const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys)
 if(!i&&(r-l)*(b-t)>best){
 best=(r-l)*(b-t);box=[l,t,r,b]
 // Find an interior label position on a wide chord near the centre.
 let score=-1
 for(let j=1;j<20;j++){
 const y=t+j*(b-t)/20,cut=[]
 for(let a=1;a<pts.length;a++){
 const [x0,y0]=pts[a-1],[x1,y1]=pts[a]
 if((y0>y)!==(y1>y))cut.push(x0+(y-y0)*(x1-x0)/(y1-y0))
 }
 cut.sort((a,b)=>a-b)
 for(let n=1;n<cut.length;n+=2){
 const value=(cut[n]-cut[n-1])*(1-Math.abs(j-10)*.065)
 if(value>score){score=value;anchor=[Math.round((cut[n]+cut[n-1])/2),Math.round(y)]}
 }
 }
 }
 let [x,y]=pts[0],s='M'+x+' '+y+'l'
 for(const [a,b] of pts.slice(1,-1)){
 if(x===a&&y===b)continue
 s+=(a-x)+' '+(b-y)+' ';x=a;y=b
 }
 return s.endsWith('l')?'':s.trim()+'z'
 }).join('')).join('')
 if(!anchor||!d)throw Error(p.cntry_name)
 let path=paths.indexOf(d)
 if(path<0)path=paths.push(d)-1
 rows.push({id:p.gwcode,name:labels[p.gwcode]||p.cntry_name,from,to,path,box,anchor,area:p.area})
}
fs.writeFileSync('boundaries.json',JSON.stringify({credit:'CShapes 2.0 · Schvitz et al. 2022 · https://icr.ethz.ch/data/cshapes/ · Projektion und Bearbeitung 2026 · https://creativecommons.org/licenses/by-nc-sa/4.0/',rows,paths}))
console.log(rows.length,paths.length)
