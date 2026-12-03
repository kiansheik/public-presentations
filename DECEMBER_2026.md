# Yale and USP presentations · December 2026

**3 December revision:** the four editable Slidev decks and presenter guides now use a fuller, source-led sequence and the UnB slate/gold visual language. Start with the [assessment](notes/december-2026/ASSESSMENT-20261203.md) and [continuation handoff](docs/agent/session-handoffs/2026-12-03-yale-usp-revision.md). New Lisa/Kevin/Claire correspondence was unavailable; current schedules remain provisional.

**Artifact status:** PDFs, extracted speaker notes, and QA manifests under `deliverables/december-2026/` are the **1 December snapshots**, not exports of the revised sources. They were deliberately not overwritten under the repo’s generated-file instruction. Use Slidev for this revision; create rehearsal exports in `/tmp` with the commands below.

The package includes four editable Slidev presentations, presenter guides, two classroom handouts, and a short Beinecke speaking guide. The author confirmed the **14 November 2026, 609-page manuscript** as the submitted qualification version, and the **UnB deck** as the prior Chorus material to adapt. The dissertation has not been edited.

## Open and rehearse

| Presentation | PDF snapshot (1 Dec; stale) | Revised editable source | Timing |
|---|---|---|---|
| Portuguese classes, 7 December | [Teaching deck](deliverables/december-2026/yale-portuguese-2026.pdf) | [Markdown](decks/yale-portuguese-2026.md) | 18 core + 2 optional + references; 25 min presentation, 14 min interaction, questions and margin |
| Historical linguistics, 8 December | [Research deck](deliverables/december-2026/yale-historical-linguistics-2026.pdf) | [Markdown](decks/yale-historical-linguistics-2026.md) | 25 core including references + 4 optional; about 44 min, adjustable discussion |
| Multilingual Encounters, 8 December | [Chorus discussion](deliverables/december-2026/yale-chorus-2026.pdf) | [Markdown](decks/yale-chorus-2026.md) | 14 core + 3 optional; 75-min activity plan or 50-min cut; exposition is part of that time |
| USP qualification, 16 December | [Qualification deck](deliverables/december-2026/usp-qualification-2026.pdf) | [Markdown](decks/usp-qualification-2026.md) | 23 core + 6 supplements; 28:15 modeled including transitions; 20-min cut |

The qualification duration is a rehearsal choice. The consulted Linguistics programme rules do not specify oral presentation length. Confirm the expected duration locally before final rehearsal.

## Notes and preparation

- [Portuguese presenter guide](notes/december-2026/portuguese-presenter.md) and [activity handout](notes/december-2026/portuguese-activity-handout.md).
- [Historical linguistics guide, full references, and demo instructions](notes/december-2026/historical-linguistics-notes.md).
- [Chorus presenter guide and full media credits](notes/december-2026/chorus-presenter.md) and [ten-minute preparatory reading](notes/december-2026/chorus-handout.md).
- [Beinecke speaking notes](notes/december-2026/beinecke.md), reusing selected Chorus slides.
- [Qualification preparation, likely committee questions, evidence-based responses, and rehearsal plan](notes/december-2026/qualification-preparation.md).
- [Source map](SOURCE_MAP.md), [remaining decisions](REVIEW.md), and [validation record](notes/december-2026/VERIFICATION.md).

Every slide has notes in its trailing HTML comment. Extracted copies are in `deliverables/december-2026/*-speaker-notes.md`. These copies are generated and still reflect 1 December. Edit deck comments; generate temporary copies for review before replacing the tracked release artifacts.

## Build and edit

Use the existing Node/npm environment. If dependencies are missing, run `npm ci`; the lockfile remains authoritative. PDF export requires the Playwright Chromium browser (`npx playwright install chromium` if it is not already present).

```sh
# All four new web builds
npm run build:december

# Current PDFs and notes for rehearsal, outside tracked release artifacts
DECEMBER_OUTPUT_DIR=/tmp/december-2026-review npm run export:december
DECEMBER_OUTPUT_DIR=/tmp/december-2026-review npm run notes:december

# One deck, editable local presenter view
npm run dev:yale-portuguese-2026
npm run dev:yale-historical-linguistics-2026
npm run dev:yale-chorus-2026
npm run dev:usp-qualification-2026

# One PDF
DECEMBER_OUTPUT_DIR=/tmp/december-2026-review node scripts/december-2026.mjs pdf usp-qualification-2026

# Core-only PDF, when wanted
npx slidev export decks/usp-qualification-2026.md --range 1-23 --output /tmp/usp-core.pdf

# Existing whole-repository build, now including all six active decks
npm run build

# Small actual grammar demonstration
python3 scripts/december-demo.py

# Geometry, image loading, and rendered-markup checks
node scripts/check-december-layout.mjs /tmp/december-layout.json

# Route arithmetic, slide order, required evidence, assets, and notes
node scripts/check-december-rehearsal.mjs
```

The demo uses sibling `../nhe-enga`; pass `--engine /path/to/nhe-enga` elsewhere. Its saved output and the larger 42-expression replay are available offline in `shared/december-2026/`. A successful replay is a computation check, not independent historical adjudication.

The web build goes to ignored `dist/`. Final PDFs and extracted notes are tracked in `deliverables/december-2026/`. Build logs and temporary rendered page images stay outside the repository. A macOS execution sandbox may need permission to launch Chromium or bind a local port; the normal Slidev commands themselves do not require a publishing account.

## Shared material

- `shared/december-2026/decks.json` is the four-deck manifest, reused by the existing whole-repository build.
- `styles/december-2026.css` supplies a scoped slate, ivory, and gold theme derived from UnB, with source-led cover and facsimile layouts. It does not restyle the old UnB or ENAPOL decks.
- `decks/slide-top.vue` supplies page numbers only for the new theme.
- `public/assets/december-2026/fonts/` bundles Charis SIL and its OFL license for Old Tupi and Portuguese characters without a font download.
- `decks/components/SharedImage.vue` imports locally bundled source images, including subfolders. Use `<SharedImage image="chorus/mimoso-1620-f59r-detail.png" alt="…" />`.
- `shared/december-2026/examples.json` owns repeated forms, glosses, translations, and source labels. `<EvidenceExample example="father" lang="pt" />` or `lang="en"` renders the same analytical record. The teaching variant `example="my-father" :simple="true"` omits specialist glosses; `:quiz="true"` hides translations for an activity.
- `shared/december-2026/references.bib` contains reusable bibliography entries. Full audience-specific source notes include page/folio locations, provenance, and media credits.

To correct a common example, edit the JSON, inspect all affected slides, and rerun PDF and notes exports. To change only one audience's explanation, edit its deck. Add or move slides with ordinary Slidev `---` separators, then update the route and timing notes. Do not convert a source spelling into a normalization without changing its label.

The decks use linked public video players; video is not bundled. All essential material works in the PDFs. The Portuguese food activity works with a closed package or the word alone until classroom policy and peanut-allergy precautions are confirmed.

This revision targets the existing GitHub branch. It does not deploy the site, contact organizers, or rewrite the dissertation.
