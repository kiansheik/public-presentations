# Source map for Yale and USP, December 2026

Initial audit: 1 December 2026. Revision reuse recorded 3 December below. This is a working provenance register, not a claim of advisor approval. Presentation entry points retain Slidev and the existing `decks/`, `styles/`, and `public/assets/` organization.

## Authority and reuse

| Material | Location | Reliability and reuse decision | Decks |
|---|---|---|---|
| Current doctoral source | `../latex/doctoral-qualification/qualification.tex`, `chapters/`, `references.bib` | Controlling local academic account, dated 14 November. The author confirmed this as the submitted version in the 1 December session. | B, D |
| Complete current PDF | `../latex/build/qualification/qualification.pdf` | SHA-256 `407ca82693ef0172da0adb45405e2c8697656afab45c4c5bfb76336a16013598`, matches current 609-page delivery record. `../latex/artifacts/qualification/doctoral-qualification.pdf` was already deleted in the worktree; preserve that unrelated change. | B, D |
| Author style and Finbow feedback | `../latex/AUTHOR_STYLE.md`; `../latex/docs/qualification/revision2/author-review-20261114/`; `../latex/docs/agent/open-questions.md` | Use actual instructions, concrete examples before formalism, specific limitations. The latest advisory review is not Finbow's approval. Eight partial research questions remain. | All |
| UnB workshop | `decks/oficina-unb.md`, `public/assets/oficina-unb/`, `styles/oficina-unb.css` | Reusable sources, facsimiles, lexical activities, and historical terminology. Older content must be checked against November manuscript. Chorus images exist; no full Chorus sequence located in the active deck. | A, C |
| ENAPOL 2026 | `decks/enapol-2026-executable-grammar.md`, `notes/enapol-2026-executable-grammar.md`, `public/assets/enapol-2026-executable-grammar/` | Reuse grammar-demo structure and actual source images. Do not reuse `TODO_` placeholder assets or transfer old validation claims. | B, D |
| Earlier qualification / personal history | `../latex/qualification/part1/personal_history.tex`, `../latex/qualification/` | Author account documents move to Brazil in 2022 and USP entry in August 2024. Useful for personal introduction, not current doctoral argument. CELPE-Bras result/date requires evidence. | A |
| Corpus and tokenizer | `../oldtupicorpus/{historic,tokenizer,ground_truth,authoring,docs}` | Read-only inspection. Distinguish source transcription, normalization, proposed analysis, and adjudication. No aggregate coverage claim without a dated denominator. | B, D |
| Grammar and dictionary | `../nhe-enga/{pydicate,tupi,docs}` | Inspect actual modules and reproduce bounded examples. Current runtime output does not prove historical correctness. | A, B, D |
| Studio | `../pydicate-studio/{README.md,python,src}`; manuscript `assets/studio-*.png` | Reuse existing genuine screenshots with capture provenance. Do not imply current end-to-end browser verification. | A, B, D |
| Primary historical sources | Manuscript bibliography and source-linked appendices; `../oldtupicorpus/historic/` | Anchieta 1595; Figueira edition must be specified; Araújo 1618 and 1686 independently; VLB edition/page required. | B, C, D |
| Chorus documentary record | Existing UnB `chorus.png`, `chorus.jpeg`, `facsimile.png`, `rendtrans.png`; local Relación excerpt, 1619 Tragicomedia scan, and project documents in Downloads | Relación f. 59r and Tragicomedia ff. 10r–10v inspected. Exact Copia contents remain unverified; see the detailed Chorus audit. | C, Beinecke |
| Yale collaboration | Manuscript `references.bib` entries `yale2026chorus`, `unb2026ressonancias`, `voigt2026invitation` | Verify public event and project pages. User's supplied schedule controls planning; no messages sent to organizers. | C, Beinecke |
| Qualification regulations | `usp8404` and `uspqualprocedure` bibliography entries | Read programme-specific rules before fixing duration. Other USP programmes' rules are not substitutes. | D |

## Architecture and editing contract

