# Handoff · English historical linguistics · 7 December 2026

## Goal

Improve only the historical talk for Yale’s linguistics department: the exact title Kian sent Claire, 8 December at 9:30 in 37 Hillhouse G-08, about 45 minutes followed by discussion. Preserve the successful Portuguese visual language; explain historical sources, corpus methodology, executable analysis, and useful outputs. Prepare for feedback before the 16 December qualification.

## Result

**39 slides with 39 notes**: 30 timed, one resources screen, eight optional references. **42:00 content + 1:00 transitions + 2:00 reserve**. A 30-minute contingency and a five-minute interruption cut are documented. The source sequence is broader and concrete; the ENAPOL daily-food request connects source to grammatical composition. Studio is now in the core toward the end. Its actual report captures and source-based correction demonstrate why a stored reference is revisable. Orthographies and actual lesson examples follow, alongside clearly proposed reading-edition and training-data uses. Research questions close the talk.

Review:

- **http://localhost:3041/**; presenter **http://localhost:3041/presenter/**; overview **http://localhost:3041/overview/**. The dev process is kept running.
- Local production **http://127.0.0.1:4178/public-presentations/yale-historical-linguistics-2026/**, also kept running; no remote deployment.
- Temporary PDF and extracted notes: `/tmp/yale-historical-review-20261207/`. PDF SHA-256: `333108c41e33d4c3fb172c4e37ac2071e3a96f54b2fd6e8ebfa854a43918d8a1`.
- [Presenter guide](../../../notes/december-2026/historical-linguistics-notes.md), [source audit](../../../notes/december-2026/historical-revision-20261207.md).

## Files inspected

- `AGENTS.md`; required `docs/agent/` entry/current-state/map/open-questions; prior handoffs; December brief, assessment, source map, research guide/audit and route manifest.
- Historical, Portuguese, UnB, and ENAPOL deck sources; shared examples, images, build/export code, components and scoped styles.
- Read-only `../latex/AUTHOR_STYLE.md`, qualification source/background/framework/development/Studio/evaluation/programme material and authentic report assets; existing teaching examples under `author-followup-20261114`.
- Read-only sibling `nhe-enga` lexicon/grammar/orthographic mapping, `oldtupicorpus` historic expressions and source/record conventions; Studio README/current-state/help and authoring/reference documentation. Exact heads and copied-asset hashes are in the source audit.
- Public dictionary, Studio help, Yale MacMillan article. Computer-use browser host was unavailable; authenticated Studio was not inspected.

## Files changed

- `decks/yale-historical-linguistics-2026.md`: rewritten English narrative, exact agreed title, notes, reveals, links and backups.
- `styles/yale-historical-2026.css`, style import, `HistoricalSourcePage.vue`, four unchanged copied report/ENAPOL assets under `public/assets/december-2026/historical/`.
- `scripts/historical-demo.py`, `check-historical-browser.mjs`, `check-historical-pdf.swift`; rehearsal checker recognizes the new image wrapper.
- Research entry only in deck and timing manifests. Other decks’ route data is unchanged.
- Presenter guide, source audit/addendum, confirmed brief, `DECEMBER_2026.md`, wiki current-state/map/open-questions/log, this handoff.

## Commands run

```sh
git fetch origin
git pull --ff-only
node scripts/december-2026.mjs build yale-historical-linguistics-2026
npm run dev:yale-historical-linguistics-2026 -- --port 3041
node scripts/check-december-rehearsal.mjs
PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py --output /tmp/historical-demo-20261207.json
DECEMBER_PREVIEW_URL=http://localhost:3041 node scripts/check-december-layout.mjs /tmp/historical-layout-20261207.json yale-historical-linguistics-2026
DECEMBER_OUTPUT_DIR=/tmp/yale-historical-review-20261207 node scripts/december-2026.mjs pdf yale-historical-linguistics-2026
DECEMBER_OUTPUT_DIR=/tmp/yale-historical-review-20261207 node scripts/december-2026.mjs notes yale-historical-linguistics-2026
PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks node scripts/check-historical-browser.mjs
swift -module-cache-path /tmp/presentations-swift-cache scripts/check-historical-pdf.swift /tmp/yale-historical-review-20261207/yale-historical-linguistics-2026.pdf
git diff --check
```

