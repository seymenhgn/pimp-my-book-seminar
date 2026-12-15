import {createHash} from 'node:crypto'
import prussia from '../preussen.json'
import fs from 'node:fs'
import corpus from '../../docs/portal-korpus.json'
import baseLex from '../lexikon.json'
import notes from '../reading.json'
import images from '../portraits.json'
export function bundle(){
 const {sources,passages,paths}=corpus
 const load=(name:string)=>JSON.parse(fs.readFileSync(name+'.json','utf8').replace(/^\uFEFF/,''))
 const extra=load('new-people')
 const lex=[...baseLex,...extra]
 const check=(ok:unknown,label:string)=>{if(!ok)throw new Error('Datenprüfung: '+label)}
 const ids=(items:{id:string}[])=>new Set(items.map(i=>i.id))
 const all=[...sources,...passages,...paths,...lex]
 check(ids(all).size===all.length,'Doppelte ID')
 for(const s of sources)check(s.use==='paraphrase-only'&&new URL(s.url).protocol==='https:',s.id)
 for(const p of passages)check(ids(sources).has(p.source)&&p.id in notes,p.id)
 for(const p of paths)check(p.passages.every(id=>ids(passages).has(id))&&p.id in notes,p.id)
 for(const e of lex)check(e.links.every(id=>ids(lex).has(id))&&e.refs.every(id=>ids(passages).has(id))&&e.url.startsWith('https://'),e.id)
 const method=fs.readFileSync('method.html','utf8')
 for(const [id,image] of Object.entries(images))check(['wilhelm','joseph'].includes(id)&&method.includes(id==='wilhelm'?'Kaiser_Wilhelm2':'Franz_Joseph_I')&&image.startsWith('data:image/webp;'),id)
 const approved:Record<string,string>={
   wilhelm:'8e0817e0b05567adacedfccf185f3c4d0cbcee9e995d8209362091c4feb288fb',
   joseph:'e2fbe77be640c8642a724331db6f98c566ad2c8e28ec30cc1e80a407e6ca2d1c',
   prussia:'a9f58a3db743e2059d0efc4b7721f1c8d100a963ddbdac9eecb899029ad9bf0d'
 }
 for(const [id,img] of Object.entries({...images,prussia}))check(createHash('sha256').update(img).digest('hex')===approved[id],id)
 for(const path of paths)for(const topic of path.topics)check(lex.some(x=>x.title===topic),topic)
 const flagTargets=fs.readFileSync('flags.js','utf8').match(/const codes='- ([^']+)'/)?.[1].split(' ')
 check(flagTargets?.length===28&&flagTargets.every(id=>ids(lex).has(id)),'Flaggenziele')
 const json=(name:string,fallback:any=[])=>fs.existsSync(name+'.json')?JSON.parse(fs.readFileSync(name+'.json','utf8').replace(/^\uFEFF/,'')):fallback
 const chapters=json('chapters'), scenes=[...json('scenes0'),...json('scenes1')],faces=[...json('faces'),...load('extra-faces')]
 check(chapters.length===10,'Zehn Fragen')
 for(const c of chapters)check(c.options[c.correct]&&c.terms.every((t:string)=>ids(lex).has(t))&&c.passages.every((p:string)=>ids(passages).has(p)),c.title)
 check(scenes.length===10&&scenes.every((f,i)=>f.id===i+1&&f.url&&f.author&&f.image&&f.license),'Kapitelbilder')
 check(faces.every((f:any)=>f.url&&f.license&&ids(lex).has(f.id)),'Gesichter')
 check(json('film','').startsWith('data:video/webm')&&json('geo',null)&&json('oswald',null),'Film, Karte und Schrift')
 const boundaries=json("boundaries")
 check(boundaries.rows.length===187&&boundaries.rows.every((r:any)=>boundaries.paths[r.path]&&r.from<=r.to),"Gebietsstände")
 const participation=json('participation'),fronts=json('fronts'),arms=json('arms',{}),states=json('states',{})
 for(const id of new Set(flagTargets||[]))check(states[id]?.context&&participation[id]?.[0]&&arms[id]?.image.startsWith('data:image/webp')&&arms[id]?.license&&arms[id]?.url,id)
 check(fronts.length>=14&&fronts.every((f:any)=>f.url.startsWith('https://')&&f.lines.flat().every(([x,y]:number[])=>Math.abs(x)<=180&&Math.abs(y)<85)),'Frontstände')
 const july=json('july')
 check(july.nodes.length===17&&july.nodes.every((n:any)=>n[6].every((id:string)=>ids(lex).has(id))),'Julikrise')
 check(july.edges.every(([a,b,t,text]:any)=>july.nodes[a]&&july.nodes[b]&&july.types[t]&&text),'Verbindungen')
 const events=load('person-events'),docs=load('person-sources')
 const bios:Record<string,any>={}
 for(const e of lex.filter(e=>e.type==='Person')){
 const id=e.id
 if(events[id]){
 const [role,event,other,relationship,chapter,route]=events[id]
 bios[id]={role,event,other,relationship,chapter,route,...docs[id]}
 }else{
 const chapter=({kollwitz:10,curie:7,dubois:6,tagore:6} as Record<string,number>)[id]
 bios[id]={...e,chapter,route:'kapitel/'+chapter}
 }
 const o=bios[id]
 check(o.role&&o.event&&o.reading&&o.document&&o.documentUrl.startsWith('https://')&&o.relationship&&lex.some(p=>p.id===o.other&&p.type==='Person')&&chapters[o.chapter-1],id)
 check(faces.filter(f=>f.id===id&&f.image&&f.credit&&f.date).length===1,id+' Bild')
 }
 return {bios,july,participation,fronts,arms,boundaries,...corpus,lex,notes,images,method,prussia,chapters,faces,scenes,states:json('states',{}),geo:json('geo'),film:json('film',''),font:json('oswald'),ofl:fs.readFileSync('OFL.txt','utf8')}
}

