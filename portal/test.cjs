// node test.cjs http://localhost:4188/
const { chromium } = require('playwright')
const fs = require('node:fs')
const path = require('node:path')
const url = new URL(process.argv[2] || 'http://localhost:4188/')
const output = path.resolve(__dirname, '../portal-screenshots')
const passages = {
  s70: 'Beschluss gegen Serbien', s181: 'Konferenz in Potsdam',
  l33: 'erst später', b5: 'deutscher Unterstützung',
  s169: 'berufliche Perspektive', t93: 'Straßenbahnen',
  s151: 'praktisch gleichbedeutend', s189: 'ohne Einschränkung', v1: 'sechs Stunden'
}
const pages = [
  'start','kapitel',...Array.from({length:10},(_,i)=>'kapitel/'+(i+1)),'welt','netz','personen','medien','film','staaten','lexikon/flaggen','bibliothek', 'werk/schule', 'weg/juli', 'weg/pflege', 'weg/november',
  'vergleich/k6/jerusalem','vergleich/s70/l33', 'vergleich/s169/t93', 'vergleich/s151/v1',
  'lexikon', 'lexikon/wilhelm-ii', 'atlas', 'methode',
  ...Object.keys(passages).map(id => 'stelle/' + id)
]
const failures = new Set()
const frames = p => p.evaluate(() => new Promise(resolve =>
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))

