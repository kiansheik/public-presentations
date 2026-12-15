# Lisa’s class · UnB translation audit · 8 December 2026

## Scope

Kian requested a direct English copy of the existing UnB history/background sequence, with the same content and images, no technical linguistic analysis, and no timing-based cuts. Lisa supplies her own Chorus Brasilicus slides. This replaces the former17-slide source bank at the existing `yale-chorus-2026` slug; Git commit `d98d833` preserves that earlier version.

Source: `decks/oficina-unb.md` (94 parsed slides). Selected source slides: **1,3–35,37–55,60–67**. The original roadmap2 promises later technical sections;36 is the regional consonant paradigm;56–59 analyze negation;68 begins prayer comparison and69–78 continue technical analysis. Later revival/tool sections are outside the requested initial background. No time allocation was used to make this selection.

All61 selected slides retain their active HTML structure, classes, image references, links and inline styles, except the authorized cover adaptation. All explanatory prose, quoted prose, notes and descriptive alt text are English. Book titles, language names, citations, dates, Tupi forms and text embedded in the original image files remain intact. Translated quotations are labeled.

The cover now identifies Yale, Multilingual Encounters,8 December2026, Kian Arad Sheik, and the author-requested “PhD candidate in Linguistics.” Its topic strip omits the later revival section. The source16 alt text incorrectly called the non-Jesuit Gabriel Soares text “Jesuit”; the English descriptive alt removes that mistake. Source25’s editorial label “Possible footer” is removed while retaining the entire Cardim quotation. No new historical claims or sources were added.

## Source and formatting checks

- Exact ordered image/reference and active-element parity was checked for every copied slide. The two original distribution maps remain together. No manuscript image was replaced, cropped, translated, or regenerated.
- Source34/43/51/52 contain mis-associated trailing comments in the parser output. Their matching substantive notes were recovered from the same source slides. Inactive duplicate HTML/placeholders were omitted. Brief factual speaker cues fill the originally empty notes1/17/41/48/55.
- The UnB layout is reused through `oficina-unb lisa26`. `styles/yale-linguas-gerais-2026.css` supplies local-font aliases and translation-specific fit/contrast repairs. It does not change UnB, Portuguese, historical, or qualification sources.
- The theme applies code styling to `language-*` classes and pale backgrounds to some quotations. Scoped overrides restore the intended slate/ivory contrast; English title, citation, quote and image frames are adjusted without deleting content.
- Average and Oswald are the original UnB CSS font families. Local copies use distinct `LisaAverage`/`LisaOswald` family names and `font-display: swap`, so other decks retain their typography. Downloaded8December2026 from Google Fonts’ `ofl/average` and `ofl/oswald` directories; their SIL Open Font Licenses are bundled beside the font files. Python’s local TLS certificate store failed; system curl fetched the same HTTPS files successfully, with TLS verification intact.

Font sources: `https://github.com/google/fonts/tree/main/ofl/average` and `https://github.com/google/fonts/tree/main/ofl/oswald`. Binary files: `Average-Regular.ttf`, `Oswald-Variable.ttf`; licenses: `Average-OFL.txt`, `Oswald-OFL.txt`.

## Slide correspondence

| English slide | UnB slide | English heading |
|---|---|---|
| 1 | 1 | Old Tupi |
| 2 | 3 | General languages as a colonial category |
| 3 | 4 | General Languages |
| 4 | 5 | The general language as a requirement for mission work |
| 5 | 6 | The general language as a subject of formal teaching |
| 6 | 7 | Quechua: the general language of the Andes |
| 7 | 8 | Nahuatl: a “general language” in colonial Mexico |
| 8 | 9 | Guarani: a missionary language in the Jesuit world |
| 9 | 10 | The same kind of colonial project |
| 10 | 11 | Língua geral: a category, not one language |
| 11 | 12 | From the Brazilian coast to the Old Tupi corpus |
| 12 | 13 | Which Indigenous language played this role on the Brazilian coast? |
| 13 | 14 | Anchieta: a missionary immersed in the language |
| 14 | 15 | Cardim: many nations, one principal language |
| 15 | 16 | Gabriel Soares de Sousa: a settler’s perspective |
| 16 | 17 | Three perspectives, one point of agreement |
| 17 | 18 | Estimated distributions in sixteenth-century Brazil |
| 18 | 19 | What will we call Old Tupi? |
| 19 | 20 | Hans Staden, 1557 |
| 20 | 21 | André Thevet, 1557 |
| 21 | 22 | Jean de Léry, 1578 |
| 22 | 23 | Pero de Magalhães de Gândavo, 1576 |
| 23 | 24 | Gabriel Soares de Sousa, 1587 |
| 24 | 25 | Fernão Cardim, sixteenth century |
| 25 | 26 | José de Anchieta, 1595 |
| 26 | 27 | Antônio de Araújo, 1618 |
| 27 | 28 | Luís Figueira, 1621 |
| 28 | 29 | Vocabulário na Língua Brasílica, seventeenth-century ms. |
| 29 | 30 | Cartas dos Camarões, 1645 |
| 30 | 31 | João Filipe Bettendorff, 1687 |
| 31 | 32 | The core corpus of classical Old Tupi |
| 32 | 33 | Anchieta: rules, usage, and variation |
| 33 | 34 | The most widely used language on Brazil’s coast |
| 34 | 35 | Usage will be the best teacher |
| 35 | 37 | In the continual practice of speaking |
| 36 | 38 | Between local and more general usage |
| 37 | 39 | When the language’s ecology changes |
| 38 | 40 | From the coast to Amazonia: a changing setting |
| 39 | 41 | Paulistas in the Maranhão-Pará missions |
| 40 | 42 | João Daniel: “it seems another, different language” |
| 41 | 43 | The grammar no longer guaranteed understanding |
| 42 | 44 | “The true topinambares have almost entirely died out” |
| 43 | 45 | Multiethnic mission settlements and learning by immersion |
| 44 | 46 | The language changes because the community changes |
| 45 | 47 | Two norms: catechism and everyday speech |
| 46 | 48 | Why not teach Portuguese directly? |
| 47 | 49 | The answer lay in everyday life |
| 48 | 50 | Língua Geral: a functional label |
| 49 | 51 | Regional variation and communicative continuity |
| 50 | 52 | A changing function in Amazonia |
| 51 | 53 | Change is not invention |
| 52 | 54 | A manuscript of transition |
| 53 | 55 | Manuscript 1089 and facsimile images |
| 54 | 60 | Neither classical Old Tupi nor yet “Nheengatu” |
| 55 | 61 | When the state tries to replace Língua Geral |
| 56 | 62 | After repression, the name Nheengatu |
| 57 | 63 | Before it was a language name |
| 58 | 64 | Nheengatu as a language name |
| 59 | 65 | A later name, historical continuity |
| 60 | 66 | Naming continuity: Língua Geral and Nheengatu |
| 61 | 67 | Names and descriptions in the documentation |

**31 image uses, 25 distinct existing assets.**
