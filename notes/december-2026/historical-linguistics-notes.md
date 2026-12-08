# Auto-gloss · Yale historical linguistics

**Tuesday 8 December 2026, 9:30 a.m. · 37 Hillhouse G-08 · English · approximately 45 minutes, followed by discussion.** The title follows Kian’s 3 December reply to Claire: *Auto-gloss: Executable Linguistic Representations. A Research Framework and an Old Tupi Implementation.* Claire has invited the department; corpus building, documentation, evidence, and computation all matter.

Revised 8 December. **42 slides: 33 timed, one resources screen, eight discussion backups.** The source comments contain the complete presenter notes. Review at **http://localhost:3041/** and **http://localhost:3041/presenter/**. The Portuguese presentation has been delivered and is unchanged.

## Argument

Begin with the doctoral project, then the correct author map, historical/community context, and a cited grammatical orientation. The original isolated *orébe* opening is removed. Preserve the successful archive inventory and paired Araújo scope. Treat Bettendorff as a proposed historical comparison: Navarro’s transition claim is tested against the transmitted text and construction distributions, not assumed from its date.

Introduce the attested *orébe/orébo* alternatives through Araújo’s occurrence and Anchieta’s original paradigm. Distinguish transcription, normalization, and analysis through the translated invocation, without assuming an unexplained missing nominal ending. After the plain-language auto-gloss definition, explain the generic representation and the operator key before showing any concrete Pydicate expression or tree. Reuse the ENAPOL daily-food request with interlinear glosses. Reveal the literal dative annotations and explain their series label, then show the report’s actual source/text/features view and the corpus-derived headword lookup. The ENAPOL bootstrapping cycle leads into Studio’s source checking and revision.

The conclusion develops concrete uses: multiple written realizations, revision-aware reading editions, source-linked training data, and existing teaching examples. Separate demonstrated outputs from proposed pipelines and experiments. The project supplies an explicit analysis; execution does not discover or adjudicate that analysis. Ask for specific counterexamples and evaluation designs before the 16 December qualification.

## Modeled route

| Content clock | Slides | Task |
|---|---|---|
| 0:00–4:15 | 1–4 | Project, language/history, grammatical orientation |
| 4:15–9:55 | 5–9 | Source inventory, proposed historical boundary, doctoral corpus |
| 9:55–12:55 | 10–11 | Dative variation and editorial layers |
| 12:55–16:55 | 12–14 | Auto-gloss definition, generic representation, operator key |
| 16:55–24:50 | 15–19 | Dative descriptions, glossed request, execution, report/corpus outputs, clause relations |
| 24:50–29:20 | 20–23 | Vocative domain, equal-output alternatives, bootstrapping cycle |
| 29:20–33:20 | 24–26 | Studio source, structure, and reference correction |
| 33:20–38:35 | 27–30 | Three spellings, reading editions, datasets, teaching |
| 38:35–42:00 | 31–33 | Baseline, evaluation, focused discussion questions |
| During discussion | 34; 35–42 as needed | Resources and optional evidence |

**42:00 content + 1:00 transitions + 2:00 reserve = 45:00.** Discussion follows; its length is not fixed by this plan. These are modeled allocations, not an aloud rehearsal. The route manifest is authoritative for individual seconds. Checkpoints exclude the shared transition allowance.

The 30-minute contingency uses slides **1,2,3,4,9,11,12,13,14,15,16,17,18,21,23,24,26,27,29,31,32,33,34**: 27 minutes content, one minute transitions, two minutes reserve. Give the archive overview orally while on the language/typology slides, then move directly to doctoral scope. Preserve both the formal representation and operator key before the executable example. Do not rush all 42 slides.

If five minutes are lost during the full route, skip **19,20,25,28** (**1:15 + 1:00 + 1:30 + 1:00 = 4:45**) and shorten the Studio-source introduction on24 by15seconds. These are duplicate explanatory views, not protected route evidence: the complete gloss remains on 16, the vocative contrast can be recalled on the rule-domain slide 21, Studio’s source and correction remain on 24/26, and orthographic variation remains on 27. The full-clause edition view on 28 is available again during questions. Keep the formal/operator introduction, source-reading distinctions, historical comparison, worked dative, correction, and evaluation.

## Introducing the formal notation

**Slide 13** uses the submitted report’s exact summary, `p = ⟨ℓ, c, A, M⁻, M⁺, F, π⟩`: lexical value, analytical category, ordered arguments, preceding/following modifier lists, constructional settings, and a principal link to the containing expression. Define these locally rather than asking the audience to memorize the tuple. The stored lexical value is not necessarily a morphological root. The construction interprets argument positions; a slot is not universally “subject” or “object.” Modifier lists are implementation structures, not automatic proof of linguistic adjuncthood. The principal link supplies context for dependent realization.

