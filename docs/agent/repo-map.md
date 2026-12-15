# Repo Map

## December 2026 Yale and USP decks

- **Lisa’s class,8 December:** `decks/yale-chorus-2026.md` is now the61-slide English copy of UnB’s initial history/background sequence, with exact source mapping in [the translation audit](../../notes/december-2026/lisa-unb-translation-20261208.md). `.lisa26` refinements in `styles/yale-linguas-gerais-2026.css` preserve the existing UnB frames and fix English fit/theme conflicts; local Average/Oswald use isolated family aliases. No timed route. The former17-slide Chorus bank is in Git at `d98d833`, not the current deck.

- **Current historical revision:** 42 slides, scoped `.hist26` styles in `styles/yale-historical-2026.css`, local report/tree assets in `public/assets/december-2026/historical/`, and English enlargement in `decks/components/HistoricalSourcePage.vue`. [Guide](../../notes/december-2026/historical-linguistics-notes.md) and [source audit](../../notes/december-2026/historical-revision-20261207.md) record the 45/30-minute routes, genuine capture identity, and proposed applications.
- `HistoricalGlossKey.vue` provides the upper-right abbreviation tables. `HistoricalBootstrappingCycle.vue` adapts the ENAPOL cycle into English on23. The report output on18 uses exact crops and an unchanged full page; `HistoricalSourcePage.vue` accepts optional `expandedImage` for that full-page view. [December8 audit](../../notes/december-2026/historical-outputs-sources-20261208.md).
- `HistoricalBreadGloss.vue` supplies the exact report segmentation/gloss on the two daily-food slides. Formal notation and the operator key are slides13–14, before concrete code. The original Anchieta f.11r page is `historical/anchieta-1595-f11r.png`; the map reuses `portuguese/coastal-distribution-kian.png`, with its SHA-256 checked in production. [Feedback audit](../../notes/december-2026/historical-feedback-sources-20261207.md) records typography, variants, modern transition claims, and the source/record discrepancy.
- `scripts/historical-demo.py` replays eight selected outputs, literal dative annotations, and word/clause orthography from read-only siblings; `scripts/check-historical-browser.mjs` checks the local production deck in four browser/font profiles without screenshots; `scripts/check-historical-pdf.swift` checks all 42 PDF pages and fonts. Browser binaries from prior testing are under `/tmp/presentations-browser-checks`.

- [DECEMBER_2026.md](../../DECEMBER_2026.md) is the entry point for the four decks, December 1 PDF snapshots (currently stale), revised presenter guides, classroom handouts, Beinecke notes, and qualification preparation.
- `decks/yale-portuguese-2026.md`, `decks/yale-historical-linguistics-2026.md`, `decks/yale-chorus-2026.md`, and `decks/usp-qualification-2026.md` are the editable sources, with one trailing speaker-note comment per slide.
- `shared/december-2026/decks.json` supplies their manifest to the existing build; `examples.json` owns shared linguistic forms, labels, translations, and citations; `references.bib` supplies common bibliographic records. The two runtime JSON files preserve actual bounded execution and provenance.
- The Portuguese-only `styles/yale-portuguese-2026.css` scopes narrative/source layouts to `.pt26`; its 32-slide workshop plus optional slide 33 is documented in the December 6 handoff. `public/assets/december-2026/portuguese/` holds literal source pages/details and the publisher’s book cover; the `portuguese-*-20261206.md` source/media notes record provenance.
- `decks/components/ToreAudio.vue` supplies the local QR-linked chapter MP3 on Portuguese slide 28. `scripts/check-portuguese-audio.mjs` verifies actual playback/seek and automatic pause on navigation with external requests blocked; provenance is in `notes/december-2026/portuguese-tore-audio-20261206.md`.
- `decks/components/PrivateWorkshopVideo.vue` uses ignored `decks/.env.local` (`VITE_WORKSHOP_VIDEO_ID`) in development; the public build accepts the author’s link through **Preparar vídeo**, held in tab-only session storage. Print exports omit it. Never commit its actual value. `scripts/check-portuguese-video.mjs` verifies deliberate loading, stop/reset on slide changes, and absence from the production build; YouTube is stubbed in that test.
- `decks/components/PortugueseSourcePage.vue` keeps full-page Anchieta images in a half-page layout and opens them in a scrollable, keyboard-accessible dialog. `scripts/check-portuguese-clicks.mjs` verifies sequential reveal, reverse and zoom/Esc behavior, including the full dictionary entry and six-row conjugation capture.
- `styles/december-2026.css` is scoped to `.dec26` and imported before the Portuguese/historical refinements by `decks/styles/index.css`. It adapts UnB slate/gold colors and supplies `editorial-cover`, `archive-layout`, `archive-figure`, and source-reading styles. `decks/slide-top.vue` adds page numbers only to these decks.
- `decks/components/EvidenceExample.vue` renders canonical examples; `SharedImage.vue` loads recursive local assets from `public/assets/december-2026/`, including Charis fonts and cited source crops.
- `scripts/december-2026.mjs` builds, exports PDFs, or extracts notes for all four or one selected slug. `scripts/december-demo.py` reproduces the small grammar demo using the sibling grammar checkout. `scripts/check-december-layout.mjs [report-path] [optional-deck-slug]` visits every real slide at its final reveal state and checks DOM bounds, captions, loaded assets, rendered counts and notes without screenshots. Current Slidev dev mode has no `/print` route; hidden nodes cannot establish fit. Set `DECEMBER_PREVIEW_URL=http://localhost:3040` with a selected deck to check the actual existing preview; stale dev-server glob mappings can leave newly added images with empty URLs until restart. Portuguese checks block outside requests and reject nonlocal image URLs. Pass a `/tmp` path while reviewing. `DECEMBER_OUTPUT_DIR` redirects PDF/notes exports away from tracked release artifacts.
- `deliverables/december-2026/` contains tracked PDFs and extracted notes; `qa/` records final layout results and artifact hashes. `notes/december-2026/` contains source audits, presenter guides, independent advisory reviews, and the verification record.
- `shared/december-2026/rehearsal-routes.json` records six modeled routes for Portuguese, historical linguistics, and qualification; Lisa’s copied sequence has no timed route and retains a slide-count/notes/assets check; `scripts/check-december-rehearsal.mjs` checks arithmetic, order, protected evidence, image paths and notes. The four initial `notes/december-2026/review-*-20261203.md` reports record the style pass; three newer `review-*-brief-20261203.md` reports cover the supplied organizer context. `CONFIRMED_BRIEF.md` records current requirements and provenance; `ASSESSMENT-20261203.md` preserves the earlier assessment.
- [SOURCE_MAP.md](../../SOURCE_MAP.md) describes the related repositories, manuscript authority, source images, prior-deck reuse, and unresolved source identities. [REVIEW.md](../../REVIEW.md) consolidates author decisions.

