import { spawnSync } from 'node:child_process'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const decks = JSON.parse(readFileSync('shared/december-2026/decks.json', 'utf8'))
const mode = process.argv[2] || 'build'
const selected = process.argv[3]
const targets = selected ? decks.filter(d => d.slug === selected) : decks
if (!targets.length || !['build','pdf','notes'].includes(mode)) throw new Error('Usage: node scripts/december-2026.mjs build|pdf|notes [slug]')
const out = resolve(process.env.DECEMBER_OUTPUT_DIR || 'deliverables/december-2026')
mkdirSync(out, { recursive: true })
for (const deck of targets) {
  if (mode === 'notes') {
    const { parse } = await import('@slidev/parser')
    const parsed = await parse(readFileSync(deck.file, 'utf8'), deck.file)
    const notes = parsed.slides.map((s, i) => `## Slide ${i+1}\n\n${s.note || '(No presenter note.)'}\n`).join('\n')
    writeFileSync(`${out}/${deck.slug}-speaker-notes.md`, `# ${deck.title}\n\n${notes}`)
    continue
  }
  const args = mode === 'build'
    ? ['build', deck.file, '--out', resolve('dist', deck.slug), '--base', `/${process.env.DECEMBER_BASE || 'public-presentations'}/${deck.slug}/`, '--router-mode', 'hash']
    : ['export', deck.file, '--format', 'pdf', '--output', `${out}/${deck.slug}.pdf`, '--timeout', '120000', '--wait', '1500']
  const result = spawnSync(resolve('node_modules/.bin/slidev'), args, { stdio: 'inherit' })
  if (result.error || result.status) throw result.error || new Error(`Slidev failed for ${deck.slug}: ${result.status}`)
}
