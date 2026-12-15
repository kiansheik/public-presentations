# Portuguese class: history and Anchieta reading, 6 December 2026

Scope: source research and literal page images for the Portuguese class revision. This note supplies options for the deck editor; it does not fix the final slide count or timing. The user requested source-page images and shared reading of old Portuguese. No deck screenshots were taken. No source wording, missing letters, or damaged page areas were reconstructed.

## A short historical bridge from the UnB presentation

Four visual moments can give the history more substance without reproducing UnB's long sequence of colonial witnesses. Allow roughly 8–10 minutes, including presenter-led reading; this is a planning estimate, not a rehearsal result.

| Moment | Existing visual / new page | Simple teaching purpose |
| --- | --- | --- |
| **Tupi antigo na costa do Brasil** | UnB `tupi-dist-mapa.jpg` | Locate the coast and a few familiar place names. Describe a modern, schematic estimate of historical distributions, with many peoples and languages. Do not present a single language covering all Brazil. |
| **O que os documentos contam?** | UnB `cardimtratados.png` | Read the opening observation that there were many peoples and languages, then explain that a colonial author describes one language as especially widespread. This is an author's account, not a neutral census. |
| **1595: uma gramática escrita em português** | Full Anchieta opening page, then a legible detail | Distinguish the Portuguese used to describe the language from the Indigenous language being described. Read the title and a few lines together, noticing familiar words and old spelling. |
| **O uso de diversas partes do Brasil** | The next page and its short quotation | The author recognizes variation and points to usage. Connect this observation to learning from speakers and usage, without turning a technical verb paragraph into a beginner grammar lesson. |

For three slides, put Cardim's observation beside the map or retain it as a presenter example. The source images should carry the history; a sequence of three author biographies would consume the available time. Useful UnB passages are in `decks/oficina-unb.md` around lines 405–457 (Cardim/Soares), 494–548 (maps and surviving corpus), and 970–1090 (Anchieta's grammar, usage, variation). Line numbers may move after editing.

Suggested brief Cardim text, already visible in the UnB asset:

> Em toda esta provincia ha muitas e varias nações de differentes linguas, porém uma é a principal [...]

Keep the UnB bibliographic distinction: Fernão Cardim, *Tratados da terra e gente do Brasil*, Rio de Janeiro: J. Leite & Cia, 1925 [1584], p. 194. The asset reproduces a later printed edition and includes an existing highlight/caption; it is not a photograph of a sixteenth-century manuscript.

The map's matching [Commons record](https://commons.wikimedia.org/wiki/File:Map_of_indigenous_peoples_of_Brazil_(16th_C.).jpg) identifies Epalitot's original and Walrasiad's English derivative (2011), at the same 605 × 705 dimensions as the UnB asset. Credit **Epalitot; adaptação de Walrasiad (2011), CC BY-SA 3.0** with the [license](https://creativecommons.org/licenses/by-sa/3.0/). Caption it as a modern schematic map. Its two-color legend and “Tapuia” category simplify historical diversity and should not become a present-day language-family classification. The alternative UnB `rendtrans.png` has more detail but is harder to read with novice students.

## Primary-source reader: verified file identity

The requested local reader is `../nhe-enga/docs/primary_sources/index.html`. The underlying images are:

- `../nhe-enga/docs/primary_sources/ancharte/0.png`: 1044 × 848 spread. Its right side contains the opening of the grammar, a visible printed **1**, the work's title and author, and **Das letras. Cap. I.** The left side is largely blank. This is the opening text page, not the separate outer title page.
- `../nhe-enga/docs/primary_sources/ancharte/1.png`: 1019 × 863 spread. Its left side continues the opening discussion; the right side bears printed **2**. The left text corresponds to transcription block **1v**. Do not call the whole image “page 1v” or infer a PDF page number from it.

The date 1595 identifies Anchieta's work. This pass did not independently establish the edition or physical-copy provenance of these yellow reader scans. A Biblioteca Nacional stamp is visible in the opening spread, but that does not establish a catalog identity by itself.