- `decks/vite.config.ts` sets conservative JS/CSS compilation targets. `scripts/check-portuguese-pdf.swift` checks every exported page, embedded font programs and personal-video privacy using macOS PDFKit/CoreGraphics. `scripts/check-published-portuguese.mjs` checks the actual static/public build across browser engines, final slide states, font failure, display preferences, reveals, direct reloads and media. `scripts/build-all.mjs` supports `SLIDEV_DECKS` for publication scope and `SLIDEV_PORTUGUESE_PDF` / `SLIDEV_HISTORICAL_PDF` for per-deck download/no-JS fallbacks; production routes use hashes.

## Root Decks

- `decks/oficina-unb.md` is the active Oficina UnB deck and is built by `scripts/build-all.mjs`.
- `decks/enapol-2026-executable-grammar.md` is a short ENAPOL 2026 deck and is built by `scripts/build-all.mjs`.
- `oficina-tupi-antigo.md` is the original starter deck, renamed from `slides.md`.
- `lingua-geral-brasil.md` is a starter deck for a later presentation on Língua Geral.
- `anchieta-contexto.md` is a starter deck for a later presentation on Anchieta and colonial writing.

Each deck imports shared CSS with:

```html
<style src="./styles/custom.css"></style>
```

## Shared UI

- `AGENTS.md` is the repo-local instruction file for future agents. It points agents to the wiki and forbids Playwright screenshots unless the user explicitly requests them.
- `decks/components/DeckImage.vue` renders Oficina UnB image assets from `public/assets/oficina-unb/` through `import.meta.glob`. Use it inside `decks/oficina-unb.md` instead of raw `<img src="../public/...">` or `<img src="/assets/...">`.
- `decks/components/EnapolImage.vue` renders ENAPOL 2026 image assets from `public/assets/enapol-2026-executable-grammar/` through `import.meta.glob`; deck Markdown can use extensionless logical names, and real `.png`/`.jpg`/`.jpeg` files override SVG placeholders.
- `decks/styles/index.css` imports `../../styles/oficina-unb.css` as the global CSS entry for decks under `decks/`.
- `decks/styles/index.css` also imports `../../styles/enapol-2026-executable-grammar.css`.
- `components/QuoteSlide.vue` renders a quote slide with source and optional note.
- `components/PersonBio.vue` renders a speaker/person profile slide.
- `components/ContextTimeline.vue` renders a simple timeline slide.
- `styles/custom.css` defines shared layout classes used by the decks.
- `styles/oficina-unb.css` defines the Oficina UnB slide canvas, manuscript positioning, and quote typography.
- `styles/oficina-unb.css` also owns the half-split layout variables `--oficina-left-*` and `--oficina-right-*`.

## Assets

- `public/assets/oficina-unb/`
- `public/assets/enapol-2026-executable-grammar/`
- `public/assets/oficina-tupi-antigo/`
- `public/assets/lingua-geral-brasil/`
- `public/assets/anchieta-contexto/`
- `public/assets/shared/`

Use deck-specific folders for presentation-only assets and `shared/` for reusable maps, manuscripts, or images.

## Build And Deploy

- `README.md` documents the expected workflow for commands, deck structure, styling, image handling, and adding new decks.
- The December8 historical release is additive: only its directory and landing entry are copied into the existing clean Pages worktree. Do not replace the site with a one-deck build. [Publication handoff](session-handoffs/2026-12-08-historical-publication.md).
- `Makefile` wraps the common build and branch-deploy commands. `make deploy-gh-pages` builds `dist/`, copies it into a `.gh-pages` worktree, commits there with an automatic message, and pushes `HEAD` to the configured Pages branch. `make prepare-gh-pages` keeps the same flow without the push.
- `package.json` exposes one dev command per deck.
- `scripts/build-all.mjs` is the build loop. It builds UnB and ENAPOL plus the four entries imported from `shared/december-2026/decks.json`.
- The build output is `dist/index.html` plus one folder per deck.
- `.github/workflows/deploy.yml` installs with `npm ci` and runs `npm run build` as a CI build check. It does not deploy Pages.

To add a deck:

1. Add `decks/<slug>.md`.
2. Add an asset folder under `public/assets/<slug>/` if needed.
3. Add the deck to the `decks` array in `scripts/build-all.mjs`.
4. Add a `dev:<name>` and export script in `package.json` if useful.
5. Update `README.md` and this map.
