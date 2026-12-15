// Check planning arithmetic and route integrity, not actual delivery speed.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { parse } from '@slidev/parser'

const manifest = JSON.parse(readFileSync('shared/december-2026/decks.json', 'utf8'))
const plans = JSON.parse(readFileSync('shared/december-2026/rehearsal-routes.json', 'utf8'))
assert.deepEqual(plans.decks.map(d => d.slug).sort(), manifest.map(d => d.slug).sort())
for (const plan of plans.decks) {
  const file = manifest.find(d => d.slug === plan.slug).file
  const source = readFileSync(file, 'utf8')
  const { slides } = await parse(source, file)
  assert.equal(slides.length, plan.expectedSlides, `${plan.slug}: update route plan after adding slides`)
  assert(slides.every(s => s.note?.trim()), `${plan.slug}: missing speaker notes`)
  for (const match of source.matchAll(/<(SharedImage|DeckImage|PortugueseSourcePage|HistoricalSourcePage)\b[^>]*image="([^"]+)"/g)) {
    const folder = match[1] === 'DeckImage' ? 'oficina-unb' : 'december-2026'
    assert(existsSync(`public/assets/${folder}/${match[2]}`), `Missing image: ${match[2]}`)
  }
  for (const route of plan.routes) {
    const sequence = route.segments.flatMap(s => s.slides)
    assert.equal(new Set(sequence).size, sequence.length, `${route.name}: duplicate slides`)
    assert(sequence.every((n, i) => Number.isInteger(n) && n > 0 && n <= slides.length && (!i || n > sequence[i-1])), `${route.name}: invalid slide order`)
    assert(route.requiredSlides.every(n => sequence.includes(n)), `${route.name}: missing protected evidence`)
    const times = [...route.segments.map(s => s.seconds), route.transitionSeconds, route.bufferSeconds]
    assert(times.every(n => Number.isFinite(n) && n >= 0), `${route.name}: invalid duration`)
    const total = times.reduce((sum, n) => sum + n, 0)
    assert.equal(total, route.budgetSeconds, `${route.name}: time budget mismatch`)
    console.log(`${plan.slug}: ${route.name}; ${sequence.length} slides, ${total / 60} min including ${route.bufferSeconds}s reserve`)
  }
}
console.log('Planning checks passed. Delivery speed still needs human rehearsal; consult CONFIRMED_BRIEF.md for confirmed allocations and open decisions.')
