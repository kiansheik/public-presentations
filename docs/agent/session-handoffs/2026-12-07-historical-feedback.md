# Handoff · historical talk author feedback · 7 December 2026

## Goal

Apply Kian’s detailed review only to the English historical-linguistics talk, then incorporate his follow-up request for the dissertation’s formal notation and an operator table before concrete Pydicate code or trees. Preserve the successful corpus inventory and the 45-minute departmental brief. Keep the other presentations unchanged.

## Result

**42 slides /42 notes: 33 timed, resources34, backups35–42.** Modeled42:00 content +1:00 transitions +2:00 reserve; a30-minute route also passes. [Presenter guide](../../../notes/december-2026/historical-linguistics-notes.md) has exact checkpoints and a verified five-minute cut (19/20/25/28).

- Slide2 introduces the project rather than an isolated Tupi word. Slides3–4 give history, current reclamation, cited typology, and the exact Portuguese-deck map, correcting the preceding wrong-file attribution.
- Slide8 proposes a fixed-earlier-grammar comparison with Bettendorff, grounded in Navarro2012:383 and Barros2003:133. The earlier typo example is removed. Slide10 pairs Araújo’s contextual *orébe* with Anchieta1595 f.11r’s attested *orébe/orébo* paradigm.
- Slide11 translates the invocation before explaining its representations. **14 is the exact report tuple;15 is the operator key;18 is the first worked code.** Operator roles and order are not falsely universalized across classes.
- Slides17/19 have the report’s aligned gloss;18 shows the literal annotated evaluation. Other short Tupi examples now have meanings. Slide28 presents actual complete-clause output in three writing conventions. Slide33 asks specific evidential and experimental questions.

Review **http://localhost:3041/**; [formal model](http://localhost:3041/14), [operator table](http://localhost:3041/15), [annotated output](http://localhost:3041/18), [three clause renderings](http://localhost:3041/28). Presenter: **http://localhost:3041/presenter/**. The dev process remains running. Local production also remains available at **http://127.0.0.1:4178/public-presentations/yale-historical-linguistics-2026/**. No deployment.

Temporary PDF/notes/rendered review pages: `/tmp/yale-historical-feedback-20261207/`. PDF SHA-256: `180cd7788458bc6ce3e96653fce5bfdac452552da7c3ee911ba16b4e8b8ce02b`. Tracked deliverables remain unchanged.

## Files inspected

- AGENTS and its required wiki docs; current deck, completed Portuguese source/map, guides, route plan, components and styles.
- Read-only qualification `04-framework.tex`, `10-development.tex`, `11-prayer.tex`, `12-background.tex`, relevant source/programme material and author style guidance.
- Read-only realizer/lexicon/operator implementations and corpus expressions/records; actual annotated and orthographic outputs.
- Original Anchieta1595 PDF f.11r, Bettendorff1800 printed p.2, Navarro2012 printed383, Barros2003 printed133; modern typology and reclamation references recorded in the source note.

## Files changed

- Historical deck, scoped stylesheet, route entry, English source enlargement labels, and new `HistoricalBreadGloss.vue`.
- Unchanged full-page render `historical/anchieta-1595-f11r.png`; existing author map reused rather than copied again.
- `historical-demo.py`, historical browser/PDF checks.
- Historical presenter guide and audits, confirmed brief, December entry point, required wiki files and this handoff.

The audience-facing corpus inventory (previous slides4/5/6/8) was compared byte-for-byte before its note comments and is unchanged apart from slide position. Other deck sources and route data are unchanged. No sibling or tracked generated file was edited.

## Commands run

