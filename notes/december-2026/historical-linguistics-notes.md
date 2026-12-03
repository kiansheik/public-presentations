# Historical linguistics presentation

**Tuesday 8 December 2026, 9:30 a.m., 37 Hillhouse G-08. English. Approximately 45 minutes for the talk, followed by discussion.** Claire's direct email, supplied by the user on 3 December, controls these details and supersedes the attachment's 9:25 start. Departmental visitors are invited. The audience has strong corpus-building and documentation interests, alongside computation and evidence.

The supplied attachment recommends a sequence from present uses through surviving sources, accessible resources, one worked passage, and evaluation. That is the user's planning synthesis, not a quotation from Claire. This revision follows it while preserving the submitted manuscript's scope.

The deck now has **32 slides: 22 core including references, and 10 optional discussion slides**. The timed core is **42 modeled minutes plus three minutes of reserve**. This is a planning allocation, not an observed oral rehearsal. The optional material is available for questions; it is not another twenty-minute lecture appended to the core.

## Argument and audience

Start with why people need access to these records today, crediting distinct community projects without claiming that they endorse or use these tools. Explain the dictionary, corpus explorer, and authoring environment as different consultation routes. Then narrow to one historical source and one passage: the Araújo 1686 prayer opening on printed page 1, scan page 37.

Carry that passage through its reading, normalization, actual stored corpus record, lookup route, grammatical proposal, and computed output. The audience should know what each representation adds. The main computational case is the **oré ruba / oré rub** contrast. It requires no Python knowledge to see why a rule must also explain the unchanged **abá** comparison.

Two distinctions carry the argument. First, the corpus explorer's searchable forms are rendered from authored analyses; they are not a complete independent diplomatic transcription of the source books. Second, a successful generated form does not adjudicate the reading, interpretation, or rule's domain. Preserve the practical value of access without turning access into validation.

The title's “executable analyses” means running explicit grammatical proposals. Any advertised “reconstruction” language should be explained in terms of historically grounded analysis; this is not Proto-Tupi-Guarani reconstruction, automatic recovery of a lost language, or a recording of historical speech.

## Modeled 45-minute route

| Elapsed time | Slides | Task |
|---|---|---|
| 0:00–5:00 | 1–3 | Present uses, credited resources, and the reason access matters |
| 5:00–10:30 | 4–6 | Historical names, source types, and the paired Araújo corpus |
| 10:30–19:30 | 7–10 | Follow one page through transcription, a real record, and lookup |
| 19:30–31:00 | 11–15 | Separate evidential levels and inspect the vocative analysis |
| 31:00–36:30 | 16–18 | Revision, evaluation, and the dated inventory |
| 36:30–42:00 | 19–21 | Database practice, next experiments, and the question for discussion |
| 42:00–45:00 | — | Reserve for transitions or small overruns |

Slide 22 is a reference screen with no lecture allocation. Discussion follows the talk. Do not allocate the rest of Claire's class without her direction.

For machine-readable integration, the full route is slides **1–22** with seconds **[60,120,120,90,120,120,150,120,120,150,120,150,150,150,120,120,120,90,90,120,120,0]**. The sum is **2,520 seconds**, with **180 seconds reserve**, for **2,700 seconds** total.

## Modeled 30-minute route

Use slides **[1,2,3,5,6,7,8,9,10,12,13,14,17,18,20,21]** with seconds **[45,90,90,90,90,135,105,105,135,120,120,120,120,75,90,90]**. These sum to **1,620 seconds** (27 minutes), leaving **180 seconds reserve**.

This route preserves present uses, source scope, the complete page-to-record-to-analysis thread, the rule-domain counterexample, and evaluation. Historical terminology, the recap table, the complete-opening interpretation, the separate revision explanation, and the Bowern comparison remain available in the notes. In the abbreviated oral transitions, distinguish the historical label from present communities and explain that the small father example belongs to the complete source unit shown on slide 9. Do not compress all 32 slides into the shorter slot.

