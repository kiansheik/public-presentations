// Historical talk: local production assets, readable text, reveals, and diagram controls. No screenshots.
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { chromium, firefox, webkit } from 'playwright-core'

const base = (process.env.HISTORICAL_DECK_URL || 'http://127.0.0.1:4178/public-presentations/yale-historical-linguistics-2026/').replace(/\/?$/, '/')
const profiles = [
  {name:'chrome-desktop',engine:chromium,launch:{channel:'chrome'},viewport:{width:1366,height:768}},
  {name:'firefox-desktop',engine:firefox,viewport:{width:1366,height:768}},
  {name:'webkit-desktop',engine:webkit,viewport:{width:1366,height:768}},
  {name:'chrome-blocked-fonts-projector',engine:chromium,launch:{channel:'chrome'},blockFonts:true,viewport:{width:1024,height:768}},
]
const requested = process.env.BROWSER_PROFILES?.split(',')
const results=[]
for (const profile of profiles.filter(p=>!requested || requested.includes(p.name))) {
  const browser = await profile.engine.launch({headless:true,...profile.launch})
  const {name, engine, launch, blockFonts,...options}=profile
  const context=await browser.newContext(options)
  const page=await context.newPage()
  page.setDefaultTimeout(15000)
  page.setDefaultNavigationTimeout(30000)
  const errors=[],failedResponses=[]
  page.on('pageerror',e=>{if(!/Wake Lock/.test(e.message))errors.push(e.message)})
  page.on('response',r=>{if(new URL(r.url()).origin===new URL(base).origin && r.status()>=400)failedResponses.push({status:r.status(),url:r.url()})})
  await page.route('**/*',route=>{
    const req=route.request(),url=new URL(req.url())
    if(blockFonts && req.resourceType()==='font')return route.abort()
    if(!['data:','blob:'].includes(url.protocol) && url.origin!==new URL(base).origin)return route.abort()
    return route.continue()
  })
  const slides=[]
  try {
    for(let n=1;n<=39;n++) {
      const response=await page.goto(`${base}#/${n}?clicks=999`,{waitUntil:'domcontentloaded'})
      if(response)assert(response.ok(),`${name}: failed direct slide URL`)
      const slide=page.locator(`[data-slidev-no="${n}"]`)
      await slide.waitFor({state:'visible'})
      // A visible Slidev canvas can precede its lazily loaded slide module.
      await slide.locator('h1').waitFor({state:'visible'})
      await page.evaluate(()=>document.fonts.ready)
      await slide.locator('img').evaluateAll(els=>Promise.all(els.map(im=>im.decode().catch(()=>{}))))
      await page.waitForFunction(n => [...document.querySelectorAll(`[data-slidev-no="${n}"] img`)].every(im=>im.complete && im.naturalWidth>0), n)
      await page.waitForTimeout(80)
      const check=await slide.evaluate(root=>{
        const box=root.getBoundingClientRect(),scale=box.width/1200,issues=[]
        const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number)
        const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)
        const textEls=[...root.querySelectorAll('h1,h2,h3,p,li,td,th,figcaption,blockquote,a,code')].filter(el=>el.textContent.trim()&&!el.closest('dialog:not([open])'))
        for(const el of textEls) {
          let effectiveOpacity=1,background=null,hidden=false
          for(let a=el;a;a=a.parentElement) {
            const s=getComputedStyle(a)
            effectiveOpacity*=Number(s.opacity)
            if(s.display==='none'||s.visibility==='hidden')hidden=true
            const c=rgb(s.backgroundColor)
            if(!background && c.length>=3 && (c.length<4||c[3]>=.99))background=c
          }
          const style=getComputedStyle(el),b=el.getBoundingClientRect(),text=el.textContent.trim().slice(0,85)
          if(hidden||effectiveOpacity<.9)issues.push({type:'hidden-text',text})
          if(b.width && (b.left<box.left-2||b.right>box.right+2||b.top<box.top-2||b.bottom>box.bottom-10*scale))issues.push({type:'text-overflow',text})
          const color=rgb(style.color),fill=rgb(style.webkitTextFillColor||style.color)
          if(color[3]===0||fill[3]===0)issues.push({type:'transparent-text',text})
          if(background && color.length>=3) {
            const a=lum(color),b=lum(background),contrast=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
            if(contrast<3)issues.push({type:'low-contrast',text,contrast})
          }
        }
        for(const im of root.querySelectorAll('img'))if(!im.complete||!im.naturalWidth)issues.push({type:'broken-image',src:im.getAttribute('src')})
        return {title:root.querySelector('h1')?.textContent, textElements:textEls.length, issues,fonts:[...document.fonts].filter(f=>f.family==='Charis').map(f=>({status:f.status,display:f.display}))}
      })
      assert(check.textElements>0,`${name}: no text on ${n}`)
      assert(check.fonts.length>=4&&check.fonts.every(f=>f.display==='swap'),`${name}: text can be hidden while fonts load`)
      slides.push({number:n,...check})
    }
    // Verify actual keyboard reveals on the three-part evidence slide.
    await page.goto(`${base}#/10`,{waitUntil:'domcontentloaded'})
    const layer=page.locator('[data-slidev-no="10"] .hl-layers>div')
    await layer.first().waitFor({state:'visible'})
    const revealed=()=>layer.evaluateAll(els=>els.filter(el=>!el.classList.contains('slidev-vclick-hidden')).length)
    assert.equal(await revealed(),1)
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(150)
    assert.equal(await revealed(),2)
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(150)
    assert.equal(await revealed(),3)
    await page.reload({waitUntil:'domcontentloaded'})
    await page.locator('[data-slidev-no="10"] h1').waitFor({state:'visible'})
    // Enlargement closes on Escape, restores focus, and preserves navigation.
    await page.goto(`${base}#/36`,{waitUntil:'domcontentloaded'})
    const opener=page.locator('[data-slidev-no="36"] .hl-source-open')
    await opener.click()
    await page.getByRole('dialog').waitFor({state:'visible'})
    await page.keyboard.press('Escape')
    assert.equal(await page.getByRole('dialog').count(),0)
    assert(await opener.evaluate(el=>el===document.activeElement))
    await page.keyboard.press('ArrowRight')
    await page.locator('[data-slidev-no="37"]').waitFor({state:'visible'})
    results.push({profile:name,version:browser.version(),slides,errors,failedResponses})
    console.log(`${name}: ${slides.length} slides; ${slides.reduce((n,s)=>n+s.issues.length,0)} visibility/layout/asset flags; ${errors.length} script errors; ${failedResponses.length} failed HTTP responses; reveals/reload/zoom pass`)
  } catch(e) {results.push({profile:name,version:browser.version(),error:e.message,slides,errors,failedResponses});console.error(`${name}: ${e.message}`)}
  finally {await browser.close()}
}
writeFileSync(process.env.BROWSER_REPORT || '/tmp/historical-browser-report.json',JSON.stringify(results,null,2)+'\n')
if(results.some(r=>r.error||r.errors.length||r.failedResponses.length||r.slides.some(s=>s.issues.length)))process.exitCode=1
