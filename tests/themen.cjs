const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.join(__dirname,'../atlas')
const files=['asia','logistics','forces','occupations','naval','regions','battles']
const source=files.map(n=>fs.readFileSync(path.join(root,n+'.js'),'utf8')).join('\n;')
const groups=vm.runInNewContext(source+';({logistik:wwLogistics,verbaende:wwForces,besatzung:wwOccupations,see:wwNaval,herrschaft:wwRegions,schlachten:wwBattles})')
for(const [key,items] of Object.entries(groups)){
 const ids=new Set()
 for(const d of items){
  assert.match(d.id,/^[a-z0-9-]+$/)
  assert.ok(!ids.has(d.id),d.id);ids.add(d.id)
  assert.ok(d.name&&d.note&&d.source&&d.kind,d.id)
  assert.ok(d.from>= '1914-06-28'&&d.to<='1918-12-31'&&d.from<=d.to,d.id)
  for(const ds of [d.from,d.to])assert.equal(new Date(ds).toISOString().slice(0,10),ds)
  assert.equal(new URL(d.url).protocol,'https:')
  if(d.group)for(const e of items.filter(e=>e.group===d.group&&e!==d))assert.ok(e.from>d.to||e.to<d.from,e.id)
  for(const [lon,lat] of [[d.lon,d.lat],...(d.areas||[]).flat(),...(d.lines||[]).flat(),...(d.places||[])]){
   assert.ok(Math.abs(lon)<=180&&Math.abs(lat)<=85,d.id)
  }
  for(const [day] of d.stages||[])assert.ok(d.from<=day&&d.to>=day,d.id)
  if(key==='schlachten')assert.ok(d.aim&&d.loss&&d.critique&&d.places.length>=3,d.id)
 }
 console.log(key,items.length)
}
if(process.argv[2]==='--data')process.exit(0)
const {chromium}=require('playwright')
const url=process.argv[2]||require('node:url').pathToFileURL(path.join(root,'index.html')).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [1012,390,1440,320]){
  const errors=[]
  const p=await b.newPage({viewport:{width,height:width>600?910:844},reducedMotion:'reduce'})
  p.setDefaultTimeout(5500)
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
  p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  await p.goto(url)
  await p.click('#openStudies')
  assert.equal(await p.locator('.studyMenu a').count(),6)
  const open=async hash=>{await p.goto(url+'#thema/'+hash);await p.waitForFunction(h=>location.hash==='#thema/'+h&&!!document.querySelector('.studyTitle'),hash)}
  for(const [key,list] of Object.entries(groups)){
   await open(key)
   const select=p.locator('[data-study-input=entry]')
   assert.equal(await select.locator('option').count(),list.length)
   const examples=width===1012?list:[list[0],list.at(-1)]
   for(const d of examples){
    await select.selectOption(d.id)
    assert.equal(await p.locator('.studyTitle h2').innerText(),d.name)
    assert.equal(await p.locator('[data-study-input=date]').inputValue(),d.from)
    assert.ok(await p.locator('#studyMap circle').count())
    assert.equal(await p.locator('.study .evidence a').first().getAttribute('href'),d.url)
    assert.ok(await p.locator('#app').evaluate(e=>e.scrollWidth<=e.clientWidth+1),d.id+' overflow')
   }
  }
  await open('besatzung/bruessel-verwaltung')
  await p.locator('[data-study-input=date]').fill('1914-11-05')
  await p.locator('[data-study-input=date]').dispatchEvent('change')
  assert.match(await p.locator('.studyTitle h2').innerText(),/Hinterland/)
  await p.click('[data-study=compare]')
  await p.waitForSelector('.priorOutline',{state:'attached'})
  await p.click('[data-study=compare]')
  await p.waitForSelector('.priorOutline',{state:'detached'})
  await open('schlachten/verdun')
  await p.locator('.overlay summary').click()
  await p.locator('[data-study=layer-logistik]').click()
  assert.match(p.url(),/logistik$/)
  await p.reload()
  await p.waitForSelector('.extraPin',{state:'attached'})
  assert.equal(await p.locator('[data-study=layer-logistik]').getAttribute('aria-pressed'),'true')
  await p.locator('.otherTopics summary').click()
  await p.locator('.otherTopics a[href*="voie-sacree"]').click()
  assert.match(p.url(),/logistik\/voie-sacree\/1916-02-21\/schlachten$/)
  assert.equal(await p.locator('[data-study=layer-schlachten]').getAttribute('aria-pressed'),'true')
  await open('schlachten/verdun/1916-02-26/logistik+verbaende')
  await p.waitForSelector('.extraPin:visible')
  await p.locator('.study li button').first().click()
  await p.click('#close')
  assert.equal(await p.locator('#studyMap path').count(),0)
  assert.deepEqual(errors,[])
  console.log(width,'OK')
  await p.close()
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
