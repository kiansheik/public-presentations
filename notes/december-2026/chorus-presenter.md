# Old Tupi and línguas gerais · Lisa’s class

Updated 8 December 2026 from Kian’s latest instruction. Lisa has her own Chorus Brasilicus slides. Kian’s deck now supplies the **UnB history/background sequence in English**, preserving its content, order, source images, and citations. There is no timing-based cut or fixed speaking route: Kian will choose where to stop.

**Multilingual Encounters · Yale · 8 December 2026.** The earlier brief places the class at 14:35–15:50 in HQ 129, shared with Anna More; that is the class period, not a speaking allocation. English is now explicitly requested.

Review: **http://localhost:3042/** · [presenter view](http://localhost:3042/presenter/). Source: [yale-chorus-2026.md](../../decks/yale-chorus-2026.md). The existing slug is retained so the dev/build commands stay familiar.

## Contents

| English slides | UnB source slides | Material |
|---|---|---|
| 1 | 1 | Cover adapted to Yale and Kian’s current credentials |
| 2–10 | 3–11 | Línguas gerais as a colonial category; Lima, teaching, Quechua, Nahuatl, Guarani |
| 11–17 | 12–18 | Brazil’s coast; Anchieta, Cardim, Gabriel Soares, and the original maps |
| 18–31 | 19–32 | The historical corpus, authors, documents, and chronology |
| 32–36 | 33–35, 37–38 | Anchieta, spoken use, and missionary writing |
| 37–53 | 39–55 | Amazonian social history, mission settlements, João Daniel, and MS 1089 |
| 54–61 | 60–67 | Transition, Pombaline repression, and the history of the name Nheengatu |

The original whole-workshop roadmap, regional consonant paradigm, and negation analysis are omitted. The copy stops before the prayer comparison and technical grammatical analyses. Later revitalization/tool sections are outside this initial background sequence.

Historical quotations in the explanatory text are translated and labeled. Original pages, maps, bibliographic titles, historical language names, and lexical forms remain intact. Notes stay in trailing comments, invisible to the audience. [Translation/source mapping](lisa-unb-translation-20261208.md) records every copied slide and the few note repairs.

The original UnB slide templates are reused. Average and Oswald are bundled locally under the SIL Open Font License, with immediate fallback text. Formatting adjustments are scoped to `.lisa26`, leaving the delivered Portuguese and historical talks unchanged.

## Previous Chorus material

The former 17-slide lyric/performance source bank is preserved in Git at commit `d98d833` (`decks/yale-chorus-2026.md` and this guide). Its source assets and [reading handout](chorus-handout.md) remain available. Its old slide numbers and 12/10/15/25-minute routes do **not** refer to the current deck. Lisa supplies that part of this class; no new lyric or performance segment is appended here.

The [Beinecke notes](beinecke.md) are a separate earlier preparation document; their numbered slide references refer to the former source bank. They have not been reinterpreted as a route through this history deck.

Build/export commands:

```sh
npm run dev:yale-chorus-2026 -- --port 3042
node scripts/december-2026.mjs build yale-chorus-2026
DECEMBER_OUTPUT_DIR=/tmp/lisa-unb-review-20261208 node scripts/december-2026.mjs pdf yale-chorus-2026
DECEMBER_OUTPUT_DIR=/tmp/lisa-unb-review-20261208 node scripts/december-2026.mjs notes yale-chorus-2026
```

Tracked December 1 PDF/notes exports are historical snapshots. This translation is a source-branch revision for local review, not a new Pages publication.
