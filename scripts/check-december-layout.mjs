// DOM geometry and asset checks. PDF renderings receive separate visual review.
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { chromium } from 'playwright-chromium'
import { parse } from '@slidev/parser'

const selected = process.argv[3]
const decks = JSON.parse(readFileSync('shared/december-2026/decks.json', 'utf8')).filter(deck => !selected || deck.slug === selected)
if (!decks.length) throw new Error(`Unknown deck: ${selected}`)
const results = []
const browser = await chromium.launch({ headless: true })
try {
  for (const [i, deck] of decks.entries()) {
    const parsed = await parse(readFileSync(deck.file, 'utf8'), deck.file)
    if (parsed.slides.some(slide => !slide.note?.trim())) throw new Error(`Missing presenter notes: ${deck.slug}`)
    const port = 3140 + i
    const child = spawn(resolve('node_modules/.bin/slidev'), [deck.file, '--port', String(port)], { stdio: 'ignore' })
    const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
    try {
      let ready = false
      for (let n = 0; n < 100; n++) {
        try { if ((await fetch(`http://localhost:${port}/`)).ok) { ready = true; break } } catch {}
        await new Promise(r => setTimeout(r, 200))
      }
      if (!ready) throw new Error(`No local server for ${deck.slug}`)
      const errors = []
      page.on('pageerror', error => { if (!error.message.includes('Wake Lock permission request denied')) errors.push(error.message) })
      await page.goto(`http://localhost:${port}/print?print=true`, { waitUntil: 'networkidle' })
      await page.locator('[data-slidev-no]').first().waitFor({ timeout: 30000 })
      await page.evaluate(() => document.fonts.ready)
      await page.evaluate(() => Promise.all([...document.images].map(image => image.decode().catch(() => {}))))
      const slides = await page.evaluate(() => [...document.querySelectorAll('[data-slidev-no]')].map(slide => {
        const box = slide.getBoundingClientRect()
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
          text: slide.innerText }
      }))
      if (slides.length !== parsed.slides.length || errors.length) throw new Error(`${deck.slug}: rendered ${slides.length}/${parsed.slides.length} slides; ${errors.join('; ')}`)
      results.push({ slug: deck.slug, slides })
      console.log(`${deck.slug}: ${slides.length} slides, ${slides.filter(s=>s.overflow.length).length} with geometry flags, ${slides.reduce((n,s)=>n+s.brokenImages.length+s.rawMarkupBlocks,0)} asset/markup failures`)
    } finally { await page.close(); child.kill('SIGTERM') }
  }
} finally { await browser.close() }
const report = resolve(process.argv[2] || process.env.DECEMBER_LAYOUT_REPORT || 'deliverables/december-2026/qa/layout.json')
mkdirSync(dirname(report), {recursive:true})
writeFileSync(report, JSON.stringify(results, null, 2)+'\n')
if (results.some(d=>d.slides.some(s=>s.overflow.length || s.brokenImages.length || s.rawMarkupBlocks))) process.exitCode = 1
