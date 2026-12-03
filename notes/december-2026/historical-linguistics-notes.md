# Historical linguistics presentation

8 December 2026, 9:25–11:20 AM in the 1 December planning record. Claire Bowern's class. English. The newer conversation mentioned on 3 December was not available during this revision; its audience and timing instructions must supersede this provisional plan when supplied. The 25-slide core includes one reference slide and 44 modeled minutes, including brief observation prompts. Slides 26–29 are optional. These are planning estimates, not an observed rehearsal or a request to lecture for the entire 115-minute class.

## Rehearsal routes

| Elapsed minutes | Slides | Purpose and stop point |
|---|---|---|
| 0–5 | 1–3 | Show the book, introduce **Oré rúb**, and distinguish historical labels |
| 5–13 | 4–7 | Define the source comparison and separate attestation from analysis |
| 13–19 | 8–10 | Explain the vocative contrast, its restricted domain, and the executable operation |
| 19–27 | 11–14 | Read the whole opening and compare two nominalization analyses |
| 27–31 | 15–16 | Explain the participant problem in its prayer context |
| 31–37.5 | 17–20 | Show revision, the working interface, and the limits of current evaluation |
| 37.5–44 | 21–24 | Connect database practice to executable analyses and open the discussion |

Slide 25 is a reference screen, with no additional lecture allocation. For a **45-minute speaking slot**, reserve the final minute for transition; a **20-minute Q&A** then makes a 65-minute activity. The unused portion of a 115-minute class is for the instructor to allocate. An extended close reading or discussion may use it if requested.

The **30-minute route** uses slides **1–3, 5–6, 8–10, 13–16, 19–20, 23–24**. Budget 1 + 2 + 2 + 1.5 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 1 + 1 + 1 = **27.5 minutes**, leaving **2.5 minutes** for navigation, clarification, and transition. At slide 13, introduce the complete prayer opening orally in one sentence before addressing *imoetepyramo*. Preserve the printed/normalized distinction, the *abá* counterexample, and the two interpretations with matching output. Omit the interface tour and broad framework discussion before cutting the source evidence. Do not describe this as the full talk at a faster reading speed.

For a longer discussion, use slide 14 for competing nominalizations, slide 16 for participant identity, and slide 22 for evaluation. Optional slide 26 compares printed prayer editions; 27 supplies wider Ave Maria context; 28 compares formalisms; 29 displays literal annotations. Choose one optional example in response to an actual question rather than appending all four.

Every slide has editable Slidev notes. The build extracts them to `deliverables/december-2026/yale-historical-linguistics-2026-speaker-notes.md`.

## Explanatory sequence

The UnB workshop succeeds when the audience sees a document before receiving a historical generalization. This revision follows that practice: the Araújo title page anchors the cover; slide 2 starts with a specific printed form; slide 3 brings back the UnB Anchieta title-page asset and reads its language label. The broad corpus inventory is then a way to assess evidence rather than a detached bibliography.

Keep one question alive across the talk: **what does matching a string fail to establish?** The father example requires a domain for the vocative rule; the nominalization example preserves different structures under the same surface; the Ave Maria example requires a choice of category and contextual relation. Each case supplies a different reason to preserve an explicit, revisable analysis.

On slide 9, let the audience use *abá* to reject a simple final-*a* deletion rule before describing implementation limits. On slide 14, ask for a distinguishing observation before naming another formalism. On slide 22, return to the actual three cases; avoid ending with a generic list of software ambitions.

## Demonstration

From the repository root, run `python3 scripts/december-demo.py`. It imports the sibling `nhe-enga` grammar and prints the nominal and vocative outputs plus literal annotations. Use `--engine /path/to/nhe-enga` elsewhere. No internet is needed. The saved `shared/december-2026/demo-output.json` is an offline fallback.

The wider manuscript replay was executed on 1 December using `python3 ../latex/scripts/qualification/finbow_prayer_probe.py --label current-2026-12-01 --report shared/december-2026/runtime-replay.json`. It passed 42 exact outputs and five structural/annotation comparisons. The report preserves imported dependency hashes and the source lexicon hash. This is a focused reproduction, not whole-corpus coverage or independent linguistic validation.

If the runtime fails, spend no more than **20 seconds** switching to the saved output or the exact calls on slide 10. Identify the result as the recorded 1 December execution. Continue by asking whether the stated vocative operation has the right domain. The scientific question does not depend on watching a terminal run. The scheduled two minutes already include this fallback; a live run is a substitution, not an additional segment.

For a live Studio demonstration, first open the already available local service and confirm the intended prayer record, its source image, and the exact analysis. Do not require live login or a network service during the talk. The two existing manuscript captures on slide 18 suffice if the service is unavailable. They are historical captures, not a new UI acceptance test. Public corpus and dictionary links are available in the shared source map.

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

## Questions to record during discussion

1. A proposed falsifying example and its precise lexical/contextual domain.
2. Whether normalization conceals a distinction needed by the analysis.
3. A diagnostic distinguishing atomic lexical entries from decomposed analyses.
4. An alternative to the current participant-comparison mechanism.
5. How to reserve related textual material for evaluation without leakage through copied prayers.
6. Which descriptive claim would justify the framework's additional representational machinery.

Do not turn a class discussion or an advisory agent review into an endorsement by Bowern, Finbow, or any Indigenous community.

## Discussion scenarios

These are scripted preparation exercises, not reports of Claire's views or actual audience responses.

| Challenge | Evidence-based response | Follow-through |
|---|---|---|
| “Does the program just print the answer you typed?” | The analyst supplies lexical entries and relations; realization calculates a surface and annotations. A matching surface checks that consequence, not the truth of the analysis. | Show the two *imoetepyra* analyses on slide 14 and request a diagnostic beyond equality. |
| “Is the vocative analysis overfitted to one prayer?” | The prayer supplies the invocation; Anchieta supplies a broader descriptive contrast. Current reproduction of the father form does not establish all lexical/prosodic classes. | Keep slide 9 and propose a separately reviewed class with an expected result. |
| “Can two third-person forms refer to different people?” | Yes. Matching person values cannot establish discourse identity; this is a concrete limitation of the current comparison. | Return to slide 16 and ask what representation of referents the proposed rule needs. |
| “Why count repeated prayers as new evidence?” | Related editions are a collation problem and must retain their relationship. The 160 expression/reference pairs are an inventory, not independent confirmations or a coverage denominator. | Explain slide 20 and discuss how to reserve related material without leakage. |
| “Why use this framework instead of GF or finite-state morphology?” | The present claim concerns the representation of this analysis, not formal superiority. An informative comparison implements the same target and states the features and constraints. | Use optional slide 28 only if this is the discussion the class wants. |

If two questions consume five extra minutes before slide 14, omit slides 18, 21, and 23 from the full route (1.5 + 2 + 1.5 = **5 minutes**). Keep the corresponding material in the notes and preserve slides 19–20, since the evaluation distinction and dated inventory prevent the most consequential overclaim. If the instructor instead wants a deeper discussion immediately, switch explicitly to the 30-minute route rather than compressing every slide.
