# Handoff · Oficina de tupi antigo · 6 December 2026

## Goal

Refocus the Portuguese deck as an introductory workshop. Keep a 5–10-minute personal introduction showing where Portuguese can lead, then English/Portuguese words, a full conjugation example, historical Portuguese reading and open discussion. Fix the broken images in the author's actual preview. Reuse his map, add fish/hooks, put paçoca and the warning next to socar, and close with his account of sharing work in progress and Instagram **@taco_chip**.

Work remains on `codex/yale-usp-presentations-20261201`. No other deck sources, sibling repositories or tracked generated deliverables were edited. No merge, deployment or organizer messages.

## Result and sequence

**Oficina de tupi antigo — 32 slides / 32 notes.**

| Slides | Role | Modeled time |
|---|---|---:|
| 1–10 | Personal introduction: Portuguese, Tupinizando/CPB, Jaraguá/Navarro, tools, Finbow and graduate study | 7:40 |
| 11 | Six English words with photo/Portuguese reveals | 2:30 |
| 12–21 | Portuguese words and places; socar 12 → paçoca 13 → warning 14 | 10:20 |
| 22–24 | Author's map, complete indicative table, Cardim | 5:20 |
| 25–27 | Full-page Anchieta reading with delayed modern support | 8:00 |
| 28–32 | Present-day work, further reading, sharing/open research, contact | 5:10 |
| | Prepared content | **39:00** |

Add 2:00 transitions and protect **9:00 for questions/discussion**. The 45-minute contingency omits Cardim 24, leaving 5:00 discussion. These are planning estimates, not measured rehearsal. All requested loanwords, place names, conjugation rows and the allergy warning remain on both routes.

The linguistic-education slide now says **As disciplinas refinaram a minha trajetória**: liking languages/etymology preceded understanding linguistics through graduate courses, and those courses changed the author's view of language generally. “Dia inteiro” is now “dia a dia.” The ending preserves the new causal story: shared study videos led to Jaraguá/Navarro; the public dictionary attracted Finbow's interest; recorded Tupi classes in English led to Lisa Voigt and Chorus Brasilicus. Fuller reflection about GitHub, others building on results and making the corpus useful stays in speaker notes.

## Files inspected

- `AGENTS.md` and required wiki index/current-state/repo-map/open-questions; preceding handoff and current presenter/source notes.
- Portuguese source, CSS, `SharedImage.vue`, `PortugueseSourcePage.vue`, manifest/routes and existing checks/export helpers; actual port 3040 preview DOM and local image responses.
- Prior UnB/LaTeX map candidates, metadata/history and dictionary pindaíba entries through the focused map subtask.
- Live Nhe'ẽnga entry and complete indicative table; Commons source/license metadata and fish/hook photographs through source subtasks.

## Files changed

- `decks/yale-portuguese-2026.md`, its scoped CSS, Portuguese manifest/route entries.
- `PortugueseSourcePage.vue`: light background in enlargement preserves the transparent map's dark labels.
- Local new assets: `coastal-distribution-kian.png`, `nheenga-indicative-{entry,table}.png`, `media/{jundia,anzol-osso-lapa-do-santo}.jpg`.
- New source notes `portuguese-map-20261206.md` and `portuguese-conjugation-20261206.md`; appended photo provenance in `portuguese-media-20261206.md`.
- Updated presenter guide/reference sheet, source overview, delivery brief, verification, entry/review/source map, wiki/log and this handoff.
- Layout and click checks now accept `DECEMBER_PREVIEW_URL`; layout checks for Portuguese block outside requests and reject external image URLs. Click checks follow the new order and exercise both dictionary-entry and paradigm enlargement.

## Commands run

```sh
git fetch origin
git pull --ff-only origin codex/yale-usp-presentations-20261201
node scripts/december-2026.mjs build yale-portuguese-2026
node scripts/check-december-rehearsal.mjs
DECEMBER_PREVIEW_URL=http://localhost:3040 node scripts/check-december-layout.mjs /tmp/portuguese-workshop-layout.json yale-portuguese-2026
DECEMBER_PREVIEW_URL=http://localhost:3040 node scripts/check-portuguese-clicks.mjs
DECEMBER_OUTPUT_DIR=/tmp/portuguese-workshop-review-20261206 node scripts/december-2026.mjs notes yale-portuguese-2026
DECEMBER_OUTPUT_DIR=/tmp/portuguese-workshop-review-20261206 node scripts/december-2026.mjs pdf yale-portuguese-2026
swift -module-cache-path /tmp/portuguese-swift-cache /tmp/render-portuguese-review.swift /tmp/portuguese-workshop-review-20261206/yale-portuguese-2026.pdf /tmp/portuguese-workshop-review-20261206/pages
git diff --check
```

