# Handoff · Portuguese personal story and source reading · 6 December 2026

Superseded later on December 6 by [the visual/reveal revision](2026-12-06-portuguese-visual-reveals.md): 30 slides, image buildup, full-page reading and corrected DOM checks. This file preserves the earlier 31-slide pass.

## Goal

Revise only the Portuguese presentation from Kian’s detailed new personal account and editorial feedback. Retain the approved theme; remove projected agent-like footnotes and scripted group activities; replace the single trajectory table with quick narrative slides; open with English words of Tupi origin; expand UnB-based history and Anchieta reading; use Kian’s dictionary and actual cited source images for Portuguese words; show a peanut warning before opening paçoca. Leave the next author review concrete and ready.

The branch was clean at `54a0914`; `git fetch origin` confirmed no upstream advance. No local work was discarded. Continue on `codex/yale-usp-presentations-20261201`.

## Result

The Portuguese deck now has **31 slides and 31 presenter comments**:

- 1–2: opening and cashew / maraca / tapir / jaguar / piranha / toucan.
- 3–17: language learning, Tupinizando, CPB Tupi, Instagram, the Jaraguá invitation, Navarro’s autograph and classes, dictionary/conjugator, Finbow’s invitation, selection and the choice of Linguistics.
- 18–22: coastal map, Cardim, Anchieta’s opening and continuation, with literal source images and separate reading support.
- 23–28: socar, pocar, pipoca, paçoca, **peanut warning on slide 27**, pamonha.
- 29–31: a contemporary Potiguara material, present research, resource links and thanks.

Visible provenance about the author’s account and preparation process is gone. Actual short image captions remain. No assigned pair work, response rounds, exit ticket, lecture timer instructions or video exercise remains. Anchieta reading and spontaneous interaction follow the speaker’s judgment.

The guide models **34:30 speech/reading + 2:30 transitions + 13 minutes free = 50 minutes**. A 45-minute contingency omits 4, 7 and 19. These are preparation estimates, not human rehearsal; the author plans to review again.

## Files inspected

`AGENTS.md`, required agent wiki, prior handoff/brief, current Portuguese deck/guide/source audit, targeted UnB history and lexical slides/assets, December styles/components/build/check scripts and manifest/routes. Read the author’s complete December 6 account. Focused subtasks inspected the local Nhe'ẽnga dictionary records and source maps, Anchieta PDF/reader, Figueira/VLB/Castilho scans, reputable English dictionary etymologies, and the map’s Commons attribution. The book cover came from Global’s catalog. No sibling repository was edited.

## Files changed

- `decks/yale-portuguese-2026.md`; new scoped `styles/yale-portuguese-2026.css`; its import in `decks/styles/index.css`.
- Portuguese presenter guide and former activity handout (now a word/source reference sheet); source overview and three new `portuguese-*-20261206.md` evidence notes.
- New literal historical page images/details and publisher cover in `public/assets/december-2026/portuguese/`, with provenance in its README and source notes.
- Only the Portuguese entry in rehearsal routes, plus the route-basis description. Layout checker now accepts an optional deck slug for narrow checks.
- Entry point, current brief/decisions/source map, verification, agent state/map/open questions/log and this handoff.

The other three deck Markdown sources, canonical examples, existing UnB source deck/assets, dependencies, and tracked generated deliverables are unchanged.

## Commands run

```sh
git fetch origin
git status --short --branch
node scripts/december-2026.mjs build yale-portuguese-2026
node scripts/check-december-rehearsal.mjs
node scripts/check-december-layout.mjs /tmp/portuguese-layout-20261206.json yale-portuguese-2026
DECEMBER_OUTPUT_DIR=/tmp/portuguese-review-20261206 node scripts/december-2026.mjs pdf yale-portuguese-2026
DECEMBER_OUTPUT_DIR=/tmp/portuguese-review-20261206 node scripts/december-2026.mjs notes yale-portuguese-2026
git diff --check
```

Also ran targeted `rg`/parser and image-path checks, source and rendered-text checks, relative Markdown-link checks, preview HTTP verification and Swift/PDFKit rendering with a temporary module cache. Literal source-detail screenshots were requested; no Playwright screenshots of presentation slides were taken.

## What worked

- Portuguese build, all 12 existing route integrity checks, **31-slide DOM check with zero geometry/image/markup flags**, PDF export and note extraction passed.
- Rendered all 31 temporary PDF pages with PDFKit, inspected the full deck in contact sheets and the source-reading slides individually, then enlarged and rechecked the paçoca evidence. The final PDF has 31 pages. These are agent checks, not author acceptance.
- The new story is based on the author’s account, not invented anecdotes. A focused editorial review caught and corrected awkward phrasing and an inaccurate `ç → cedilha` spelling key (now `zeura → cedilha`).
- Definitions come from Navarro’s entries in the user’s dictionary. Underlying source forms and modern food-name analyses are distinguished. Figueira uses the correct 1687/1878 edition identity; VLB images are from the 1952–1953 printed edition; Anchieta reading uses the 1876 facsimile.
- Six English loanwords are verified, with intermediaries/variants retained in notes. *Cashew* is paired with *castanha de caju*.

## What failed / limits

- First DOM pass caught two broken asset paths caused by prose normalization touching filenames; corrected and rerun successfully. No bounds failures.
- Initial PDFKit compilation could not write to the default compiler cache; `-module-cache-path /tmp/portuguese-swift-cache` resolved it without installing dependencies.
- Dynamic public source viewers were not fully extractable through the web research tool. Subtasks verified actual local dictionary source assets and page maps. The Anchieta `page_number=1` reader link has a normalization bug; slides use local images, and the sibling site was not changed.
- No human timed rehearsal, room projection/audio check, current grammar accuracy measurement or food-label inspection occurred. No personal photos or chat screenshots were invented. The book-cover image is not the signed copy.

## Review and remaining questions

- Preview: **http://localhost:3040/**; notes: **http://localhost:3040/presenter/**; overview: **http://localhost:3040/overview/**. The existing server hot-reloads the current source. Restart with `npm run dev:yale-portuguese-2026 -- --port 3040` if needed.
- Temporary current PDF, extracted notes and rendered pages: `/tmp/portuguese-review-20261206/`. Tracked December 1 PDFs/notes/QA stay labeled stale.
- Kian should now review emphasis and pace, especially the quick story sequence and how much old Portuguese to read. The personal account supplied enough material; no generic anecdote or CELPE-Bras detail is required.
- Keep the paçoca sealed until the warning and actual classroom/ingredient check. Tasting is optional.
- Preserve uncertainty in remembered admission counts. Kian had a Data Science degree; do not say the programme required no undergraduate degree. Avoid making broad legal claims about every public institution.
- The Mbya Guarani visit is part of the biography, not evidence that the community speaks Old Tupi. The original translator idea is distinct from a completed translation system.

## Suggested next prompt

> Work on the Portuguese deck only in `/Users/kian/code/public-presentations`, on `codex/yale-usp-presentations-20261201`. Read `AGENTS.md`, required wiki files and `docs/agent/session-handoffs/2026-12-06-portuguese-personal-story.md`. Use my new slide-specific feedback to revise the actual deck. Preserve my personal story, the approved theme, the source images and dictionary-based definitions. Keep editorial/provenance notes out of the audience view and do not restore scripted group exercises. Retain Anchieta reading and the peanut warning before opening paçoca. Run the Portuguese build, route checker and Portuguese-only no-screenshot DOM check, give me the local preview, update the guide/wiki/handoff, and commit/push this branch. Do not change the other three talks, merge, deploy or contact organizers.
