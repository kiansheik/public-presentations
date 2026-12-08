# Handoff · historical corpus outputs and bootstrapping · 8 December 2026

## Goal

Apply Kian’s latest feedback only to the English historical-linguistics talk: credentials, Tupinakyîa, reduplication, Castilho, clearer realization functions, upper-right gloss guides, genuine report-derived views, live corpus and neologism links. Restore the ENAPOL bootstrapping cycle before Studio. Preserve the 45-minute talk and other decks.

## Result and review

**42 slides / 42 notes:** 33 timed, resources34, backups35–42. Modeled **42:00 content + 1:00 transitions + 2:00 reserve = 45:00**; the 30-minute contingency also passes. This is a planning simulation, not an aloud rehearsal.

- Cover identifies **PhD candidate in Linguistics** and **Dr. Thomas Daniel Finbow**.
- Slides3–5 include Tupinakyîa (Tupiniquim, Espírito Santo), mono-/disyllabic reduplication, and Castilho’s1613 anatomical glossary; the source note distinguishes Ayrosa’s1937 edition.
- Formal model13 defines **surface-form realization** and **annotated realization**. Operator key14 still precedes concrete code17.
- Request16 and clause19 have upper-right abbreviation tables. REL.NMLZ means **relational nominalizer**, following the report.
- The unclear passage-record diagram is replaced by **output18**, after execution17: actual qualification p.283 source/text/features crops, with complete-page enlargement and a direct corpus headword link. This is an existing report output, not a mockup or a claim that every evidence field has been completed.
- **Cycle23** adapts ENAPOL into a clockwise English loop: encode → generate → compare → accept → full regression → next source line, with mismatch/regression return paths. It introduces Studio24–26.
- Resources34 adds the community dictionary/neologisms service.

Local review:

- http://localhost:3041/ — complete deck
- http://localhost:3041/13 — realization functions
- http://localhost:3041/16 — request and gloss guide
- http://localhost:3041/18 — report views and public corpus demo
- http://localhost:3041/23 — bootstrapping cycle
- http://localhost:3041/presenter/ — notes
- http://127.0.0.1:4178/public-presentations/yale-historical-linguistics-2026/ — local production build, hash navigation

Dev server remains running on3041. Temporary PDF, notes, and page renders: `/tmp/yale-historical-review-20261208/`. Final42-page PDF SHA-256: `8100f8931011dbee3dc4157106cc965b13e3fa425e0f20098b981596be1a13fe`.

## Files inspected

- AGENTS and required wiki pages; historical, Portuguese, and ENAPOL deck sources, scoped styles, components, route manifest, browser/PDF/layout check scripts.
- Read-only submitted qualification PDF/render/manifest and framework, development, appendix definitions; oldtupicorpus dictionary builder, line serializer, search, and Attestations interface.
- Secult-ES2026, Rodrigues & Cabral2012 p.541, CEDOCH-USP and MJ Castilho catalogues; public corpus and neologism service identity/reachability.
- ENAPOL native method-flowchart and original implementation commit `a3ce046`. No separate circular-image asset was found; the new native SVG is an English adaptation of that flow and its notes.

## Files changed

- `decks/yale-historical-linguistics-2026.md`, scoped `styles/yale-historical-2026.css`.
- New `HistoricalGlossKey.vue` and `HistoricalBootstrappingCycle.vue`; optional full-page `expandedImage` in `HistoricalSourcePage.vue`.
- Three local qualification-page assets under `public/assets/december-2026/historical/`: unchanged full page plus two documentary crops.
- Historical route entries, existing browser/PDF checks, presenter guide, new source audit, current-state, log, repo-map, and this handoff.

Other deck sources, other route entries, tracked generated deliverables, and sibling repositories remain unchanged. No merge, deployment, or organizer messages.

## Commands run

