// DOM geometry and asset checks. PDF renderings receive separate visual review.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { chromium } from 'playwright-chromium'
import { parse } from '@slidev/parser'

const selected = process.argv[3]
const decks = JSON.parse(readFileSync('shared/december-2026/decks.json', 'utf8')).filter(deck => !selected || deck.slug === selected)
if (!decks.length) throw new Error(`Unknown deck: ${selected}`)
const existingPreview = process.env.DECEMBER_PREVIEW_URL?.replace(/\/$/, '')
if (existingPreview && decks.length !== 1) throw new Error('Select one deck when checking an existing preview')
const results = []
const browser = await chromium.launch({ headless: true })
try {
  for (const [i, deck] of decks.entries()) {
    const parsed = await parse(readFileSync(deck.file, 'utf8'), deck.file)
    if (parsed.slides.some(slide => !slide.note?.trim())) throw new Error(`Missing presenter notes: ${deck.slug}`)
    const port = 3140 + i
    const base = existingPreview || `http://localhost:${port}`
    const child = existingPreview ? null : spawn(resolve('node_modules/.bin/slidev'), [deck.file, '--port', String(port)], { stdio: 'ignore' })
    const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
    try {
      let ready = false
      for (let n = 0; n < 100; n++) {
        try { if ((await fetch(`${base}/`)).ok) { ready = true; break } } catch {}
        await new Promise(r => setTimeout(r, 200))
      }
      if (!ready) throw new Error(`No local server for ${deck.slug}`)
      if (deck.slug === 'yale-portuguese-2026') {
        // Essential workshop content must work with outside requests blocked.
        await page.route('**/*', route => {
          const url = new URL(route.request().url())
          return ['data:', 'blob:'].includes(url.protocol) || url.origin === new URL(base).origin
            ? route.continue() : route.abort()
        })
      }
      const errors = []
      page.on('pageerror', error => { if (!error.message.includes('Wake Lock permission request denied')) errors.push(error.message) })
      // Current Slidev dev mode has no /print route. Visit each real slide at
      // its final reveal state; hidden zero-sized nodes cannot establish fit.
      const slides = []
      for (let n = 1; n <= parsed.slides.length; n++) {
        await page.goto(`${base}/${n}?clicks=999`, { waitUntil: 'networkidle' })
        const current = page.locator(`[data-slidev-no="${n}"]`)
        await current.waitFor({ state: 'visible', timeout: 30000 })
        await page.evaluate(() => document.fonts.ready)
        await current.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode().catch(() => {}))))
        const result = await current.evaluate(slide => {
          const box = slide.getBoundingClientRect()
          if (box.width < 100 || box.height < 100) throw new Error('Slide has no measurable canvas')
          const overflow = []
          for (const el of slide.querySelectorAll('h1,h2,h3,p,li,table,pre,img,figcaption,blockquote,.process,.example')) {
            const b = el.getBoundingClientRect()
            if (!b.width || !b.height) continue
            if (b.right > box.right + 1 || b.bottom > box.bottom - 25 || b.left < box.left - 1 || b.top < box.top - 1)
              overflow.push({ element: el.tagName, text: el.textContent?.trim().slice(0, 90), x: Math.round(b.x-box.x), y: Math.round(b.y-box.y), w: Math.round(b.width), h: Math.round(b.height) })
          }
          return { slide: Number(slide.getAttribute('data-slidev-no')), title: slide.querySelector('h1')?.textContent, overflow,
            brokenImages: [...slide.querySelectorAll('img')].filter(im => !im.complete || !im.naturalWidth).map(im => im.getAttribute('src')),
            rawMarkupBlocks: [...slide.querySelectorAll('pre')].filter(el => /<(div|p|SharedImage|EvidenceExample)\b/.test(el.textContent)).length,
            externalImages: [...slide.querySelectorAll('img')].filter(im => im.currentSrc && !im.currentSrc.startsWith('data:') && new URL(im.currentSrc).origin !== location.origin).map(im => im.currentSrc),
            text: slide.innerText }
        })
        slides.push(result)
      }
      if (slides.length !== parsed.slides.length || errors.length) throw new Error(`${deck.slug}: rendered ${slides.length}/${parsed.slides.length} slides; ${errors.join('; ')}`)
      results.push({ slug: deck.slug, slides })
      console.log(`${deck.slug}: ${slides.length} slides, ${slides.filter(s=>s.overflow.length).length} with geometry flags, ${slides.reduce((n,s)=>n+s.brokenImages.length+s.rawMarkupBlocks+s.externalImages.length,0)} asset/markup failures`)
    } finally { await page.close(); child?.kill('SIGTERM') }
  }
} finally { await browser.close() }
const report = resolve(process.argv[2] || process.env.DECEMBER_LAYOUT_REPORT || 'deliverables/december-2026/qa/layout.json')
mkdirSync(dirname(report), {recursive:true})
writeFileSync(report, JSON.stringify(results, null, 2)+'\n')
if (results.some(d=>d.slides.some(s=>s.overflow.length || s.brokenImages.length || s.rawMarkupBlocks || s.externalImages.length))) process.exitCode = 1
