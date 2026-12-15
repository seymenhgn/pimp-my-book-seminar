const {chromium}=require('playwright'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(require('node:path').resolve('dist/index.html')).href
const fronts=require('./fronts.json'),parties=require('./participation.json')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [1280,390,320,768,1920]){
 const p=await b.newPage({viewport:{width,height:940},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.setDefaultTimeout(3500)
 const open=async hash=>{await p.goto(url+'#'+hash);await p.waitForFunction(h=>location.hash==='#'+h,hash);await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}
 await open('welt/buendnisse')
 const el=k=>p.locator('[data-w="'+k+'"]'),area=p.locator('#world')
 const shot=k=>area.screenshot({path:'../portal-screenshots/'+width+'-'+k+'.jpg',quality:86})
 const fill=c=>p.locator('[data-code="'+c+'"]').getAttribute('fill')
 const check=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 assert.equal(await fill(325),'#a84e38')
 await shot('bund')
 for(const [d,c,col] of [['1914-08-04',325,'#47575b'],['1915-05-23',325,'#326e95'],['1917-04-06',2,'#326e95'],['1918-03-03',365,'#47575b'],['1918-05-07',360,'#47575b'],['1918-11-10',360,'#326e95'],['1918-11-11',255,'#47575b']]){
 await el('moment').selectOption(d)
 assert.equal(await fill(c),col)
 await check()
 }
 await p.locator('[data-layer=fronts]').click()
 for(let i=0;i<fronts.length;i++){
 await el('frontChoice').selectOption(String(i))
 assert.equal(await el('date').inputValue(),fronts[i].date)
 assert.ok(await el('lines').locator('path').count()>=2)
 if(i===9){
 await el('previousLine').click()
 assert.equal(await el('lines').locator('path').count(),4)
 await shot('front')
 }
 await check()
 }
 await el('early').click()
 assert.equal(await el('lines').locator('path').count(),0)
 for(const id of (width===1280||width===320?Object.keys(parties):['reich','oeu','siam'])){
 await open('lexikon/'+id)
 const modal=p.locator('dialog[open]')
 await modal.locator('.heraldry img').waitFor()
 await modal.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(x=>x.decode())))
 assert.ok(await modal.locator('.stateFlags svg').count()>0)
 assert.ok(await modal.evaluate(e=>e.scrollWidth<=e.clientWidth+1),id+' overflow')
 if(id==='reich')await p.screenshot({path:'../portal-screenshots/'+width+'-profil.jpg'})
 }
 await p.locator('dialog a[href^="#welt/staat-"]').click()
 await p.locator('.country.selected').waitFor()
 assert.deepEqual(errors,[])
 console.log(width,'OK')
 await p.close()
 }
 }finally{await b.close()}
})()
