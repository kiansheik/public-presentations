// Verify local-only playback and prevent a personal link entering a public build.
// No screenshots; YouTube requests are stubbed, so this is not a playback test.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright-chromium'

const localEnv = readFileSync('decks/.env.local', 'utf8')
const id = localEnv.match(/^VITE_WORKSHOP_VIDEO_ID=([\w-]{11})$/m)?.[1]
assert(id, 'Configure the classroom video in ignored decks/.env.local before running this check')
function scan(dir) {
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, item.name)
    if (item.isDirectory()) scan(path)
    else assert(!readFileSync(path).includes(Buffer.from(id)), `Private video ID leaked into ${path}`)
  }
}
scan('dist/yale-portuguese-2026')
console.log('Public production build contains no personal video ID.')

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
  let requests = 0
  await page.route('https://www.youtube-nocookie.com/**', route => {
    requests++
    return route.fulfill({ contentType: 'text/html', body: '<p>Offline player test</p>' })
  })
  const published = process.env.PUBLISHED_DECK_URL
  const base = (published || process.env.DECEMBER_PREVIEW_URL || 'http://localhost:3040').replace(/\/$/, '')
  const url = (n, query = '') => published ? `${base}/${query}#/${n}` : `${base}/${n}${query}`
  await page.goto(url(33), { waitUntil: 'networkidle' })
  const slide = page.locator('[data-slidev-no="33"]')
  if (published) {
    await slide.getByRole('button', { name: 'Preparar vídeo', exact: true }).click()
    await slide.getByLabel('Link do vídeo para esta sessão').fill(`https://youtube.com/shorts/${id}`)
    await slide.getByRole('button', { name: 'Usar vídeo' }).click()
    await page.reload({ waitUntil: 'networkidle' })
    assert(await page.evaluate(() => !!sessionStorage.getItem('portuguese-workshop-video')))
    assert(!page.url().includes(id), 'Personal ID must not enter the address bar')
  }
  const button = slide.getByRole('button', { name: 'Assistir à conversa' })
  await button.waitFor()
  assert.equal(await slide.locator('iframe').count(), 0)
  assert.equal(requests, 0, 'Personal video must not load before a deliberate click')
  await button.click()
  const iframe = slide.locator('iframe')
  await iframe.waitFor()
  assert.equal(new URL(await iframe.getAttribute('src')).pathname, `/embed/${id}`)
  assert.equal(await iframe.getAttribute('referrerpolicy'), 'strict-origin-when-cross-origin')
  const bounds = await iframe.boundingBox()
  assert(bounds.width >= 200 && bounds.height >= 350, 'Portrait player is too small')
  assert((await slide.getByRole('link', { name: 'Abrir no YouTube' }).getAttribute('href')).includes(id))
  await slide.locator('h1').click()
  await page.keyboard.press('ArrowLeft')
  await page.waitForURL(url(32))
  await iframe.waitFor({ state: 'detached' })
  await page.keyboard.press('ArrowRight')
  await page.waitForURL(url(33))
  await button.waitFor()
  assert.equal(await slide.locator('iframe').count(), 0)
  console.log('Local video opens on request, has a direct fallback, stops on leaving, and resets on return.')
  await page.goto(url(33, '?print=true'), { waitUntil: 'networkidle' })
  await slide.locator('.pt-private-video-placeholder').waitFor()
  assert.equal(await slide.locator('.pt-private-video a, .pt-private-video iframe').count(), 0)
  console.log('Print mode excludes the personal recording link.')
  if (published) {
    const fresh = await browser.newPage()
    await fresh.goto(url(33), { waitUntil: 'networkidle' })
    await fresh.getByRole('button', { name: 'Preparar vídeo', exact: true }).waitFor()
    assert.equal(await fresh.locator('.pt-private-video a').count(), 0, 'Personal ID leaked into a fresh session')
    console.log('Published site accepts a private link for one tab, keeps it out of the URL, and exposes none in a fresh session.')
  }
} finally {
  await browser.close()
}
