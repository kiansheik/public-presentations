# Historical revision evidence · 7 December 2026

**Preceding revision, superseded where noted:** the later [author-feedback source audit](historical-feedback-sources-20261207.md) corrects the map selection/attribution and replaces the *tocoár* comparison. The actual earlier historical asset was the simpler `tupi-dist-mapa.jpg`, despite the caption attributing it to Kian; the revised source uses his exact Portuguese-deck map. Current count is42, with a formal/operator introduction and eight-output replay. Other evidence below is preserved as the preceding inspection record.

## Brief and source identity

Only the English historical-linguistics presentation is revised. Kian reported that today’s presentations were successful and supplied his 3 December email with the exact qualification-report title. Claire’s correspondence establishes Tuesday 8 December, 9:30 a.m., 37 Hillhouse G-08, approximately 45 minutes plus discussion, and an invitation to the department. The title and source-first sequence now follow that reply. No organizer was contacted.

The submitted 14 November qualification report remains the academic anchor. This revision read the source, historical-background, framework, development, Studio/workflow, evaluation, and programme material; the author’s style guide; the UnB inventory and map; and ENAPOL’s dative and request demonstration. Repository heads at inspection:

- `latex`: `3e97c64921ac375de6a0411f8996cf8dc6ee735f`
- `nhe-enga`: `3a4f41e08281f8f2c44243f031535a91b0875997`
- `oldtupicorpus`: `4badc444ac79c0d7900355381b8c5a4b64e1300c`
- `pydicate-studio`: `f02c78adc792bd0d7e74f02293944c2a03cf4c28`

No sibling was edited. The pre-existing missing tracked qualification PDF in `latex` was left alone. The fresh execution report records the actual imported Python hashes, since a commit ID alone does not describe local modifications.

## Decisions carried into the slides

| Issue | Evidence and treatment |
|---|---|
| Archive versus doctoral scope | Early accounts, descriptions, extended religious texts, performance, and six 1645 letters are contextual inventory. The doctoral commitment is the Tupi material in both Araújo 1618 and 1686, with independent first-edition census/transcription/alignment. |
| Dates and cutoff | Distinguish composition, publication, and consulted copy. Thevet retains 1557/58; Figueira is described as early seventeenth century rather than resolving the first-edition chronology from an unrelated scan. Bettendorff 1687 differs from the consulted 1800 reprint. 1687 is not a sudden linguistic boundary. |
| Araújo scope | Ten books, printed 1–371, physical scan 37–407; heterogeneous contents. Printed 142 is misprinted 342; Book VIII heading 218 differs from contents 219. No page-based completeness estimate. |
| Reading versus spelling | `tecoár → tekoar` is normalization; `tecoár / tocoár` needs source comparison. `Oré rúb`, `oré rub`, and `oré=r-ub` are explicitly different layers. |
| ENAPOL page locator | The daily-food crop visibly bears printed **2**. It must not inherit the invocation’s p. 1 locator. Actual current expression list index 6 reproduces the full request; no invented ground-truth ID. |
| Dative and alternatives | `.var(1)` is an analyst’s explicit choice. Both nominalizations produce `imoetepyra` but retain different annotations. Matching output does not prove a historical derivation or choose an initial-i analysis. |
| Studio identity | Report captures show unit 0067, prohibition, p. 5 / scan p. 41. They are not the prayer or freshly captured current web UI. The preceding `eporoapiti` target/output and corrected `eporapiti` are labeled separately. |
| Orthography and teaching | Fresh mappings give `îagûara / iaguara / îawara`. Existing first-lesson strings are taken from `assets/author-followup-20261114/teaching-examples.tex`. Expressions of thanks are lexical choices, not mappings. No universal standard or measured learning benefit is inferred. |
| Further outputs | The reading-edition panel is explicitly proposed and preserves the source image. Datasets, training gains, and a complete revision-aware book pipeline are future work. |
| Baseline | 119 Araújo 1686 + 40 Bettendorff + 1 Araújo 1618 = 160 expression/reference pairs in the submitted report. Neither a current live count nor independently adjudicated coverage. |

## Asset provenance

The new assets below are unchanged copies. Existing source crops, the author’s map, and the full Studio capture are reused locally. No image-generation or reconstructed historical page was used.

| New file under `public/assets/december-2026/historical/` | Source | SHA-256 |
|---|---|---|
| `studio-review.png` | `latex/doctoral-qualification/assets/studio-review.png` | `0d30e47c1e7ec4f156adcd2a0e1197bea8cc189ed2abe0f06227bb37db49ce04` |
| `studio-tree-left.png` | `latex/doctoral-qualification/assets/studio-tree-left-detail.png` | `616de7e10acb95a3aae8048d094065e0ac7ba234c86e41b7c5d1de7abe6b02bc` |
| `studio-tree-right.png` | `latex/doctoral-qualification/assets/studio-tree-right-detail.png` | `dd11bce079408564b5a7c23fb578674675234de3a4487659c0b64896b1ffc793` |
| `bread-tree.svg` | `public/assets/enapol-2026-executable-grammar/araujo-line-tree.svg` | `d44a586957266a7f1c0c95746be7f0ab17081f7569c4f06b87e181bd75c1c07f` |

## Runtime and browser boundary

`PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py --output /tmp/historical-demo-20261207.json` passes seven controlled surface checks, the differing-annotation comparison, and three orthographic realizations. This is a fresh bounded replay, not the older 42-case result or a whole-corpus evaluation.

The public dictionary was inspected through its web page. The public Studio contributor guide returned GET 200 (HEAD 405 is a method limitation, not a broken page). The current Studio README and workflow documentation were read. The computer-use browser host was unavailable, so no signed-in session or live authoring operation was verified. Source captures and a 20-second fallback keep the talk independent of that session. The Yale MacMillan article corroborates the surviving lyrics and lost historical music; no claim of recovered original melody is added. [Yale article](https://macmillan.yale.edu/stories/how-scholars-and-musicians-recreated-song-lost-more-400-years).

## Remaining source work

- Recover the precise Anchieta folio for the reused `anchietaSupe` crop before adding a new locator. The Gerardi crop visibly includes p. 263; the source file preserves it. The slide does not invent an Anchieta location.
- The manuscript’s unresolved VLB pointer remains unresolved; no new verified quotation depends on it.
- Real classroom pacing and signed-in Studio navigation still require Kian’s preflight. The simulations in the presenter guide are preparation, not audience feedback.

Final technical results and the next prompt are recorded in the [handoff](../../docs/agent/session-handoffs/2026-12-07-historical-linguistics.md).
