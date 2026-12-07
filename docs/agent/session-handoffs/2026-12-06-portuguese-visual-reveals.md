# Handoff · Portuguese visual and reveal revision · 6 December 2026

Superseded by [the workshop revision](2026-12-06-portuguese-workshop.md): 32 slides, revised order, complete conjugation table, author map and verified image repair in the actual preview. This document preserves the preceding pass.

## Goal

Revise only the Portuguese presentation from the author's latest feedback: real/cute images of the six English loanword referents, deliberate click reveals, a coherent visual biography, an actual Go specification image, full-page Anchieta readings with delayed modern Portuguese, and quarar/toponyms. Preserve the UnB style, dictionary evidence, autobiographical voice, and peanut warning. The author will review again. Branch: `codex/yale-usp-presentations-20261201`; no merge, deployment or organizer messages.

## Current result

**30 slides / 30 presenter notes.** English photo cards use twelve steps: image + English, then Portuguese. The trajectory is ten connected slides, using real context photos, public channel/specification captures, a book cover and the existing dictionary interface. Anchieta occupies slides **15–17**, with two complete pages and three progressive support blocks per slide. The page button opens a scrollable full-resolution view; **Esc** closes, focus returns, and the next arrow resumes reveals. The support distinguishes Portuguese spelling, Latin and Tupi examples. Editorial directions remain in comments; source/image captions remain visible.

Added **quarar**, **Pindamonhangaba**, **Jundiaí**, **Paraíba**, **Paraná**, **Pernambuco / paranã-mbuka**. Quarar remains a possible derivation, matching the dictionary. Paraná distinguishes Old Tupi “sea” from river use in colonial Línguas Gerais. The consulted Paraíba note concerns the Northeast. The peanut warning is now **slide 26**, before opening the package.

The route models **40:25 content/shared reading, 2:00 transitions, 7:35 free** within fifty minutes. Anchieta has **9:30**, including attempts to read. The 45-minute contingency omits Cardim, slide 14, leaving 3:45 free. Extra two minutes reading still fits the full route. These are arithmetic scenarios, not a human rehearsal. The other deck sources remain 32/17/29; total 108.

## Files inspected

- `AGENTS.md`, required `docs/agent/{index,current-state,repo-map,open-questions}.md`; preceding December 3 and December 6 handoffs and assessments.
- Portuguese deck/CSS/components, UnB source/style references, manifest/routes, build/export/layout/rehearsal helpers and installed Slidev click/navigation/print implementation.
- Existing Portuguese lexical, English-loan and history audits; sibling `nhe-enga` dictionary entries and source pages, and Anchieta transcription/facsimiles through focused subtasks.
- Wikimedia source/license records and actual downloaded images; official Go specification and public Tupinizando channel.

## Files changed

- `decks/yale-portuguese-2026.md`, `styles/yale-portuguese-2026.css`.
- New `decks/components/PortugueseSourcePage.vue` and `scripts/check-portuguese-clicks.mjs`.
- `scripts/check-december-layout.mjs`: now measures each real visible slide at its final reveal state, rejects zero-size canvases. `scripts/check-december-rehearsal.mjs`: validates assets used by the new component.
- Portuguese entry of `shared/december-2026/rehearsal-routes.json` only; other routes unchanged.
- Eight Commons photos under `public/assets/december-2026/portuguese/media/`, plus current `go-spec.png` and `tupinizando-channel.png` captures.
- New `notes/december-2026/portuguese-{media,anchieta-reading,toponyms}-20261206.md`; updated presenter guide, reference sheet, source overview, confirmed brief and verification.
- Entry/source/review docs and agent wiki/log; this handoff. Tracked generated deliverables and sibling repositories unchanged.

## Commands run