- Four editable Markdown entry points: `decks/yale-portuguese-2026.md`, `decks/yale-historical-linguistics-2026.md`, `decks/yale-chorus-2026.md`, and `decks/usp-qualification-2026.md`.
- Shared scoped theme `styles/december-2026.css`, imported by `decks/styles/index.css`. Use headmatter `theme: default`, `layout: default`, `defaults: { class: dec26 }`, `class: dec26`, `aspectRatio: 16/9`, `canvasWidth: 1200`.
- Plain Markdown headings and prose; `.cols` for two columns, `.source` for short slide citations, `.kicker` for context, `.large` for a short highlighted example. No remote fonts or remote images required for export.
- `SharedImage` resolves reusable assets under `public/assets/december-2026/`; `EvidenceExample` reads canonical examples in `shared/december-2026/examples.json` (IDs agreed during integration). Existing `DeckImage` and `EnapolImage` remain available.
- Speaker notes are HTML comments after each slide. Supplemental printable notes and sources live under `notes/december-2026/`.
- Orchestrator owns shared files and build integration. Each author owns one deck and its notes. Drafts contain complete core sequences and clearly separated optional slides. PDFs go to `deliverables/december-2026/`.
- Source audit supplements belong in `notes/december-2026/sources-*.md`; unresolved author decisions are consolidated in `REVIEW.md`.

## Open verification tasks at the December 1 delivery

The author confirmed the November manuscript and the UnB deck as the prior Chorus presentation. The lyric/translation comparison, public media attribution, two Bowern readings, programme-specific duration check, and focused computational replay are complete. Final slide-render review is recorded in the review files. The exact Beinecke Copia, event end time, playback choices, and qualification speaking duration remain for confirmation.


## Detailed audits and current execution

- [Portuguese class sources](notes/december-2026/sources-portuguese.md): dictionary-supported loanwords, personal chronology, optional lesson media, and the food-policy condition.
- [Historical linguistics](notes/december-2026/sources-historical.md): exact source/analysis distinctions, Bowern readings, and bounded runtime reproduction.
- [Chorus](notes/december-2026/sources-chorus.md): source/copy identities, the two printed lyric passages, full credit and rights context, and scan hashes. The author confirmed that the UnB deck, including its older history, is the relevant prior presentation.
- [Qualification](notes/december-2026/sources-qualification.md): submitted report, advisor questions, programme rules, and current limitations.

Local checkout heads inspected on 1 December: latex `3e97c64921ac375de6a0411f8996cf8dc6ee735f`; nhe-enga `3a4f41e08281f8f2c44243f031535a91b0875997`; oldtupicorpus `4badc444ac79c0d7900355381b8c5a4b64e1300c`; pydicate-studio `f02c78adc792bd0d7e74f02293944c2a03cf4c28`. A head alone does not describe uncommitted runtime inputs; the actual imported Python hashes are preserved in `shared/december-2026/runtime-replay.json`.

The fresh replay passed 42 specified output checks and five structural/annotation comparisons. The separate two-expression classroom demonstration also passed. No full corpus refresh, independent historical adjudication, community outcome evaluation, or new Studio UI acceptance is claimed.

## Shared asset provenance

The invocation crops, Studio views, Araújo title, and memẽ source image are unchanged copies of `../latex/doctoral-qualification/assets/` files, with their source titles/locators on slides. Charis SIL files and their OFL license are copied from the same manuscript asset folder. Chorus source images have their separate detailed audit. Existing UnB images remain in their original location and are referenced through DeckImage. No decorative generated images are needed for these evidence-centered decks.

## Initial 3 December reuse and context boundary (historical pass)

The new source layouts reuse `anchieta-arte-grammatica.png` in the teaching, historical, Chorus, and qualification decks; `melhor.png` brings the UnB *viva voz* passage into Chorus; the Portuguese deck uses the attributed Potiguara Toré page; the qualification deck uses the existing dictionary capture. Repeated images across different talks are intentional. Existing Araújo and Chorus scans supply the new covers. No new image was fabricated or altered.