Source capture used Playwright only for the user-requested dictionary screenshots, not screenshots of presentation slides. PDFKit rendered the temporary PDF for visual inspection. Targeted `rg`, file/metadata reads and Commons downloads underpin the source notes. The old preview was identified using `lsof` and `ps`, then only its verified process was terminated gracefully and restarted with `npm run dev:yale-portuguese-2026 -- --port 3040`.

## What worked

- Build and all 12 route checks pass. Direct visible-slide checks of the actual port 3040 preview pass across 32 slides: **zero geometry flags, broken images, external image URLs or raw-markup failures**, while outside requests are blocked.
- Keyboard tests pass for twelve English reveal steps, all three hidden reading panels with reversal/zoom/Esc, and both conjugation captures. No browser errors.
- The whole live affirmative indicative table is preserved: ixé, oré(exclusive), îandé(inclusive), endé, peẽ, a'e. The source groups third-person references in its a'e/el@ row; no fabricated separate plural row. The full entry shows its inline position; the second capture makes every table row legible and can be enlarged.
- Kian's map was found in `latex/mestrado/rendtrans.png`, byte-identical to UnB's copy, with creator metadata and Git history. No image editing or new cartographic claims.
- Source review corrected pindaíba to the dictionary's **pindá + 'yba (haste), “vara de pescar”**. The proposed aíba/“ruim” decomposition is not that entry's explanation. The expression remains a short bottom line.
- Temporary PDF/notes exported; all pages rendered. Changed cover, educational reflection, photo/place-name slide, map, complete table and closing were inspected. Fixes included a clearer final title and removing verification-like wording from the table caption.

## What failed / limits

- **The user's image report was reproduced.** Six loanword photos in the original port 3040 server had no `src`, despite being on disk. The long-running dev server retained a stale `import.meta.glob` asset map. The previous fresh-server QA had hidden this difference. Existing local `/@fs/…` image URLs returned image/jpeg; hypothetical `/assets/…` paths on that dev root returned HTML, so no blind path substitution was made. Restarting only the verified preview fixed the actual audience URL. Future checks must include that URL, not only a fresh QA server.
- First automatic approval review for the read-only browser diagnostic timed out; a retry was approved. Because the first command had not created its temporary script, the first retry found no file; the script was then created normally and the diagnostic succeeded. Nothing remains blocked.
- The hook photo is an archaeological example from **Lapa do Santo (MG)**. No source identifies these objects as Tupi or from Pindamonhangaba; captions/notes do not make that attribution. The fish is identified as Rhamdia quelen by its photographic source.
- Embedded numbered references in the author's old map were not independently reconstructed. His authorship and requested reuse are established; the figure remains an approximate historical map, with the historical category Tapuia explained in notes.
- PDF shows final reveal states; use Slidev for buildup. Tracked December 1 exports remain stale by the generated-file instruction. Other deck geometry was not rerun in this Portuguese-only task.

## Remaining questions

1. Author review of narrative pace and the table/Anchieta reading in the room; protect the final nine-minute discussion.
2. Whether the author wants a different explanation of pindaíba after reviewing the cited dictionary entry; do not silently substitute the unsupported “bad hook” analysis.
3. Actual ingredients/classroom arrangements before opening the paçoca.
4. Replacement of tracked generated PDFs/notes only if subsequently requested.

Local review: **http://localhost:3040/**, [English words](http://localhost:3040/11), [conjugation](http://localhost:3040/23), [Anchieta](http://localhost:3040/25), [closing](http://localhost:3040/32). Reload an existing browser tab after the server restart. Temporary review files: `/tmp/portuguese-workshop-review-20261206/`.

## Suggested next prompt

```text
Work in /Users/kian/code/public-presentations. Safely fetch/checkout/pull
codex/yale-usp-presentations-20261201 without discarding work. Read AGENTS.md,
the required wiki, and docs/agent/session-handoffs/2026-12-06-portuguese-workshop.md.
Incorporate my next Portuguese-workshop feedback. Keep the personal opening
within 5–10 minutes, English before Portuguese, socar/paçoca/warning together,
complete indicative forms, later Anchieta reading and time for discussion.
Verify the actual localhost:3040 preview with external requests blocked;
restart its verified Slidev server if newly added assets have empty URLs.
Update notes/wiki/handoff, commit and push the branch. Do not merge, deploy,
message organizers, edit other decks or replace tracked generated artifacts.
```
