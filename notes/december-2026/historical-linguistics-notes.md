# Auto-gloss · Yale historical linguistics

**Tuesday 8 December 2026, 9:30 a.m. · 37 Hillhouse G-08 · English · approximately 45 minutes, followed by discussion.** The title follows Kian’s 3 December reply to Claire: *Auto-gloss: Executable Linguistic Representations. A Research Framework and an Old Tupi Implementation.* Claire has invited the department; corpus building, documentation, evidence, and computation all matter.

Revised 7 December. **39 slides: 30 timed, one resources screen, eight discussion backups.** The source comments contain the complete presenter notes. Review at **http://localhost:3041/** and **http://localhost:3041/presenter/**. The Portuguese presentation has been delivered and is unchanged.

## Argument

Begin with a printed form, *orébe*, and the proposal that relates it to *oré* and *supé*. Establish the archive before showing the code. Distinguish contextual documents from the paired Araújo editions committed to the doctorate. Work through a reading decision, transcription, normalization, and grammatical interpretation. Reuse the ENAPOL dative and daily-food request, explain the vocative domain and equal-output alternatives, then bring the parts together in Studio.

The conclusion develops concrete uses: multiple written realizations, revision-aware reading editions, source-linked training data, and existing teaching examples. Separate demonstrated outputs from proposed pipelines and experiments. The project supplies an explicit analysis; execution does not discover or adjudicate that analysis. Ask for specific counterexamples and evaluation designs before the 16 December qualification.

## Modeled route

| Content clock | Slides | Task |
|---|---|---|
| 0:00–3:00 | 1–3 | Title, printed problem, language and geography |
| 3:00–9:40 | 4–8 | Authors, dates, genres, cutoff, paired doctoral corpus |
| 9:40–15:10 | 9–11 | Reading variation, editorial layers, stable passage identity |
| 15:10–23:35 | 12–16 | Define auto-gloss; ENAPOL dative and the complete request |
| 23:35–29:05 | 17–20 | Vocative domain, competing analyses, revision |
| 29:05–33:05 | 21–23 | Studio source, structure, and reference correction |
| 33:05–38:35 | 24–27 | Orthography, reading editions, datasets, teaching |
| 38:35–42:00 | 28–30 | Dated baseline, evaluation, questions |
| During discussion | 31; 32–39 as needed | Resources and optional evidence |

**42:00 content + 1:00 transitions + 2:00 reserve = 45:00.** Discussion follows; its length is not fixed by this plan. These are modeled allocations, not an aloud rehearsal. The route manifest is authoritative for individual seconds. Checkpoints exclude the shared transition allowance.

The 30-minute contingency uses slides **1,2,3,4,5,6,8,10,12,13,14,15,18,20,21,23,24,26,27,28,29,30,31**: 27 minutes content, one minute transitions, two minutes reserve. Do not rush all 39 slides. If five minutes are lost during the full route, skip **7,9,17,25** (5:10); preserve the source/analysis distinction, the rule-domain counterexample, Studio correction, and evaluation.

## Demonstrations and fallback

**Grammar, slide 15:** `PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py --output /tmp/historical-demo-20261207.json`. This reads sibling `nhe-enga` and `oldtupicorpus` without changing them. Seven output checks reproduce the selected dative, possessed noun, vocative, abá control, two nominalization alternatives, and the complete daily-food request. The two nominalizations share a surface but differ in annotations. Three orthographic renderings are also checked. The saved report includes hashes of imported Python sources. This does not rerun the December 1 42-case suite or establish corpus coverage. Show the saved slide if execution fails; execution substitutes for part of the slide’s allotted time.

**Studio, slides 21–23:** introduce a different passage: **unit 0067, eporapiti umẽ, “Do not kill (people),” Araújo 1686 printed p. 5 / scan p. 41**. The images are genuine qualification-report captures of the archived native interface. The current browser application is linked on slide 22. The reviewed README/help document the browser workflow; the public help page returned HTTP 200. An authenticated session could not be inspected during this revision because the browser host was unavailable.

Before class, open the desired passage in your signed-in Studio tab. Show the source region, expand a branch, and inspect its output. Keep this read-only and within the four-minute Studio segment. If the browser is not ready within **20 seconds**, stay with the prepared captures. The review example deliberately contrasts the former output/reference *eporoapiti umẽ* with the source-based correction *eporapiti umẽ*. A matching reference can conceal the same error as a generated output.

**Public consultation:** slide 31 links the corpus and Nhe’enga. The corpus search result is generated from authored expressions, not a complete independent diplomatic transcription. The earlier `rub` → `uba` / `pai` → invocation lookup was observed on 3 December, not freshly reverified interactively in this revision. Its expression-index ID and stored ground-truth ID differ. Do not promise a direct source-image link in the old explorer. The current talk does not depend on that lookup.

## Reveal and backup cues

- Slide 10: printed reading, then working spelling, proposed structure, and the distinction between spelling and morphology.
- Slides 14–16: read the whole clause before isolating the recipient; introduce time and recipient after the imperative.
- Slide 18: reveal *abá* before the overgeneralization warning.
- Slide 19: reveal the atomic entry after the decomposed analysis, then ask what could decide between them.
- Slide 24: working, Potĩguara, and Olivença spellings appear separately. They are declared mappings, not universal community standards.
- Slide 27: inclusive/exclusive lesson examples. The different expressions of thanks mentioned in notes are lexical selections, not transliterations.
- Backups: **32** source inventory; **33** ten Araújo books; **34** complete invocation; **35** dependent-form context; **36** full ENAPOL tree (click to enlarge, Esc to close); **37** framework comparison; **38–39** references.

## Focused rehearsal simulations

These are desk-based preparation exercises, not reports of audience responses or external review.

| Pressure on the explanation | Prepared response / resulting edit |
|---|---|
| A historical linguist has never read Python | The printed line and dative descriptions precede the three-line expression. Explain each object in ordinary language; slide 16 keeps the whole clause visible. |
| A documentarian asks what “corpus” currently means | Distinguish the archive, paired doctoral scope, and dated 160-pair baseline. Preserve independent 1618 transcription/inventory rather than treating it as an extra edition label. |
| A participant reads normalization as an automatic correction | *tecoár → tekoar* is a spelling change; *tecoár / tocoár* requires a reading decision. Keep both images and their different editions visible. |
| A computational visitor treats a string match as validation | The two *imoetepyra* analyses match yet preserve different annotations. The Studio correction shows output and reference sharing an error. |
| A linguist rejects “delete final a” | Reveal *abá*, describe the supported domain, and request an attested counterexample with a locator. Do not claim a complete stress/class account. |
| An ML researcher asks about test independence | Keep related prayers, editions, and generated variants together in evaluation design; keep constructed data identifiable. No model gains are reported. |
| A teacher asks whether orthography adaptation proves teaching benefit | Show the actual lesson examples; separate a writing mapping from lexical choices and a learning-outcome study. |
| Someone expects regenerated “facsimiles” to be original pages | Keep the actual source image beside a clearly proposed reading-edition view. No altered historical image or completed book-generation pipeline is claimed. |
| Studio access fails or two questions consume five minutes | Return to the prepared captures within 20 seconds; use the 7/9/17/25 cut described above. |

After the talk, record the objection, cited passage, challenged decision, and next test. Preserve unresolved alternatives; invited discussion is not endorsement or programme/community approval.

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