```sh
git fetch origin
node scripts/december-2026.mjs build yale-portuguese-2026
node scripts/check-december-rehearsal.mjs
node scripts/check-portuguese-clicks.mjs
node scripts/check-december-layout.mjs /tmp/portuguese-visual-layout.json yale-portuguese-2026
DECEMBER_OUTPUT_DIR=/tmp/portuguese-visual-review-20261206 node scripts/december-2026.mjs notes yale-portuguese-2026
DECEMBER_OUTPUT_DIR=/tmp/portuguese-visual-review-20261206 node scripts/december-2026.mjs pdf yale-portuguese-2026
swift -module-cache-path /tmp/portuguese-swift-cache /tmp/render-portuguese-review.swift /tmp/portuguese-visual-review-20261206/yale-portuguese-2026.pdf /tmp/portuguese-visual-review-20261206/pages
git diff --check
```

Focused browser scripts captured **source pages**, as requested, and checked DOM/navigation without screenshots of presentation slides. Local source/media reads used `rg`, Python, targeted file reads, Commons metadata requests and image inspection. PDFKit rendered the temporary export for visual review. Local review remains **http://localhost:3040/**; presenter `/presenter/`, overview `/overview/`.

## What worked

- Portuguese build and all 12 route checks passed. Corrected DOM check visited all 30 actual slides: **zero geometry flags, missing images or raw-markup failures**.
- Real keyboard tests passed: six images and six answers in order, no early slide jump; all three reading panels hidden initially; forward/backward reveals; zoom image loaded; arrows do not advance while zoomed; Esc restores focus and following arrow continues. No browser errors.
- Focused independent source/copy reviews accepted the lexical content and identified three Anchieta clarifications, all incorporated: language being described, expanded Latin, and affirmative-verb restriction.
- All30 PDF pages rendered and inspected in contact sheets; reading pages checked separately. Final PDF/notes are temporary files above, not tracked deliverables. Direct author acceptance and aloud rehearsal remain outstanding.

## What failed and was corrected

- **Old layout check gave false reassurance:** `/print?print=true` is unavailable in current Slidev dev mode. It rendered hidden zero-sized slide nodes, which the old check skipped. The checker now visits each numbered slide and rejects unmeasurable canvases. Earlier four-deck “zero geometry flags” records are not reliable proof of fit for this installed version; the corrected check was run for Portuguese only in this scope.
- The actual PDF showed slide15's source caption clipped under an extra kicker. Removed the redundant kicker and made the title “Lendo português do século XVI”; the final visible-slide geometry passes.
- After closing zoom, focus on a button disabled Slidev shortcuts. The button now releases focus when the next navigation key is used, while preserving keyboard focus on close. Regression test passes.
- Chromium initially failed inside the macOS sandbox (`MachPortRendezvousServer` permission). The authorized local-only browser/export checks succeeded with reviewed escalation. No screenshot permission for presentation slides was requested or needed.
- Media attempts with incomplete attribution or obstructed objects were rejected. Exact selections, failures and licenses are in the media note. Initial Go/channel captures were replaced with loaded, useful source content, without changing page text or imagery.

## Remaining questions

1. Kian's visual and oral review: especially twelve-step opening pace, whole-page readability/zoom in the room, and which Anchieta passages the class enjoys.
2. Actual package ingredients and classroom food arrangements before the paçoca is opened.
3. Whether a subsequent delivery should replace tracked December 1 PDF/notes/QA snapshots. The repo instruction still forbids editing generated artifacts without a request; current exports stay in `/tmp`.
4. Other decks' visual/rehearsal priorities remain in their handoffs. This revision does not revisit their content or claim their corrected DOM checks passed.

## Suggested next prompt

```text
Work in /Users/kian/code/public-presentations. Fetch origin and safely checkout
codex/yale-usp-presentations-20261201; pull --ff-only without discarding work.
Read AGENTS.md and its required docs, then:
docs/agent/session-handoffs/2026-12-06-portuguese-visual-reveals.md
notes/december-2026/portuguese-presenter.md
Focus on my next feedback on the Portuguese deck. Preserve authentic imagery,
source attribution, delayed reveals and the full-page Anchieta reading. Keep
editorial directions in notes. Do not restore compulsory group exercises.
Test real keyboard reveals/zoom and visible slide geometry, export a temporary
PDF, update the wiki/handoff, then commit and push this branch. Do not merge,
deploy, message organizers or edit other decks without new instructions.
```