```sh
node scripts/check-december-rehearsal.mjs
node scripts/december-2026.mjs build yale-historical-linguistics-2026
PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py --output /tmp/historical-dec8-runtime.json
npm run dev:yale-historical-linguistics-2026 -- --port 3041
DECEMBER_PREVIEW_URL=http://localhost:3041 node scripts/check-december-layout.mjs /tmp/historical-dec8-layout.json yale-historical-linguistics-2026
PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks BROWSER_REPORT=/tmp/historical-dec8-browser.json node scripts/check-historical-browser.mjs
DECEMBER_OUTPUT_DIR=/tmp/yale-historical-review-20261208 node scripts/december-2026.mjs pdf yale-historical-linguistics-2026
DECEMBER_OUTPUT_DIR=/tmp/yale-historical-review-20261208 node scripts/december-2026.mjs notes yale-historical-linguistics-2026
swift -module-cache-path /tmp/presentations-swift-cache scripts/check-historical-pdf.swift /tmp/yale-historical-review-20261208/yale-historical-linguistics-2026.pdf
swift -module-cache-path /tmp/presentations-swift-cache /tmp/render-portuguese-review.swift /tmp/yale-historical-review-20261208/yale-historical-linguistics-2026.pdf /tmp/yale-historical-review-20261208/rendered
git diff --check
git fetch origin
git rev-list --left-right --count HEAD...origin/codex/yale-usp-presentations-20261201
```

Also ran a focused DOM/card-bounds check of the final shortened clause label in all four browser/font profiles, following the full suite. No browser screenshots were taken; visual inspection used rendered PDFs.

## What worked

- Build; all route/note checks; eight selected runtime outputs, literal annotation, equal-surface/different-annotation contrast, and word/clause orthographic renderings.
- Dev42-slide layout/assets check: zero flags after fixes. Final production full42-slide suite: Chrome158.0.8127.108, Firefox150.0.2, WebKit26.4, Chrome blocked-font1024×768 projector; zero visibility/layout/image/script/HTTP failures.
- Exact map hash, formal/key ordering, seven-part glosses and tables, literal annotation, three spellings, report-preview/full-page switching, focus/Escape, cycle structure and SVG text bounds, keyboard reveals/reload/zoom.
- Final shortened clause label and footer fit their card/canvas in all four profiles.
- Final PDF42pages: expected cover/date/credentials, embedded fonts, no export-error pages,14 links. Revised page renders visually reviewed, including report views, gloss layouts, cycle, resources, and inventory.
- Source/terminology review corrected “Relative nominalizer” to **Relational nominalizer**. Focused audience simulations preserve the distinction between encoded occurrence, exhaustive paradigm, workflow acceptance, and independent evidence.

## What failed and was resolved

- Sandboxed browser/PDF launch failed at macOS MachPort/local-port permissions; reran successfully with approved escalation.
- First dev check found stale image-glob references and crowded clause/backup inventory. Restarted preview to register new assets, moved clause cards into the left column, tightened the backup table, and shortened one card label. Final checks pass.
- An early report caption/link ran too low in the rendered view; shortened the explanation without reducing the actual feature table.

## Remaining questions and limits

- No remaining implementation blocker for this revision. Human rehearsal and visual approval remain the useful next steps.
- Public corpus/neologism reachability and code route are checked; the entire live interactive site, current coverage counts, and authenticated Studio session are not newly verified. Keep demo tabs prepared; report/Studio captures are the fallback.
- Existing Bettendorff source/record mismatch remains upstream and unmodified; do not turn stored `orébo` into a claim about a printed page that reads `orébe`.
- The report full page records no independent linguistic review despite its workflow “approved” label. This distinction remains in speaker notes and the source audit.
- Historical deck is not deployed. Branch publication does not update the existing Portuguese GitHub Pages release.

## Suggested next prompt

> Continue in /Users/kian/code/public-presentations on codex/yale-usp-presentations-20261201. Read AGENTS.md, its required wiki docs, then docs/agent/session-handoffs/2026-12-08-historical-outputs.md. Apply my next review only to the English historical talk. Preserve the correct author map, cited sources, formal/operator introduction before code, report-output identity, gloss guides, bootstrapping cycle, and45-minute route. Keep other decks and sibling repositories unchanged. Run focused checks and update the handoff. Deploy only if explicitly requested; do not merge or contact organizers.