`R_L(p,k)` is the surface-form realization function, producing a written string, and `A_L(p,k)` is its annotated-realization counterpart, producing the string with tags attached to its realized parts, for analysis p in language L and context k. The tuple summarizes selected object fields; source readings, definitions, normalization choices, and review records remain linked outside it. The framework’s “predicate” is broader than a truth-valued predicate and includes nouns, particles, and postpositions. Source: submitted `04-framework.tex`, “Terms and a minimal formal description,” tuple-map and tuple component sections, followed by “From stored relations to realization.”

**Slide 14** supplies the reading key before the first concrete code on **17**. Emphasize `*`, `.var(n)`, and evaluation because those are needed immediately. Multiplication composes units but has no universal head/argument direction: class-specific operations interpret its operands. Binary `+` attaches modifying material; unary `+` on a pronoun suppresses its independent word while retaining person marking. Unary minus toggles negation. In the clause diagnostics, `P << D` makes D a following dependent of P, and `D >> P` makes D a preceding dependent of P; class-specific behavior prevents interpreting these as universal word-order arrows. `.voc()` and `.var(n)` select realization choices; `.eval()` requests output. The table groups these methods with operators as a practical reading aid, not as a claim that they are the same Python construct. Sources: `04-framework.tex` argument/modifier/realization sections; `11-prayer.tex` operator explanations and principal–dependent diagnostics; inspected implementation overrides. No `**` operation is assumed.

## Demonstrations and fallback

**Grammar, slide 17:** `PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py --output /tmp/historical-dec8-runtime.json`. This reads sibling `nhe-enga` and `oldtupicorpus` without changing them. Eight output checks reproduce both dative variants, possessed noun, vocative, abá control, two nominalization alternatives, and the complete daily-food request. The two nominalizations share a surface but differ in annotations. Three word renderings and three full-clause renderings are also checked. The literal annotated dative is asserted as `oré[PATIENT_PREFIX:1ppe]be[POSTPOSITION:DATIVE]`; PATIENT_PREFIX labels the pronominal series, not the recipient’s semantic role. The saved report includes hashes of imported Python sources. This does not rerun the December 1 42-case suite or establish corpus coverage. Show the saved slide if execution fails; execution substitutes for part of the slide’s allotted time.

**Studio, slides 24–26:** introduce a different passage: **unit 0067, eporapiti umẽ, “Do not kill (people),” Araújo 1686 printed p. 5 / scan p. 41**. The images are genuine qualification-report captures of the archived native interface. The current browser application is linked on slide 25. The reviewed README/help document the browser workflow; the public help page returned HTTP 200. An authenticated session could not be inspected during this revision because the browser host was unavailable.

Before class, open the desired passage in your signed-in Studio tab. Show the source region, expand a branch, and inspect its output. Keep this read-only and within the four-minute Studio segment. If the browser is not ready within **20 seconds**, stay with the prepared captures. The review example deliberately contrasts the former output/reference *eporoapiti umẽ* with the source-based correction *eporapiti umẽ*. A matching reference can conceal the same error as a generated output.

**Report and corpus, slide18:** the actual submitted qualification report’s p.283 (physical291) displays this same daily-food request with source crop, normalized string, and emitted morpheme/features table. The table opens the full original report page; the crops are documentary extracts, not a new transcription or a mockup. The record’s “approved” workflow label does not mean independent linguistic review; the full page lists its missing evidence fields. [Asset provenance and corpus implementation](historical-outputs-sources-20261208.md).