async function run(browser, width) {
  const p = await browser.newPage({
    viewport: {width, height: width < 500 ? 844 : 960},
    locale: 'de-DE', reducedMotion: 'no-preference'
  })
  p.setDefaultTimeout(3500)
  const fail = msg => failures.add(width + ' ' + new URL(p.url()).hash + ' ' + msg)
  p.on('pageerror', err => fail(err.stack || err.message))
  p.on('response', r => { if (r.status() >= 400) fail(r.status() + ' ' + r.url()) })
  const screenshot = name => p.screenshot({path: path.join(output, width + '-' + name + '.png')})
  const jump = async hash => {
    await p.goto(new URL('#' + hash, url).href, {waitUntil:'domcontentloaded'})
    await p.locator('main#app').waitFor()
    await frames(p)
  }
  const keyboardToggle = async id => {
    const control = p.locator('#' + id)
    const state = () => control.evaluate(el => JSON.stringify([
      document.documentElement.className, document.documentElement.dataset,
      el.title, el.getAttribute('aria-label'), el.getAttribute('aria-pressed'),
      getComputedStyle(document.body).backgroundColor
    ]))
    await control.focus()
    const before = await state()
    await p.keyboard.press('Enter')
    await frames(p)
    if (before === await state()) fail('Enter ohne Statuswechsel bei #' + id)
    if (id === 'theme') await screenshot('theme')
    await control.press('Space')
    await frames(p)
  }
  try {
    for (const hash of pages) {
      await jump(hash)
      const { overflow, content } = await p.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        content: document.body.innerText.replace(/\s+/g,' ')
      }))
      if (overflow > 1) fail('Horizontales Überlaufen um ' + overflow + 'px')
      if (content.includes('\uFFFD') || content.includes('undefined')) fail('Fehler im sichtbaren Text')
      if(hash==='vergleich/k6/jerusalem'){if(!content.includes('Turjman')||!content.includes('Singh'))fail('Jerusalem fehlt')}
      else if (/^(stelle|vergleich)\//.test(hash)) {
        for (const id of hash.split('/').slice(1)) {
          if (!content.includes(passages[id])) fail('Fundstelle fehlt ' + id)
        }
      }
      if (hash === 'lexikon/wilhelm-ii' && !content.includes('Wilhelm II')) fail('Person fehlt')
      if(hash.startsWith('kapitel/')){
        await p.locator('[data-answer]').first().click()
        if(!await p.locator('#feedback').innerText())fail('Kein Feedback')
      }
      if(hash==='film'){
        await p.locator('video').evaluate(el=>el.play())
        await p.waitForFunction(()=>document.querySelector('video').currentTime>.25)
        await p.locator('video').evaluate(el=>el.pause())
      }
      if (['start','welt','personen','bibliothek','netz','kapitel','film','vergleich/s70/l33','atlas','lexikon/wilhelm-ii'].includes(hash)) {
        await screenshot(hash.split('/').at(-1))
      }
    }
    await p.reload()
    await frames(p)
    if (!(await p.locator('#app').innerText()).includes(passages.v1)) fail('Direktaufruf nach Reload')
    await p.emulateMedia({media:'print'})
    if (!await p.locator('#app').isVisible()) fail('Druckansicht leer')
    await p.emulateMedia({media:'screen'})
    await jump('start')
    await p.keyboard.press('Tab')
    if (await p.evaluate(() => document.activeElement === document.body)) fail('Kein Tastaturfokus')
    await keyboardToggle('theme')
    await keyboardToggle('motion')
    const visit = async (target, hash) => {
      await target.first().click()
      await p.waitForURL(u => u.hash === hash)
      await frames(p)
    }
    const panel = p.locator('dialog[open], [role="dialog"]:visible')
    await jump('staaten')
    await visit(p.locator('#wind-link-1'), '#lexikon/reich')
    await visit(panel.locator('a[href="#lexikon/wilhelm-ii"]:visible'), '#lexikon/wilhelm-ii')
    await visit(panel.locator('a[href="#weg/juli"]:visible'), '#weg/juli')
    await visit(p.locator('#app a[href="#stelle/b5"]:visible'), '#stelle/b5')
    if (!(await p.locator('#app').innerText()).includes(passages.b5)) fail('Bericht im Rundgang fehlt')
    await p.goBack()
    await p.waitForURL(u => u.hash === '#weg/juli')
    await frames(p)
    if (!await p.locator('#app a[href="#stelle/b5"]:visible').count()) fail('Rückkehr zur Julikrise')
    await jump('lexikon')
    const person = p.locator('a[href="#lexikon/wilhelm-ii"]:visible').first()
    if (await person.count()) {
      await person.press('Enter')
      await p.waitForURL(u => u.hash === '#lexikon/wilhelm-ii')
      await frames(p)
      if (await p.locator('dialog[open], [role=dialog]:visible').count()) {
        await p.keyboard.press('Escape')
        await p.waitForURL(u => u.hash === '#lexikon')
        await frames(p)
        if (await p.locator('dialog[open], [role=dialog]:visible').count()) fail('Escape schließt nicht')
        if (!await person.evaluate(a => document.activeElement === a)) fail('Fokus nach Escape')
        await person.press('Enter')
        await p.waitForURL(u => u.hash === '#lexikon/wilhelm-ii')
        await frames(p)
      }
      await p.goBack()
      await frames(p)
      if (new URL(p.url()).hash !== '#lexikon') fail('Zurück zum Lexikon fehlgeschlagen')
    } else fail('Wilhelm II. ohne Lexikonlink')
    await p.emulateMedia({reducedMotion:'reduce'})
    await jump('start')
    await p.reload()
    await frames(p)
    const moving = await p.evaluate(() => document.getAnimations()
      .filter(a => a.playState === 'running' && a.effect.getTiming().iterations === Infinity)
      .map(a => a.animationName || a.id || 'Animation'))
    if (moving.length) fail('Daueranimation trotz reduzierter Bewegung ' + moving.join(', '))
    console.log(width + 'px · ' + pages.length + ' Routen geprüft')
  } catch (e) {
    fail(e.message)
  } finally { await p.close() }
}

async function main() {
  fs.mkdirSync(output, {recursive:true})
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'chrome'})
  try {
    for (const width of [1440,390,320,768,1920,2560]) await run(browser, width)
  } finally { await browser.close() }
  console.log('Screenshots', output)
  if (failures.size) {
    console.error([...failures].join('\n'))
    process.exitCode = 1
  }
}
main().catch(e => { console.error(e); process.exitCode = 1 })