The strict local production server serves `/tmp/historical-static-20261207`, with a `public-presentations/yale-historical-linguistics-2026` symlink to the research `dist` directory. It uses `python3 -m http.server 4178 --bind 127.0.0.1 --directory /tmp/historical-static-20261207`. PDFKit/CoreGraphics rendered all 39 pages into temporary PNGs; contact sheets and full-size examples were inspected. These are PDF renders, not browser screenshots.

## What worked

- The branch was already correct and clean at the start; fetch/pull were fast-forward safe and already up to date. No local work discarded.
- Seven current surface assertions, annotation inequality for the two nominalization analyses, and three orthographic outputs pass. Imported Python hashes identify the executed source. This does not establish linguistic correctness or whole-corpus coverage.
- All 12 route models pass, including historical 45/30-minute routes. All 39 dev slides render with no geometry/asset/raw-markup flags.
- Final production test: all 39 slides in **Chrome 158.0.8127.108**, **Firefox 150.0.2**, **WebKit 26.4**, plus Chrome with blocked fonts at projector dimensions. Zero text visibility, geometry, image, script, or local HTTP flags. Outside requests blocked. Actual keyboard buildup, reload, diagram enlargement, Escape/focus restoration, and subsequent navigation pass.
- All 39 final PDF pages contain expected text and no export-error content; fonts are embedded. All pages received PDF render inspection; code-label contrast and the revision diagram were re-rendered after fixes. Logs/reports remain in `/tmp/historical-*`.
- Only the intended research source and scoped shared integration/docs changed. Portuguese, Chorus, qualification, dissertation, other siblings and tracked generated exports are preserved.

## What failed and was corrected

- An unqualified Chorus asset path produced one broken image; corrected the `chorus/` prefix.
- A full-tree caption extended below the safe region; reduced its display height while retaining the enlargement option.
- Raw HTML code with a blank line parsed as Markdown and failed compilation; replaced it with a stable inline code panel. The failed draft PDF was regenerated and checked for error pages.
- Inline code inherited a light theme background, leaving pale text. Visual and computed-contrast checks exposed it; a sufficiently specific scoped override fixes it. The final four-profile pass is after this correction.
- Firefox/WebKit were not in the default cache; reused the prior installation via `PLAYWRIGHT_BROWSERS_PATH` instead of changing dependencies.
- Live authenticated Studio could not be tested because computer-use browser access was unavailable. The current code/help were inspected, and authentic captures remain the presentation fallback. No fabricated live result.

## Remaining questions

1. Kian’s visual review and aloud rehearsal. Modeled allocations do not establish delivery pace.
2. Optional signed-in Studio preflight: prepare the source passage before class and substitute a short read-only walkthrough for part of slides 21–23. Return to captures within 20 seconds if access fails.
3. Precise Anchieta folio for the existing dative crop, and the previously unresolved VLB locator. No invented locator is displayed.
4. Publication of this revised talk is not performed. The prior publication request covered Portuguese; keep this draft separate until Kian asks to ship it.
5. Incorporate only actual Yale feedback into qualification preparation. No future response, endorsement, learning gain, or trained-model result has been assumed.

## Suggested next prompt

> Work in /Users/kian/code/public-presentations on codex/yale-usp-presentations-20261201. Fetch and pull --ff-only without discarding local work. Read AGENTS.md and its required docs, then docs/agent/session-handoffs/2026-12-07-historical-linguistics.md and notes/december-2026/historical-linguistics-notes.md. Revise only the English historical talk using my visual/rehearsal feedback. Preserve the agreed title, 8 December 9:30 Yale details, 45-minute source-first argument, real ENAPOL/report examples, and explicit distinctions between current outputs and proposed work. Keep the completed Portuguese presentation unchanged. If I request publication, build and test the exact release and preserve the existing public decks. Update the wiki/handoff and run the documented focused checks. Do not merge or message organizers.