The USP slide 10 query now comes from the submitted manuscript §3.11 (`11-prayer.tex`): patient nominalization in `imoetepyramo` and `serekomemûãmbyramo`. It illustrates retrieval of assigned analyses, not automatic category discovery. The detailed qualification source map is updated.

The four dated editorial reviews distinguish source-supported changes from modeled audience reactions. New conversations with Lisa, Kevin, and Claire were not retrieved; no requirements are attributed to them beyond the December 1 planning record. The public Beinecke listing was rechecked December 3 and still gives 16:00–17:15; a newer direct organizer instruction would control. See the [assessment](notes/december-2026/ASSESSMENT-20261203.md).

## Organizer-brief follow-up on 3 December

The user subsequently supplied two direct Claire emails and a planning synthesis for the other events. [CONFIRMED_BRIEF.md](notes/december-2026/CONFIRMED_BRIEF.md) resolves authority and timing; it supersedes the previous missing-context paragraph. Only concise requirements are stored here, not private messages. Claire’s direct 9:30 announcement overrides 9:25 in the synthesis. Corpus building, documentation, computation and evidence now drive the main research narrative.

The research deck expands to 32 slides: 21 timed, one reference screen, and 10 discussion backups. It follows the actual `araujo_catecismo_1686:0004` record from page 1/scan 37 through editorial decisions and execution. Public corpus surfaces are rendered from authored expressions and are not represented as a complete diplomatic transcription. Studio screenshots show a different record (`0067`, page 5/scan 41) and are labeled as optional interface context. The fresh two-output demonstration passed; the larger 42-output result remains dated 1 December.

The Chorus source bank retains 17 slides but removes the assumption of a 75-minute Kian allocation. Its default prepared selection is 12 minutes including a question and hand-back; supporting history and music remain optional. Beinecke follows the supplied 16:00–17:30 plan. No exact Copia shelfmark or content claim was added after catalogue retrieval failed.

## Portuguese personal-story revision on 6 December (preceding version)

The author supplied the full personal trajectory and requested short slides, source-led history and no assigned audience exercises. The new [Portuguese source overview](notes/december-2026/sources-portuguese.md) links the three detailed checks: English loanwords, dictionary etymologies and literal source-page images, and Anchieta reading. The dictionary now supports the displayed decompositions rather than relying only on Aulete. Page reproductions retain edition identities; they are not all original manuscript images. No private chats or invented photographs were used.

The 31-slide Portuguese deck adds a scoped `.pt26` stylesheet and new assets under `public/assets/december-2026/portuguese/`. Source credits stay readable; autobiographical provenance and editorial guidance move to comments. The other three deck sources and shared linguistic examples are unchanged. Temporary review exports use `/tmp/portuguese-review-20261206/`; tracked generated artifacts remain December 1 snapshots.

## Portuguese visual/reveal revision, later on 6 December

The current deck has **30 slides**. Added [media provenance](notes/december-2026/portuguese-media-20261206.md), [full-page Anchieta reading collation](notes/december-2026/portuguese-anchieta-reading-20261206.md) and [quarar/toponym audit](notes/december-2026/portuguese-toponyms-20261206.md). Eight real Commons photos and two current public source screenshots are bundled locally. `PortugueseSourcePage.vue` supplies accessible page enlargement while preserving whole-page thumbnails and delayed reading aids. No private messages or historical personal photographs were fabricated. Temporary exports now use `/tmp/portuguese-visual-review-20261206/`.

## Portuguese workshop revision, final sequence on 6 December

Current source: **Oficina de tupi antigo, 32 slides**. Reordered the biography, loanwords, paçoca warning, grammar and historical reading; added the author's [map/provenance](notes/december-2026/portuguese-map-20261206.md), complete [indicative-table captures](notes/december-2026/portuguese-conjugation-20261206.md), fish/hook photographs and a personal closing about sharing research. All images are local. The old running preview had stale `import.meta.glob` mappings and empty image URLs; restarting that verified server fixed it. The actual localhost3040 preview was then checked with external requests blocked, not merely a fresh QA server. Temporary exports: `/tmp/portuguese-workshop-review-20261206/`.
