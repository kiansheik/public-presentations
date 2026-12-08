# Historical talk: corpus products and author feedback · 8 December 2026

This revision concerns only the English historical talk. Slide numbers refer to the42-slide revision with formal model13, operators14, execution17, report/corpus output18, and bootstrapping23.

## Language overview and source inventory

- **Tupinakyîa (Tupiniquim), Espírito Santo:** [Secult-ES, 6 May2026](https://secult.es.gov.br/projeto-valoriza-lingua-originaria-do-povo-tupinikim-em-aracruz) documents Aracruz school meetings and study groups, Akangatara Produções, Tiago Mateus, and Associação Indígena Tupiniquim de Comboios support. Its app, booklet, and documentary are prospective outputs in that account. No completed-product or endorsement claim is added.
- **Reduplication:** Rodrigues, Aryon Dall’Igna, and Ana Suelly Arruda Câmara Cabral.2012. “Tupían.” In Campbell & Grondona, *The Indigenous Languages of South America*,495–574. Printed p.541 ([PDF physical553](https://amerindias.github.io/referencias/camgro12southamerica.pdf#page=553)) explicitly describes monosyllabic and disyllabic reduplication in Tupinambá. The next paragraph’s triplication concerns other languages. The slide describes the language, not completeness of the implementation.
- **Castilho:** *Nomes das partes do corpo humano, pella lingua do Brasil*,1613 manuscript; edited by Plínio Ayrosa in1937 as *Os nomes das partes do corpo humano pella lingua do Brasil de Pero de Castilho*. São Paulo: Empresa Gráfica da Revista dos Tribunais. [MJ catalogue](https://bibliotecadigital.mj.gov.br/handle/1/7907), [CEDOCH-USP record](https://cedoch.fflch.usp.br/ficha004). The fuller title specifies first-, second-, and third-person forms. The glossary is distinct from the anonymous VLB. No priority claim or Castilho authorship of the whole VLB is inferred.

## Report image identity

Source: `/Users/kian/code/latex/build/qualification/qualification.pdf`, submitted14November2026,609pages. Fresh SHA-256: `407ca82693ef0172da0adb45405e2c8697656afab45c4c5bfb76336a16013598`, matching `build/qualification/review-manifest.json`.

**Physical PDF291 / printed283**, Passage7, is the daily-food request already worked through in the talk. Source locator: Araújo1686 printed p.2 lines1–2, physical source scan38. The page contains source crop, normalized reference, all15 emitted-piece/encoded-feature rows, and the beginning of a partial composition view. Printed284 continues the composition and supplies executable source, dictionary material, and lexical declarations. No source regeneration or sibling edit was performed.

The slide uses documentary crops from the1072×1516 existing page render, without redrawing or changing its content. Pixel coordinates are left/top/right/bottom:

| Asset under `public/assets/december-2026/historical/` | Bounds / purpose |
|---|---|
| `qualification-daily-food-page.png` | Unchanged full page; opens from the feature table |
| `qualification-daily-food-source.png` | (126,237,948,541); source image and reference text |
| `qualification-daily-food-features.png` | (137,572,934,991); all15 emitted pieces/features |

The full page records workflow status “approved,” but also no saved diplomatic transcription, translation, selected source check, or independent linguistic review. That status is not external linguistic approval. The slide’s English translation follows the worked gloss, not an existing translation field in this appendix record. The complete page preserves the evidence statement. The report feature labels are literal archived output; the slide’s conventional gloss key separately expands REL.NMLZ as **relational nominalizer**, following `09-appendices.tex:109` and `10-development.tex:66`.

## Corpus-derived lexical view and demo

[Open uba, “father”](https://kiansheik.io/oldtupicorpus/?query=uba&metric=headword&sort=best_match&dir=asc); open **Attestations** to compare *tuba*, *oré rub*, *tubamo*, and *nde ruba* in full passages. Search **supé** by headword or **orébe** by alias to return to the worked dative. Public root fetched successfully8December; no current count or full interactive acceptance is inferred.

Read-only implementation evidence in sibling `oldtupicorpus`:

- `dictionary/build_dict.py:31–48`: generates rendered corpus and dictionary.
- `dictionary/build_entries.py:31–73`: groups declarations by type, headword, and definition;110–174 traverses expressions, collecting linked line IDs by headword/category with headword fallback.
- `dictionary/utils.py:150–176`: emits surface, annotations, morphemes, and syntax spans for each line.
- `frontend/lib.js:397–476`: searches linked line surfaces and annotations.
- `frontend/App.jsx:732–770`: displays complete linked lines in Attestations.

The interface gathers encoded realizations under lexical entries. It does not independently attest every possible inflection or provide a separate exhaustive conjugation list. These internal expressions can support coarse or detailed views; the report is one realized output, while new publication/training pipelines remain proposals where so labeled. Source images and diplomatic transcriptions are not assumed present in every explorer entry.

## Neologisms

[neo.academiatupi.com](https://neo.academiatupi.com/) returnedHTTP200 on8December; title “Dicionário vivo de Tupi,” described as a community dictionary including historical/contemporary entries. This is the link used in ENAPOL and the qualification source chapter. Resource label: **Community dictionary and neologisms**. No old ENAPOL counts reused; submission/review interactions were not tested.

## Bootstrapping

Slide23 replaces the linear revision cards with an English cycle adapted from ENAPOL’s source/structure/output/comparison/revision/regression/next-line graphic. It makes the reviewed acceptance point and failure path explicit, while preserving the requirement to rerun previous cases before moving on. Matching an existing target is not independent evidence of linguistic correctness; the next Studio example demonstrates that limitation.

## Asset hashes

- `qualification-daily-food-page.png`: `658c5f047e52515b80661186698e383cd719f3ce4027074b3361f277c52e8e33`
- `qualification-daily-food-source.png`: `5508fa7cff54c5c4f1190fe3ebe405c18974025c93b09fd6a89f5ec24014c7dd`
- `qualification-daily-food-features.png`: `87dbb27ddcb793b0fcf9fb55167aa8c6ffbb5225dabbded7751fcf682a8a002b`