```sh
PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py --output /tmp/historical-feedback-runtime.json
node scripts/check-december-rehearsal.mjs
node scripts/december-2026.mjs build yale-historical-linguistics-2026
npm run dev:yale-historical-linguistics-2026 -- --port 3041
DECEMBER_PREVIEW_URL=http://localhost:3041 node scripts/check-december-layout.mjs /tmp/historical-feedback-layout.json yale-historical-linguistics-2026
PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks BROWSER_REPORT=/tmp/historical-feedback-browser.json node scripts/check-historical-browser.mjs
DECEMBER_OUTPUT_DIR=/tmp/yale-historical-feedback-20261207 node scripts/december-2026.mjs pdf yale-historical-linguistics-2026
DECEMBER_OUTPUT_DIR=/tmp/yale-historical-feedback-20261207 node scripts/december-2026.mjs notes yale-historical-linguistics-2026
swift -module-cache-path /tmp/presentations-swift-cache scripts/check-historical-pdf.swift /tmp/yale-historical-feedback-20261207/yale-historical-linguistics-2026.pdf
git diff --check
```

PDF pages were rendered with the existing temporary PDFKit/CoreGraphics helper. Changed pages received contact-sheet and full-size review. No Playwright screenshots were taken.

## What worked

- Eight surface checks, literal dative annotation assertion, unequal annotations for equal-output analyses, and three word plus three full-clause orthographic renderings pass. These are bounded computation checks.
- All12 route models pass. All42 dev slides have zero geometry, image, or raw-markup flags.
- All42 production slides pass **Chrome158.0.8127.108**, **Firefox150.0.2**, **WebKit26.4**, and Chrome with blocked fonts at projector dimensions: zero visibility/contrast/layout/image/script/HTTP flags. Actual keyboard reveals, reload, enlargement/Escape/focus restoration and subsequent navigation pass.
- Added targeted assertions for the correct map’s exact bytes, rendered math/operator table, seven aligned gloss chunks, literal morpheme tags, and three clause renderings. The author map hash is `5d7613ab27160abb65b35a2777f7e123f42248707ae381c51ed7ce4f0962be7d`.
- All42 PDF pages pass text/error/font checks, including mathematical fonts. Source/notation/gloss subtasks and a separate read-only content audit found no further substantive correction. These are internal preparation reviews, not external adjudication.

## What failed or required correction

- The preceding deck’s map caption named Kian while the image was `tupi-dist-mapa.jpg`. The correct asset is `portuguese/coastal-distribution-kian.png`, identical to the completed workshop’s image.
- A new map-wrapper class containing `language-` triggered code-style rendering and overflow. Renaming it restored the intended layout; final checks pass.
- A filename-based production assertion rejected the correct map because Vite deduplicated its identical UnB copy. Verification now checks the actual served PNG SHA-256, not an assumed output name.
- The local Bettendorff stored/generated food-request record ends *orébo*, but the inspected1800 source reads *orébe*. It cannot establish the requested cross-text opposition. The slide uses Anchieta’s real variant paradigm. [Detailed source note](../../../notes/december-2026/historical-feedback-sources-20261207.md) records locators, hashes and the discrepancy without upstream edits.

## Remaining questions

- Kian’s visual review and actual aloud pace. The route is modeled, not a measured rehearsal.
- Optional signed-in Studio preflight remains the earlier unverified item; authentic report captures provide the fallback. This revision does not change that status.
- Before any upstream Bettendorff correction, establish which edition the stored record purports to represent. The broad transition comparison is a prospective experiment, not a demonstrated breakpoint.
- The original Anchieta f.11r variant locator is verified. The precise locator for the separate pre-existing `anchietaSupe` crop remains unspecified; no new locator is invented for that crop.
- Publishing the historical revision is not performed. No merge or organizer messages.

## Suggested next prompt

> Continue in /Users/kian/code/public-presentations on codex/yale-usp-presentations-20261201. Read AGENTS.md and the required wiki docs, then docs/agent/session-handoffs/2026-12-07-historical-feedback.md. Apply my remaining feedback only to the English historical talk. Preserve the exact author map, cited typology, glosses, verified source identities, formal-model/operator introduction before concrete code, and45-minute route. Do not turn the Bettendorff stored/source discrepancy into a false attestation or edit upstream records without checking the actual edition. Keep the completed Portuguese presentation unchanged. Run the focused checks and update the handoff. Publish only if I explicitly request it; do not merge or contact organizers.
