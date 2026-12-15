const {chromium}=require('playwright'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(require('node:path').resolve('dist/index.html')).href
const {rows}=require('./boundaries.json')
for(let d=new Date('1914-06-28');d<=new Date('1918-12-31');d.setUTCDate(d.getUTCDate()+1)){
 const date=d.toISOString().slice(0,10), ids=rows.filter(r=>r.from<=date&&r.to>=date).map(r=>r.id)
 assert.equal(new Set(ids).size,ids.length,date)
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [1280,390,320,768,1920]){
 const p=await b.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(4000)
 await p.goto(url+'#welt')
 const el=k=>p.locator('[data-w="'+k+'"]'),area=p.locator('#world')
 const shot=k=>area.screenshot({path:'../portal-screenshots/'+width+'-'+k+'.jpg',quality:85})
 await p.locator('[data-code="300"]').waitFor()
 await shot('europa')
 if(width===1280){
 await p.locator('#world svg').click({position:{x:260,y:310}})
 assert.match(await p.locator('.winfo').innerText(),/Frankreich/)
 await el('resume').click()
 for(const [d,n] of [['1914-08-30','Sankt Petersburg'],['1914-08-31','Petrograd'],['1918-03-12','Moskau']]){
 await el('date').fill(d);await el('date').dispatchEvent('change')
 assert.equal(await p.locator('.city[aria-label="'+n+'"]').count(),1)
 }
 await el('sync').click()
 }
 assert.equal(await p.locator('.country').count(),150)
 await el('country').selectOption('300')
 assert.match(await p.locator('.winfo').innerText(),/Österreich-Ungarn/)
 await el('late').click()
 assert.equal(await p.locator('[data-code="300"]').count(),0)
 assert.equal(await p.locator('.country').count(),159)
 await shot('nachher')
 await el('country').selectOption('305')
 await el('early').click()
 assert.equal(await el('country').inputValue(),'')
 await el('sync').click()
 await el('list').selectOption({index:await el('list').locator('option').count()-1})
 assert.equal(await el('date').inputValue(),'1918-11-11')
 await el('date').fill('1917-12-06')
 await el('date').dispatchEvent('change')
 assert.equal(await p.locator('[data-code="375"]').count(),1)
 await p.locator('[data-cam=global]').click()
 await shot('globus')
 for(let j=0;j<6;j++)await el('region').selectOption(String(j))
 await p.locator('[data-layer=edges]').click()
 assert.equal(await el('edges').isVisible(),false)
 await el('country').selectOption('640')
 assert.equal(await el('edges').isVisible(),true)
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
