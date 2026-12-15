const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/dist/index.html').href
const {nodes,edges}=require('./july.json')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{for(const width of [1280,390,320,768,998,1920]){
const p=await b.newPage({viewport:{width,height:925},reducedMotion:'reduce'})
p.setDefaultTimeout(2800)
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
await p.goto(url+'#netz')
const nn=p.locator('#nn'),btn=a=>nn.locator('[data-act="'+a+'"]').first()
await nn.locator('.dot:visible').first().waitFor()
await p.waitForTimeout(100)
await nn.screenshot({path:'../portal-screenshots/'+width+'-netz-neu.jpg',quality:88})
assert.equal(await nn.locator('.dot:visible').count(),5)
assert.equal(await nn.locator('.disc:empty').count(),0)
if(width===1280){
 await nn.locator('.threads g[data-edge]').first().click()
 await nn.locator('.why button').waitFor()
 await btn('plus').click();await btn('reset').click()
 await btn('full').click()
 await p.waitForFunction(()=>!!document.fullscreenElement)
 await nn.locator('.fullExit').click()
 await p.waitForFunction(()=>!document.fullscreenElement)
}
await btn('overview').click()
assert.equal(await nn.locator('.dot:visible').count(),nodes.length)
await btn('overview').click()
if(await nn.locator('.why button').isVisible())await nn.locator('.relations button[aria-pressed=true]').click()
await nn.locator('.relations button').first().click()
await nn.locator('.why button').click()
await p.goBack()
await nn.locator('.dot[data-node="0"][aria-pressed=true]').waitFor()
for(const f of await nn.locator('[data-filter]').all())await f.click()
await btn('clear').click()
for(const i of nodes.keys()){
 await nn.locator('select').selectOption(String(i))
 assert.equal(await nn.locator('.nside h2').innerText(),nodes[i][1])
 assert.equal(await nn.locator('.dot:visible').count(),1+edges.filter(e=>e[0]===i||e[1]===i).length)
 if(width===1280){
 for(const [j,e] of edges.entries()){
  if(e[0]!==i)continue
  const edge=nn.locator('.relations button[data-edge="'+j+'"]')
  await edge.click()
  assert.equal(await nn.locator('.why p').textContent(),e[3])
  assert.equal(await nn.locator('.why button').getAttribute('data-follow'),String(e[1]))
 }
}
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
}
assert.deepEqual(errors,[])
console.log(width,'ok')
await p.close()
}}finally{await b.close()}})()
