# Yale and USP presentations · December 2026

**8 December Lisa revision:** [Old Tupi and línguas gerais](decks/yale-chorus-2026.md) is the full English copy of UnB’s selected history/background:61 slides, unchanged source images/content, technical analyses omitted, and no timing-based cuts. [Local preview](http://localhost:3042/) · [guide](notes/december-2026/chorus-presenter.md) · [handoff](docs/agent/session-handoffs/2026-12-08-lisa-unb-english.md). This revision is not published. The historical talk was published and successfully delivered; [its publication handoff](docs/agent/session-handoffs/2026-12-08-historical-publication.md) supersedes the older unpublished status below.

**7 December historical talk revision:** [Auto-gloss](decks/yale-historical-linguistics-2026.md) now follows the agreed English title and 45-minute departmental brief: archive and paired corpus, cited language profile, formal model/operator key, glossed ENAPOL analysis, Studio, then research/training/edition/teaching uses. **33 timed slides + resources + eight backups.** [Review locally](http://localhost:3041/) · [presenter view](http://localhost:3041/presenter/) · [guide](notes/december-2026/historical-linguistics-notes.md) · [handoff](docs/agent/session-handoffs/2026-12-07-historical-feedback.md). The user has delivered today’s presentations; Portuguese is unchanged. This research revision has not been deployed.

**6 December Portuguese workshop revision:** [Oficina de tupi antigo — 32 slides + listening bonus](decks/yale-portuguese-2026.md). A 7:40 personal introduction leads into English/Portuguese words, the complete indicative table and historical Portuguese reading. The ending includes further reading, sharing work in progress and @taco_chip. [Open the verified local preview](http://localhost:3040/) or read the [current handoff](docs/agent/session-handoffs/2026-12-06-portuguese-workshop.md). An optional [personal-video bonus](http://localhost:3040/33) follows the closing; its unlisted address is kept local. [Bonus handoff](docs/agent/session-handoffs/2026-12-06-portuguese-listening-bonus.md). The other three deck sources remain unchanged.

**3 December brief alignment:** Claire’s direct emails and Kian’s supplied planning synthesis are incorporated in the [current delivery brief](notes/december-2026/CONFIRMED_BRIEF.md). The research talk is **9:30, 37 Hillhouse G-08, about 45 minutes plus discussion**. Chorus is a selectable source bank for a shared class with Anna, not a 75-minute lecture. The UnB source-led style remains. Start with the [latest handoff](docs/agent/session-handoffs/2026-12-03-organizer-brief-alignment.md); the [earlier assessment](notes/december-2026/ASSESSMENT-20261203.md) records the preceding stylistic pass.

**Artifact status:** PDFs, extracted speaker notes, and QA manifests under `deliverables/december-2026/` are the **1 December snapshots**, not exports of the revised sources. They were deliberately not overwritten under the repo’s generated-file instruction. Use Slidev for this revision; create rehearsal exports in `/tmp` with the commands below.

The package includes four editable Slidev presentations, presenter guides, two classroom handouts, and a short Beinecke speaking guide. The author confirmed the **14 November 2026, 609-page manuscript** as the submitted qualification version, and the **UnB deck** as the prior Chorus material to adapt. The dissertation has not been edited.

## Open and rehearse

| Presentation | PDF snapshot (1 Dec; stale) | Revised editable source | Timing |
|---|---|---|---|
| Portuguese classes, 7 December | [Teaching deck](deliverables/december-2026/yale-portuguese-2026.pdf) | [Markdown](decks/yale-portuguese-2026.md) | 32 core + 1 optional bonus; 39:00 modeled content, 2:00 transitions, 9:00 open discussion within 50 min |
| Historical linguistics, 8 December | [Research deck](deliverables/december-2026/yale-historical-linguistics-2026.pdf) | [Markdown](decks/yale-historical-linguistics-2026.md) | 33 timed + resources + 8 discussion backups; 42 min content + 1 min transitions + 2 min reserve |
| Multilingual Encounters, 8 December | Current local review: `http://localhost:3042/`; tracked PDF is the old source bank | [English UnB background](decks/yale-chorus-2026.md) | 61 copied/translated history slides; no timing-based cuts; author chooses where to stop |
| USP qualification, 16 December | [Qualification deck](deliverables/december-2026/usp-qualification-2026.pdf) | [Markdown](decks/usp-qualification-2026.md) | 23 core + 6 supplements; 28:15 modeled including transitions; 20-min cut |

The qualification duration is a rehearsal choice. The consulted Linguistics programme rules do not specify oral presentation length. Confirm the expected duration locally before final rehearsal.

Local previews started for this review (they require the local processes to remain running):

- [Portuguese workshop](http://localhost:3040/) · [research talk](http://localhost:3041/)
- [Lisa’s class: Old Tupi and línguas gerais](http://localhost:3042/) · [qualification](http://localhost:3043/)

Use `/presenter/` on the same port for notes. To restart the four previews, run the commands below in separate terminals.

## Notes and preparation

- [Portuguese presenter guide](notes/december-2026/portuguese-presenter.md) and [word and source sheet](notes/december-2026/portuguese-activity-handout.md).
- [Historical linguistics guide, full references, and demo instructions](notes/december-2026/historical-linguistics-notes.md).
- [Lisa’s class guide and UnB source mapping](notes/december-2026/chorus-presenter.md). The [earlier Chorus handout](notes/december-2026/chorus-handout.md) remains separate.
- [Earlier Beinecke speaking notes](notes/december-2026/beinecke.md); their slide references belong to the former Chorus source bank, preserved in Git at `d98d833`.
- [Qualification preparation, likely committee questions, evidence-based responses, and rehearsal plan](notes/december-2026/qualification-preparation.md).
- [Current delivery brief](notes/december-2026/CONFIRMED_BRIEF.md), [Portuguese brief review](notes/december-2026/review-portuguese-brief-20261203.md), [research brief review](notes/december-2026/review-historical-brief-20261203.md), and [Chorus brief review](notes/december-2026/review-chorus-brief-20261203.md).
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
npm run dev:yale-portuguese-2026 -- --port 3040
npm run dev:yale-historical-linguistics-2026 -- --port 3041
npm run dev:yale-chorus-2026 -- --port 3042
npm run dev:usp-qualification-2026 -- --port 3043

# One PDF
DECEMBER_OUTPUT_DIR=/tmp/december-2026-review node scripts/december-2026.mjs pdf usp-qualification-2026

# Core-only PDF, when wanted
npx slidev export decks/usp-qualification-2026.md --range 1-23 --output /tmp/usp-core.pdf

# Existing whole-repository build, now including all six active decks
npm run build

# Historical talk: seven outputs and orthographic renderings
PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py

# Earlier small father example
python3 scripts/december-demo.py

# Geometry, image loading, and rendered-markup checks
node scripts/check-december-layout.mjs /tmp/december-layout.json
# Portuguese only
node scripts/check-december-layout.mjs /tmp/portuguese-layout.json yale-portuguese-2026

# Check the actual preview too; a fresh temporary server cannot expose a stale asset map
DECEMBER_PREVIEW_URL=http://localhost:3040 node scripts/check-december-layout.mjs /tmp/portuguese-preview.json yale-portuguese-2026

# Portuguese keyboard reveals and source-page enlargement
node scripts/check-portuguese-clicks.mjs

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

Some decks use linked public video players; video is not bundled. The revised Portuguese talk has no scheduled video. All essential material works in the PDFs. The Portuguese food activity works with a closed package or the word alone until classroom policy and peanut-allergy precautions are confirmed.

This revision targets the existing GitHub branch. It does not deploy the site, contact organizers, or rewrite the dissertation.
