// Exercise the presenter's real keyboard path. No presentation screenshots.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { resolve } from 'node:path'
import { chromium } from 'playwright-chromium'

const port = 3144
const server = spawn(resolve('node_modules/.bin/slidev'), ['decks/yale-portuguese-2026.md', '--port', String(port)], {stdio:'ignore'})
let browser
try {
  let ready = false
  for (let i=0;i<100;i++) {
    try { if ((await fetch(`http://localhost:${port}/`)).ok) {ready=true;break} } catch {}
    await new Promise(r=>setTimeout(r,200))
  }
  assert(ready, 'Preview server did not start')
  browser = await chromium.launch({headless:true})
  const page = await browser.newPage({viewport:{width:1200,height:675}})
  const errors=[]
  page.on('pageerror',e=>{if(!e.message.includes('Wake Lock'))errors.push(e.message)})
  async function visit(n) {
    await page.goto(`http://localhost:${port}/${n}`,{waitUntil:'networkidle'})
    await page.locator(`[data-slidev-no="${n}"]`).waitFor()
  }
  async function visibleCount(slide,selector) {
    return page.locator(`[data-slidev-no="${slide}"] ${selector}`).evaluateAll(els=>els.filter(el=>{
      for(let a=el;a;a=a.parentElement) {
        const s=getComputedStyle(a)
        if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)<0.99)return false
      }
      return el.getBoundingClientRect().width>0
    }).length)
  }
  async function count(slide,selector,expected) {
    for(let i=0;i<30;i++) {
      if(await visibleCount(slide,selector)===expected)return
      await page.waitForTimeout(50)
    }
    assert.equal(await visibleCount(slide,selector),expected,`Slide ${slide}: visible ${selector}`)
  }
  await visit(2)
  await count(2,'[data-loan]',0)
  await count(2,'[data-loan-answer]',0)
  for(let n=1;n<=12;n++) {
    await page.keyboard.press('ArrowRight')
    await count(2,'[data-loan]',Math.ceil(n/2))
    await count(2,'[data-loan-answer]',Math.floor(n/2))
    assert.equal(new URL(page.url()).pathname,'/2','A word reveal skipped to the next slide')
  }
  await page.keyboard.press('ArrowRight')
  await page.waitForURL('**/3')
  console.log('Six photo cards and six Portuguese answers reveal separately; next key then advances.')
  for(const n of [15,16,17]) {
    await visit(n)
    await count(n,'[data-reading-part]',0)
    const opener=page.locator(`[data-slidev-no="${n}"] .pt-source-open`)
    await opener.click()
    const dialog=page.getByRole('dialog')
    await dialog.waitFor()
    assert(await dialog.locator('img').evaluate(im=>im.complete&&im.naturalWidth>1000),'Full-resolution page failed')
    await page.keyboard.press('ArrowRight')
    await count(n,'[data-reading-part]',0)
    assert.equal(new URL(page.url()).pathname,`/${n}`)
    await page.keyboard.press('Escape')
    await dialog.waitFor({state:'detached'})
    assert(await opener.evaluate(el=>el===document.activeElement),'Focus did not return to page button')
    for(let step=1;step<=3;step++) {
      await page.keyboard.press('ArrowRight')
      await count(n,'[data-reading-part]',step)
    }
    await page.keyboard.press('ArrowLeft')
    await count(n,'[data-reading-part]',2)
    await page.keyboard.press('ArrowRight')
    await count(n,'[data-reading-part]',3)
  }
  console.log('All three Anchieta panels start hidden, reveal in order, reverse correctly, and keep their place through zoom/Esc.')
  assert.deepEqual(errors,[])
  console.log('No browser errors. PDF export is checked separately; current Slidev dev mode does not serve /print.')
} finally {await browser?.close();server.kill('SIGTERM')}