If two early questions add five minutes to the full route, omit **4, 15, and 19** (90 + 120 + 90 = **300 seconds**). Briefly preserve the language-label caution orally; slide 9 already displays the whole invocation. Keep the source/normalization distinction and the inventory limitations. If the audience wants extended discussion sooner, switch explicitly to the shorter route.

## Demonstration and fallback

**Lookup, slide 10.** The corpus frontend's inspected implementation supports headword, alias, gloss, attested-surface, and other searches. Lexical entries link to rendered corpus occurrences. The displayed record on slide 9 is grounded in the actual local JSONL entry `araujo_catecismo_1686:0004`; its surface, source, page, and subsection were inspected on 3 December. The source crop and manuscript separately supply the diplomatic reading and scan locator. The explorer’s expression-index identifiers are a different scheme from the ground-truth `:0004` identifier. Its attestation display does not expose all page/section fields or a direct route to that stored record or facsimile; explicitly return to the separately prepared source table and scan in the slides.

Integration tested the deployed [**rub** lookup](https://kiansheik.io/oldtupicorpus/?query=rub&metric=smart&sort=best_match&dir=asc) on 3 December without screenshots. Find **uba**, gloss **pai**, open its **Attestations**, and locate the complete prayer opening. The displayed ID was **`araujo_catecismo_1686:3`**, with the expected surface and visible annotations; this is distinct from stored ground-truth ID **`:0004`**. No link to the facsimile was present in that attestation. Return explicitly to slides 9 and 7 for the stored metadata and scan. This is one successful lookup, not acceptance of the whole public application. Repeat the short check before class and do not promise a stable result count. If the lookup or network fails, return to slide 9's real record and slide 7's source crop within **20 seconds**. They support the same reasoning without fabricated search output.

**Execution, slide 14.** From this repository, `python3 scripts/december-demo.py` imports the sibling `nhe-enga` grammar and prints nominal/vocative output plus literal annotations. Use `--engine /path/to/nhe-enga` elsewhere. The saved `shared/december-2026/demo-output.json` records the 1 December run. It is the fallback if a new live run fails. Identify saved output by its date; do not describe it as new execution. The scheduled 2.5 minutes include switching to the fallback, so a live run is a substitution rather than additional time.

The two-expression demonstration was rerun successfully on **3 December** during integration: `python3 scripts/december-demo.py --output /tmp/december-demo-brief-20261203.json`. Both father forms and their literal annotations were reproduced; the temporary report records imported dependency hashes. This is a fresh narrow computation check.

The larger **1 December** replay passed 42 specified outputs and five structural/annotation comparisons, with imported dependency hashes retained in `shared/december-2026/runtime-replay.json`. It is a focused reproduction, not whole-corpus coverage or independent linguistic validation. No fresh 42-expression replay is claimed.

**Studio, optional slide 28.** The existing manuscript captures show **unit 0067, eporapiti umẽ, “Do not kill (people),” Araújo 1686 p. 5 / scan p. 41**. They come from the archived native interface, not the current browser application. They do not depict the prayer opening. Use them as a separately introduced authoring/review example when asked; never imply they are the next screen in the main prayer walkthrough. A live Studio demonstration needs its own preflight and must not require login or troubleshooting during the talk.

## Optional discussion index

| Slides | Use when asked about |
|---|---|
| 23–24 | Nominalization and competing analyses that produce the same surface |
| 25–26 | The Ave Maria context and the limits of participant comparison |
| 27 | How composition is represented inside the complete invocation |
| 28 | Authoring, reference correction, and the separate prohibition example |
| 29 | Comparing the Araújo prayer with Bettendorff's 1800 reprint |
| 30 | The fuller Ave Maria request and its nominal/verbal alternatives |
| 31 | Comparison with Grammatical Framework or finite-state morphology |
| 32 | Literal runtime annotations for the father vocative |

## Bibliography and source locations


- Sheik, Kian Arad. 2026. *Auto-gloss: Executable Linguistic Representations. A Research Framework and an Old Tupi Implementation*. Doctoral qualification report, Universidade de São Paulo, 14 November. Local 609-page PDF SHA-256 `407ca82693ef0172da0adb45405e2c8697656afab45c4c5bfb76336a16013598`. The author confirmed this as the submitted version in the 1 December session. Chapters 3–5 supply the prayer, sources, and framework; chapters 7–8 the analyses and theoretical comparisons; chapters 10–11 evaluation and programme.
- Anchieta, José de. 1595. *Arte de grammatica da lingoa mais usada na costa do Brasil*. Coimbra, Antonio de Mariz. [BBM scan](https://digital.bbm.usp.br/handle/bbm/4674). Vocatives: cap. IV, ff. 8r–8v, physical scan pp. 24–25; recto printed as 9. Participant contrast: cap. IX, f. 29v. Preserve historical spelling in quotations; normalized forms are labeled.
- Araújo, António de. 1618. *Catecismo na lingoa brasilica, no qual se contem a summa da doctrina christã*. Lisboa, Pedro Crasbeeck. [BNP](https://purl.pt/22940).
- Araújo, António de. 1686. *Catecismo brasilico da doutrina Christãa*. Second impression, amended by Bertholameu de Leam. Lisboa, Miguel Deslandes. [BNP](https://purl.pt/14250). Lord's Prayer p. 1 / scan p. 37; Ave Maria p. 2 / scan p. 38; editorial notice “Aos Religiosos,” unnumbered.
- Bettendorff, João Felipe. 1800. *Compendio da Doutrina Christãa na lingua portugueza, e brasilica*. Edited by José Mariano da Conceição Vellozo. Lisboa, Officina de Simão Thaddeo Ferreira. Prayer p. 2. [BBM edition record](https://digital.bbm.usp.br/handle/bbm/4892). This is a posthumous reprint; the working crop's digitization provenance remains the manuscript's record.
- Figueira, Luís. 1687. *Arte de Grammatica da lingua Brasilica*. Lisboa, Miguel Deslandes. [Digitized edition](https://archive.org/details/artedegrammatica01figu). Named as a source class, not quoted for an unverified grammatical claim.
- *Vocabulário na Língua Brasílica*. Mentioned as a lexical source tradition only. No VLB form or uncertain II,62 edition pointer is cited as resolved evidence.
- Finbow, Thomas. 2022. The Nature and Emergence of the Língua Geral Amazônica according to Mufwene's Language Ecology Model. *Revista do GEL* 19(2), 75–112. Reused from the sourced UnB sequence and its page images. Historical labels and later language development need contextual interpretation.
- Bowern, Claire. 2015. Data “big” and “small” – Examples from the Australian lexical database. *Linguistics Vanguard* 1(1), 295–303. [DOI](https://doi.org/10.1515/lingvan-2014-1009). Read §§2–3 and 6 on source-linked database structure, comparison, and the relation of detailed and large-scale work. Journal year 2015; first online 18 December 2014.
- Bowern, Claire. 2016. Chirila: Contemporary and Historical Resources for the Indigenous Languages of Australia. *Language Documentation & Conservation* 10, 1–44. [Full text](https://scholarspace.manoa.hawaii.edu/bitstream/handle/10125/24685/bowern.pdf). Read source representation pp. 5–6, source database pp. 16–17, and access discussion pp. 33–35. The application to executable Old Tupi analyses is this presentation's methodological comparison, not a claim of Bowern's endorsement or historical influence.
- Ranta, Aarne. 2004. Grammatical Framework. *Journal of Functional Programming* 14(2), 145–189. DOI 10.1017/S0956796803004738. Comparison follows the manuscript's reading of §§2.1–2.4, 5.1, and 5.6.
- Beesley, Kenneth R., and Lauri Karttunen. 2003. *Finite State Morphology*. Stanford, CSLI. Comparative reference used in the manuscript; no claim that Python is more expressive follows from the deck.

- Araújo da Silva, José Romildo (Guyraakanga Potiguara). *A Língua Tupinambá nas músicas do Ritual do Toré*, “Toré Rorypaba.” Existing attributed UnB teaching-material image; no new recording or community endorsement claimed.
- Cabral, Dherek Rinaldi. 2024. *A tradução como ferramenta de revitalização entre os Potiguara (PB): a criação de neologismos nos contextos didático, literário e virtual*. MA dissertation, USP, corrected version. Used through the submitted manuscript's discussion and bibliography.
- Santos, Clara Carolina Souza, and Karine Silva Porto. 2020. “Revitalização e recuperação de línguas originárias: o caso Tupinambá, Olivença (Bahia).” *Cenas Educacionais* 3, e8485. Used through the submitted manuscript's discussion and bibliography.

## Implementation evidence inspected for this revision

- `../oldtupicorpus/historic/araujo_catecismo_1686.tu.py`: the prayer-opening expression retains its source page and subsection context.
- `../oldtupicorpus/ground_truth/records/historic/araujo_catecismo_1686.jsonl`: record `:0004`, selected fields displayed on slide 9. Its workflow status is not evidence for a count of independently reviewed linguistic analyses.
- `../oldtupicorpus/dictionary/build_rendered_corpus.py` and `dictionary/build_dict.py`: rendered historic expressions supply the corpus export and lexical-entry build.
- `../oldtupicorpus/frontend/src/App.jsx` and `lib.js`: search fields, lexical attestations, and links to rendered corpus lines. This establishes an implementation path, not deployed browser acceptance.
- `../latex/doctoral-qualification/chapters/02-sources.tex`: printed/digital locators, transcription/normalization policy, source-pipeline example, and incomplete corpus census.
- `../latex/doctoral-qualification/chapters/06-workflow.tex` (printed chapter 9): exact identity of the archived Studio images and the prohibition/reference correction.

## Discussion simulations

These are preparation exercises, not reports of actual audience responses or Claire's views.

| Scenario | Response grounded in the deck | Consequence for delivery |
|---|---|---|
| A documentarian asks whether the corpus is a full transcription | Explain that the displayed searchable corpus is rendered from authored analyses; distinguish the separately retained diplomatic reading and scan. | Preserve slides 7–10 and the incomplete inventory on 18. |
| A computational researcher asks whether the output is independent evidence | The analyst supplies the representation and target. Execution tests consequences; source collation and grammatical argument are separate. | Use slide 17, then optional 23–24 if equal-surface alternatives would clarify. |
| A linguist challenges the vocative rule | The father contrast is supported; *abá* shows why final-vowel deletion cannot be generalized blindly. Other classes and variants remain to be tested. | Keep slide 13 and request a precise class/domain for the next experiment. |
| A visitor assumes two editions give two independent confirmations | Related prayers retain an edition relationship; the inventory is not a count of independent confirmations. | Return to slide 6 or 18; discuss evaluation split design. |
| A user asks whether a tool improves teaching | No learning or reading-accuracy effect was measured by these checks. Intended users need their own tasks and control over community-specific choices. | Distinguish access, usability, and learning in slide 17; invite a bounded task proposal. |
| Someone asks to inspect Studio | Introduce optional 28 as a different source unit in an archived interface. | Avoid presenting an unrelated screenshot as the prayer workflow. |
| Two early questions consume five minutes | Cut slides 4, 15, and 19; retain the source thread and evaluation. | Absorbs 300 seconds without speeding up all examples. |
| Lookup or execution fails | Switch within 20 seconds to the actual record/source crop or the explicitly dated execution transcript. | No added demo segment and no invented success. |

At the end, record a proposed counterexample, its source locator, the affected decision, and what further evidence it needs. Keep unresolved alternatives. Class participation and advisory review do not confer approval by Bowern, Finbow, the committee, or a community.
