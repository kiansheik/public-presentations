// Real offline media decoding/playback checks; no screenshots or room-audio claim.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-chromium'

const base = process.env.DECEMBER_PREVIEW_URL || 'http://localhost:3040'
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    return url.origin === new URL(base).origin || ['data:', 'blob:'].includes(url.protocol)
      ? route.continue() : route.abort()
  })
  await page.goto(`${base}/28`, { waitUntil: 'networkidle' })
  const audio = page.locator('[data-slidev-no="28"] audio')
  await audio.waitFor()
  await page.waitForFunction(() => {
    const a = document.querySelector('[data-slidev-no="28"] audio')
    return a instanceof HTMLAudioElement && a.readyState >= 1
  })
  const initial = await audio.evaluate(a => ({ duration: a.duration, paused: a.paused, controls: a.controls, src: a.currentSrc, autoplay: a.autoplay }))
  assert(initial.controls && initial.paused && !initial.autoplay, 'Use manual native controls')
  assert(Math.abs(initial.duration - 113.189) < 1, 'Unexpected recording duration')
  assert.equal(new URL(initial.src).origin, new URL(base).origin, 'Recording must be served locally')
  const canvas = await page.locator('[data-slidev-no="28"]').boundingBox()
  const control = await page.locator('[data-slidev-no="28"] .pt-tore-audio').boundingBox()
  assert(control.x >= canvas.x && control.x + control.width <= canvas.x + canvas.width && control.y + control.height <= canvas.y + canvas.height - 25, 'Audio controls overflow the slide')
  await audio.focus()
  await page.keyboard.press('Space')
  await page.waitForFunction(() => {
    const a = document.querySelector('[data-slidev-no="28"] audio')
    return a instanceof HTMLAudioElement && !a.paused && a.currentTime > 0.25
  })
  assert.equal(new URL(page.url()).pathname, '/28', 'Audio control must not advance the slide')
  await audio.evaluate(a => { a.currentTime = 30 })
  await page.waitForFunction(() => document.querySelector('[data-slidev-no="28"] audio')?.currentTime >= 30)
  await page.locator('[data-slidev-no="28"] h1').click()
  await page.keyboard.press('ArrowRight')
  await page.waitForURL('**/29')
  await page.waitForFunction(() => {
    const a = document.querySelector('[data-slidev-no="28"] audio')
    return !a || a.paused
  })
  await page.keyboard.press('ArrowLeft')
  await page.waitForURL('**/28')
  assert(await audio.evaluate(a => a.paused), 'Returning must not resume automatically')
  console.log(`Toré: ${initial.duration.toFixed(2)}s, local source, keyboard play, seek, pause on leaving and no autoplay; external requests blocked.`)
} finally {
  await browser.close()
}
