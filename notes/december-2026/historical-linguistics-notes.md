# Historical linguistics presentation

8 December 2026, 9:25–11:20 AM. Claire Bowern's class. English. The 25-slide core includes one reference slide and approximately 44 minutes of speaking, with brief prompts. Slides 26–29 are optional. Allow substantial discussion within the class period; this is not a 115-minute lecture.

## Rehearsal routes

- Full core: slides 1–25, about 44 minutes. Source and corpus framing 1–7; three grammatical problems 8–16; method, infrastructure, evaluation, and discussion 17–24.
- Short core: 1–3, 5–8, 10–11, 13–16, 19–24. About 32–35 minutes. Retain the three examples and the distinction between execution and interpretation.
- Longer discussion: use slide 14 for competing nominalizations, slide 16 for participant identity, and slide 22 for evaluation. Optional slide 26 compares printed prayer editions; 27 supplies wider Ave Maria context; 28 compares formalisms; 29 displays literal annotations.

Every slide has editable Slidev notes. The build extracts them to `deliverables/december-2026/yale-historical-linguistics-2026-speaker-notes.md`.

## Demonstration

From the repository root, run `python3 scripts/december-demo.py`. It imports the sibling `nhe-enga` grammar and prints the nominal and vocative outputs plus literal annotations. Use `--engine /path/to/nhe-enga` elsewhere. No internet is needed. The saved `shared/december-2026/demo-output.json` is an offline fallback.

The wider manuscript replay was executed on 1 December using `python3 ../latex/scripts/qualification/finbow_prayer_probe.py --label current-2026-12-01 --report shared/december-2026/runtime-replay.json`. It passed 42 exact outputs and five structural/annotation comparisons. The report preserves imported dependency hashes and the source lexicon hash. This is a focused reproduction, not whole-corpus coverage or independent linguistic validation.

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