The companion transcription is `../nhe-enga/docs/primary_sources/emerson_arte_anchieta.html`, credited there to Emerson José Silveira da Costa (digitalization completed 14 June 2002). Its blocks `id="1"` and `id="1v"` provide exact logical text locators. The spelling below was also compared with the scanned page. The transcription warns that errors may remain.

Use these local files for reliable presentation. The corresponding public URLs are derived from the reader code, not confirmed by a successful live load in this pass:

- [Opening spread image](https://kiansheik.io/nhe-enga/docs/primary_sources/ancharte/0.png)
- [Next spread image](https://kiansheik.io/nhe-enga/docs/primary_sources/ancharte/1.png)
- [Transcription, opening block](https://kiansheik.io/nhe-enga/docs/primary_sources/emerson_arte_anchieta.html#1)
- [Transcription, next block](https://kiansheik.io/nhe-enga/docs/primary_sources/emerson_arte_anchieta.html#1v)

**Reader edge case, not fixed here:** `index.html` maps the first image to `['1']`, but its URL normalization changes `page_number=1` to `01`; `findIndex` then returns −1. Avoid using that first-page deep link on stage. `page_number=1v` normalizes to `01a`, which is present in the second-image map. Both reader URLs and the direct opening-image URL failed to load through the web research tool in this pass, so no live reader acceptance is claimed. This source-page work does not alter the sibling repository.

## Two source readings

Join original line-break hyphenation when displaying a continuous quotation. Keep any omissions marked. These are excerpts from the old text, not newly composed pseudo-historical Portuguese.

### Opening title and letters

Original title, with line breaks removed:

> ARTE DE GRAMMATICA DA LINGVA MAIS VSADA NA COSTA DO BRASIL.

Gentle reading aid, explicitly labeled **Apoio de leitura em português de hoje**:

> Arte de gramática da língua mais usada na costa do Brasil.

Two short excerpts from **Das letras. Cap. I**, logical block `1`:

> NESTA lingoa do Braſil não ha f. l. s. z. rr. dobrado [...]
>
> Em lugar do s. [...] ſerue, ç. com zeura [...]

Reading aid:

> Nesta língua do Brasil não há f, l, s, z, rr [...]
>
> Em lugar de s [...] usa-se ç, com cedilha [...]

The point for this class is reading old Portuguese. Explain **ſ = s**, **lingoa → língua**, **ha → há**, and the older use of **u/v** in the title. The author immediately describes a role for **ç**: do not infer that the letter list is a simple modern inventory of absent sounds. In particular, “não há s” alone would be misleading. Do not attach an unsupported cultural explanation to the letter list. If this detail becomes too technical, reading just the title and **Das letras** still gives the class direct contact with the page.

### Usage and regional variation

Original excerpt in the opening paragraph of the next page, logical block `1v`:

> ha algũa differença na pronunciação, & o vſo de diuerſas partes do Braſil ſera o milhor meſtre.

Reading aid, labeled as above:

> Há alguma diferença na pronúncia, e o uso de diversas partes do Brasil será o melhor mestre.

Useful correspondences: **algũa → alguma**, **& → e**, **vſo → uso**, **diuerſas → diversas**, **milhor → melhor**. “Pronúncia” is a modern wording aid for “pronunciação,” not a claim that the original prints that word. The surrounding paragraph names regional differences; reading the whole verbal analysis is unnecessary for this audience. Avoid making this excerpt support a claim that all the named peoples spoke identically.

## New assets and exact locators

All files below are in `public/assets/december-2026/portuguese/`. Coordinates are Pillow crop boxes `(left, top, right, bottom)` in source pixels, with right/bottom exclusive. Crops were not rescaled, sharpened, recolored, or repaired. Full sources accompany the details so the excerpt remains checkable.

| File | Source / crop | Dimensions | Intended use |
| --- | --- | --- | --- |
| `anchieta-reader-opening-spread.png` | Byte-for-byte copy of reader `ancharte/0.png` | 1044 × 848 | Full spread, source inspection |
| `anchieta-reader-next-spread.png` | Byte-for-byte copy of reader `ancharte/1.png` | 1019 × 863 | Full spread, source inspection |
| `anchieta-opening-page.png` | Reader 0, `(530,6,1040,842)` | 510 × 836 | Opening page with title and chapter |
| `anchieta-opening-letters-detail.png` | Reader 0, `(542,432,1006,627)` | 464 × 195 | Chapter heading and first paragraph |
| `anchieta-next-page.png` | Reader 1, `(6,7,505,856)` | 499 × 849 | Unnumbered left page, transcription `1v` |
| `anchieta-use-variation-detail.png` | Reader 1, `(39,46,493,243)` | 454 × 197 | Opening paragraph containing the usage quote |
| `anchieta-1876-opening-page.png` | Separate 1876 facsimile, PDF page **13** (1-based), printed **1** | 1069 × 1725 | Higher-resolution opening page |
| `anchieta-1876-next-page.png` | Same PDF page **14** (1-based), unnumbered verso | 1086 × 1716 | Higher-resolution continuation |
| `anchieta-1876-letters-detail.png` | Rendered PDF 13, `(25,835,858,1260)` | 833 × 425 | Heading and first two paragraphs; focus on first |
| `anchieta-1876-use-detail.png` | Rendered PDF 14, `(277,144,1068,468)` | 791 × 324 | Paragraph containing the usage quote |

The higher-resolution alternative comes from the existing local file `~/Downloads/Arte_de_grammatica_da_lingua_mais_usada.pdf` (136 PDF pages). PDF page 7 explicitly identifies **Julio Platzmann, Edição facsimilaria stereotypa, Leipzig: B. G. Teubner, 1876**. PDF page 9 reproduces the separate outer title, while pages 13–14 are the first two grammar text pages used here. This is a different reproduction from the yellow reader images. If used, credit **Anchieta, Arte (1595), fac-símile de 1876, abertura do cap. I**. Do not imply that the yellow reader image and this black-and-white image are the same scanned copy. The facsimile retains edge fragments and defects in the underlying scan.

The parent revision selected the clearer **1876 facsimile family** for projected reading, with the short caption **Anchieta (1595) · fac-símile de 1876**. Use a full page to establish the object, then a large crop with the brief transcription nearby; do not expect the full page alone to be readable from the back. The yellow reader assets remain reference copies, not the selected classroom images.

Source SHA-256 values for reproducibility:

```text
ancharte/0.png
3e9b2657877a77ed7b30f0a27cf695bc2a9082aeed40d228e034d8aa365ff505
ancharte/1.png
9d8c022abdfd6291f57bdbca25a795fdb216a0f52ae2aa65e39303358f10dd5d
Arte_de_grammatica_da_lingua_mais_usada.pdf
bd7a7e786131bf4f52c6da1a45213586e8df381e57799a9bbf72f0f400e6647a
```

## Work performed and limits

- Read the repository's required agent documents, relevant UnB passages, the local source reader/map, and the companion transcription. Inspected the source images and every final asset visually.
- Used Pillow for unchanged copies/crops. Poppler utilities were unavailable; used macOS PDFKit through a temporary Swift script to inspect and render PDF pages 13–14 at a scale of 4. Temporary scripts/renders stayed in `/tmp`.
- A narrow image-integrity check confirmed all six crops against their declared source rectangles and both reader spread copies byte for byte. The ten PNG files opened successfully with the dimensions listed above.
- Inspected another local PDF titled *Leitura da Gramática (Mais atualizada para os não-iniciados)*. It is a modernized reading and was not used as an original-source page image.
- Confirmed the map attribution through its Commons record. Source-reader public URLs could not be verified live with the research tool; local paths and page content were verified directly.
- No deck, CSS, route, generated build, or sibling repository files changed. No slide build or timed oral rehearsal was performed by this source subtask. The parent revision owns classroom timing, integration, and final verification.

Remaining editorial decisions: choose how much of the letter paragraph the audience can comfortably read, and integrate the short history bridge with the speaker's own learning story. Avoid restoring a rigid scripted group exercise around these pages; the requested format is shared reading led by the presenter.
