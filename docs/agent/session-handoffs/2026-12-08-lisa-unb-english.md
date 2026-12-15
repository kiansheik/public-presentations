# Lisa’s class · English UnB history copy · 8 December 2026

## Goal

Copy and translate UnB’s existing Tupi/línguas gerais history/background for Lisa’s class. Preserve content, images, citations, and order; omit technical linguistic analysis; fix the cover and English formatting. Lisa has her own Chorus Brasilicus slides. Kian explicitly says not to cut for time: he will choose where to stop.

## Result

`decks/yale-chorus-2026.md`: **61 English slides /61 notes**, copied from UnB1,3–35,37–55,60–67. The original roadmap2, regional consonant paradigm36, and negation56–59 are omitted; the sequence stops before prayer/grammar analysis68+. The initial background does not include later revival/tool sections. All31 image uses (25 distinct files) remain the same. No new historical claims or imagery.

The source bank previously at this slug is preserved at Git commit `d98d833`. Its numbered routes no longer apply. The current deck has no timing model. The delivered Portuguese and historical decks, original UnB/ENAPOL, qualification source, sibling repositories, tracked PDF exports, and `.gh-pages` remain unchanged. This revision is not a Pages deployment.

Review: **http://localhost:3042/** · **http://localhost:3042/presenter/**. Dev server session50876 was started on3042. Local static production check: `http://127.0.0.1:4178/public-presentations/yale-chorus-2026/`. The existing static server serves a new temporary symlink to this deck’s ignored `dist` folder.

Temporary PDF and notes: `/tmp/lisa-unb-review-20261208/`. PDF SHA-256: `377284666f5ca81a089e26a44af8fa26ec01bec88687d98fe90d02732dd6a6c9`.

## Files inspected

- `AGENTS.md`; agent index/current-state/repo-map/open-questions.
- `decks/oficina-unb.md`, former `decks/yale-chorus-2026.md`, `DeckImage.vue`, style imports, `styles/oficina-unb.css`, `styles/december-2026.css`.
- December manifest/routes, presenter guide, confirmed brief, existing build/export/layout/rehearsal/browser/PDF checking scripts.
- All selected UnB slide records and English translations; rendered61-page PDF and production DOMs.

## Files changed

- Lisa deck and `decks/styles/index.css`; new scoped `styles/yale-linguas-gerais-2026.css`.
- Four local Average/Oswald font/license files in `public/assets/december-2026/fonts/`. Isolated font aliases avoid restyling other decks; `font-display: swap` preserves fallback text.
- December deck manifest and Lisa’s rehearsal entry (61 slides, empty routes).
- `DECEMBER_2026.md`, `notes/december-2026/CONFIRMED_BRIEF.md`, `chorus-presenter.md`, and new `lisa-unb-translation-20261208.md` with every slide’s source mapping.
- Agent current-state/repo-map/open-questions/log and this handoff.

## Commands run

- `git status`, branch/log inspection, `git fetch origin`, branch divergence check; initial source branch and origin matched at `d98d833`.
- Targeted `rg`/reads; `@slidev/parser` extraction and exact active-tag/attribute/image comparisons. Translation artifacts/checker scripts live only in `/tmp/lisa-unb-translation/`.
- `node scripts/december-2026.mjs build yale-chorus-2026`.
- `node scripts/check-december-rehearsal.mjs`.
- `npm run dev:yale-chorus-2026 -- --port 3042`.
- `DECEMBER_PREVIEW_URL=http://localhost:3042 node scripts/check-december-layout.mjs /tmp/lisa-layout-final.json yale-chorus-2026`.
- `DECEMBER_OUTPUT_DIR=/tmp/lisa-unb-review-20261208 node scripts/december-2026.mjs pdf yale-chorus-2026` and the corresponding `notes` command.
- Swift PDFKit/CoreGraphics temporary check and render scripts, plus PDF image review. No Playwright screenshots.
- `PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks BROWSER_REPORT=/tmp/lisa-unb-translation/browser-final-report.json node /tmp/lisa-unb-translation/check-browser.mjs`.
- `git diff --check`; explicit source commit and push on `codex/yale-usp-presentations-20261201`.

## What worked

- Build, route/notes/assets integrity, exact source-image/layout-attribute parity, and the documented61-slide geometry check pass with zero bounds/image/raw-markup flags.
- The61-page PDF has embedded fonts, correct date/credentials, six links, and no export-error pages. Slide53 intentionally contains only the two source images. All pages received visual review; changed layouts were rerendered and rechecked.
- All244 slide/profile states (Chrome158, Firefox150, WebKit26.4, Chrome with fonts blocked at1024×768) have zero visibility/contrast/canvas-clipping/missing-image/local-HTTP/final-script-error flags. Reload/navigation work in all profiles; all external requests were blocked. Only the optional Slidev CDN favicon tried to load externally.
- The strict supplementary checker retains conservative text-line-box intersections (font ascent/descent), so it exits1 despite zero content/asset/visibility failures. PDF review of the cover, witness labels, Anchieta labels and numbered Daniel slide found no colliding painted text. This is recorded as a diagnostic limitation, not silently called a clean overlap check. Raw reports and browser-review.md remain under the temporary translation folder.

## What failed and was fixed

- Removing a cover topic left an indented blank line that broke Vue’s HTML parsing. Removed that line; rebuilt and re-exported. The initial exporter still created an error PDF, which was replaced and then explicitly checked for error text.
- Theme defaults made `language-*` bibliography cards and some quotations pale-on-white, and divider titles too dark. Scoped formatting restores the intended UnB colors, fixes bibliography flow, and fits English headings/source pages without cutting text.
- Initial geometry flags included the two full-page images, a negative Cardim image offset, near-edge image frames and the final footer. All are fixed in this deck’s scoped CSS.
- Python’s local TLS trust configuration failed when downloading fonts. System curl downloaded the same HTTPS sources with certificate verification enabled; bundled license/font formats were checked.
- An earlier WebKit `NotAllowedError` was traced by instrumentation to optional `navigator.wakeLock.request`, not a slide load failure. It did not recur in the final run; the trace is retained.
- PDFKit extracts the variable-font cover’s “Old Tupi” in split glyph order. Visual rendering is correct; the temporary checker uses the unbroken “Tupi” token plus date/credentials and visual cover review.

## Remaining questions

No duration or language decision blocks this translation. Kian should review the local deck and choose where to stop. Publishing this Lisa revision would be a separate requested action; do not infer it from the historical talk’s earlier deployment. Older tracked exports and previous Chorus/Beinecke numbered references remain historical, with the current guide explaining their identity.

## Suggested next prompt

“Review the English Lisa deck at http://localhost:3042/. Keep the copied UnB history and source images intact. Read docs/agent/session-handoffs/2026-12-08-lisa-unb-english.md and notes/december-2026/lisa-unb-translation-20261208.md before making any requested translation or formatting adjustments. Do not shorten it for a time budget.”