The **Open corpus explorer** link opens [uba, “father”](https://kiansheik.io/oldtupicorpus/?query=uba&metric=headword&sort=best_match&dir=asc). Open **Attestations** and compare *tuba*, *oré rub*, *tubamo*, and *nde ruba* in their complete passages. The builder groups encoded occurrences using lexical headword/category; it does not separately enumerate every possible inflection. A follow-up search for **supé** or surface alias **orébe** returns to the dative. Show this within the slide’s90seconds, using an already-open tab; if loading takes20seconds, stay with the report extract. The code route and public reachability were checked; no current live coverage count or full interactive acceptance is claimed. Source-image links are not assumed for every explorer entry.

**Bootstrapping, slide23:** reuse the ENAPOL cycle in English: implement one line, generate, compare, accept the reviewed case, run the entire accumulated regression set, and move to the next line. A mismatch sends us back to the reading, lexicon, structure, or grammar; a regression sends us back before accepting the revision. The shared grammar and lexicon grow through these decisions. Matching a stored reference is a check, not proof of a unique or correct linguistic analysis. The next Studio slide shows that workflow in practice.

## Reveal and backup cues

- Slide 3 uses the exact Portuguese-deck map. Click **Enlarge map** for its full legend. Slide 4 introduces agglutinative morphology and mono-/disyllabic reduplication, debated active–stative alignment, and Indicative II with citations. A preposed focused adverbial can affect verbal realization; do not generalize this to every adverb or confuse the observation with unrestricted topicalization.
- Slide 8 states Navarro’s proposed transition and a test using the earlier-text grammar. Hold a baseline fixed, compare located constructions and required revisions, and distinguish grammatical differences from spelling, translation, and editorial transmission.
- Slide 10 compares Araújo’s *orébe* with Anchieta’s *orébe/orébo* paradigm. The source page opens in full on click; both forms are already attested in 1595. The inspected Bettendorff page reads *orébe*, so its stored *orébo* output is not evidence for a dated change.
- Slide 11 translates “our Father!” before separating the printed spelling, working spelling, and proposed analysis. The nominal/vocative contrast comes later in its own context.
- Slides 13–14 introduce the exact generic representation and operator key; retain them in both prepared routes. No concrete Pydicate expression or tree precedes this explanation.
- Slides 16 and 19 use the report’s aligned morpheme gloss. Read the English translation first. The literal annotated dative appears after a click on 17; distinguish its implementation series label from its recipient role.
- Slide 21 reveals *abá*, “person,” before the rule-domain conclusion; slide 22 translates both equal-output nominalizations. Both analyses preserve a form, but their annotations retain different morphological information.
- Slides 27–28 reveal the three word/clause mappings. They are implemented conventions used in the lesson materials, not universal community standards. The working clause is `oré rembi'u 'ara îabi'õndûara eîme'eng kori orébe`; Potĩguara mapping gives `oré rembi'u 'ara iabi'õnduara eime'eng kori orébe`; Olivença mapping gives `oré rembi'u 'ara îabi'õndwara eîme'eng kori orébe`. The same translation and analysis accompany all three.
- Slide 30 keeps the translated inclusive/exclusive lesson examples. Expressions of thanks mentioned in notes are lexical selections, not transliterations.
- Slide 33 asks how to distinguish grammatical change from editorial change, which unseen constructions best test the earlier-text grammar, and what corpus evidence can discriminate between analyses with identical outputs. Invite a source, construction, or test design rather than a general verdict.
- Backups: **35** inventory; **36** ten books; **37** invocation; **38** dependent forms; **39** full ENAPOL tree; **40** framework comparison; **41–42** references.

## Focused rehearsal simulations

These are desk-based preparation exercises, not reports of audience responses or external review.

| Pressure on the explanation | Prepared response / resulting edit |
|---|---|
| A historical linguist has never read Python | Slides 13–14 define the generic representation and notation before concrete code on 17. The source and dative descriptions precede execution; 16/19 keep the clause glossed and translated. |
| A documentarian asks what “corpus” currently means | Distinguish the archive, paired doctoral scope, and dated 160-pair baseline. Preserve independent 1618 transcription/inventory rather than treating it as an extra edition label. |
| A participant reads a stored variant as historical evidence | Anchieta documents both dative alternatives. The inspected Bettendorff page reads *orébe* despite the stored *orébo* output; source inspection controls the reading. |
| A computational visitor treats a string match as validation | The two *imoetepyra* analyses match yet preserve different annotations. The Studio correction shows output and reference sharing an error. |
| A linguist rejects “delete final a” | Reveal *abá*, describe the supported domain, and request an attested counterexample with a locator. Do not claim a complete stress/class account. |
| An ML researcher asks about test independence | Keep related prayers, editions, and generated variants together in evaluation design; keep constructed data identifiable. No model gains are reported. |
| A teacher asks whether orthography adaptation proves teaching benefit | Show the actual lesson examples; separate a writing mapping from lexical choices and a learning-outcome study. |
| Someone expects regenerated “facsimiles” to be original pages | Keep the actual source image beside a clearly proposed reading-edition view. No altered historical image or completed book-generation pipeline is claimed. |
| Studio access fails or two questions consume five minutes | Return to the prepared captures within 20 seconds; use the 19/20/25/28 cut plus15second trim described above. |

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

## Feedback revision source additions

[Source evidence and the Bettendorff reading discrepancy](historical-feedback-sources-20261207.md). The grammatical orientation cites Ferraz Gerardi 2023:24,128 (https://doi.org/10.15496/publikation-83610) and Vieira 2014:675–677 (https://doi.org/10.1590/0102-445075991809767769). Gerardi disputes an overall split-S alignment, so the slide distinguishes the marking patterns from their analysis. Vieira’s focused-adverbial account is not reduced to unrestricted topicalization. The history/reclamation slide cites Finbow 2025:7–16, Araújo da Silva2024:8–10, and Santos & Porto2020:1–4. Full bibliography and source boundaries are in the slide comments.

## December8 source additions

[Castilho, reduplication, Tupinakyîa, report extracts, and corpus/neologism links](historical-outputs-sources-20261208.md). The cover states “PhD candidate in Linguistics” and names Dr. Thomas Daniel Finbow, as requested by the author. Castilho’s1613 manuscript is distinguished from Ayrosa’s1937 edition; no unsupported priority claim is added. The neologism service is linked as a community dictionary on34.
