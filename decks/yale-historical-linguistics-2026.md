---
theme: default
title: Executable analyses of Old Tupi
info: Historical evidence, grammatical representation, and the limits of reproduction
layout: default
class: dec26
defaults:
  class: dec26
aspectRatio: 16/9
canvasWidth: 1200
colorSchema: light
fonts:
  sans: Charis
  serif: Charis
  provider: none
drawings:
  persist: false
transition: none
---

<div class="cover">
<p class="kicker">Yale · Historical Linguistics · 8 December 2026</p>

# Executable analyses of Old Tupi

<p class="subtitle">Historical evidence, grammatical representation,<br>and the limits of reproduction</p>
<p class="byline">Kian Arad Sheik · Universidade de São Paulo<br>Advisor · Thomas Daniel Finbow</p>
</div>

<!--
CORE 01. 1 minute. Thank Claire Bowern and the class. The central question is how an explicit analysis can remain accountable to a historical record that is both limited and mediated. This is a research presentation with a 44-minute core; pause for questions whenever useful. We need not fill the 115-minute class with lecture.
-->

---

# The research problem

<p class="large">How can a grammatical analysis remain testable<br>when the documentary record is incomplete?</p>

- Preserve the passage and the decisions made in reading it.
- Make the proposed grammatical relations explicit.
- Calculate their consequences and compare them with other passages.

<p class="source">Sheik, qualification report, 14 November 2026, chapters 1, 4, 5, and 10</p>

<!--
CORE 02. 2 minutes. An executable analysis is a proposal, not a discovery algorithm. Historical linguists already make explicit comparative arguments. The contribution being tested is whether a shared representation makes those arguments easier to compare, revise, and carry forward through a corpus. A successful output is evidence about the implementation; the linguistic interpretation still requires an argument.
-->

---

# Old Tupi and the limits of the label

<div class="cols"><div>

Historical Tupi-Guarani varieties documented along Brazil's coast enter the record through grammars, religious texts, vocabularies, letters, and other writing.

</div><div>

“Old Tupi” identifies the historical object studied here. It does not erase variation within that record or name every Indigenous language in Brazil.

</div></div>

Modern Nheengatu has its own history and present-day speakers. Contemporary language education is a distinct social context.

<p class="source">Anchieta 1595, title and opening observations; Sheik, ch. 2; Finbow 2022, pp. 75–102</p>

<!--
CORE 03. 2 minutes. Explain the family name only briefly. The presentation concerns historical Tupi texts, not reconstruction of Proto-Tupi-Guarani. Historical labels such as língua brasílica and língua geral must be interpreted in their own contexts. Do not equate Nheengatu with a timeless unchanged Old Tupi or imply that contemporary communities lack agency over their own linguistic practices. Finbow 2022 is reused from the UnB workshop; the current manuscript's historical chapter cites Finbow 2025.
-->

---

# A heterogeneous documentary record

| Source | Evidence it offers | A limitation to retain |
|---|---|---|
| Anchieta, *Arte* (1595) | Explicit rules and examples | A missionary description with its own categories |
| Figueira, *Arte* (1687 edition) | A further grammatical account | Edition and descriptive choices matter |
| Araújo (1618; 1686) | Extended prayers and dialogues | Related editions and translated religious genres |
| *Vocabulário na Língua Brasílica* | Lexical entries and usage | Manuscript and editorial location must be specified |

<p class="source">Full source editions and locators in the accompanying research notes</p>

<!--
CORE 04. 2 minutes. Reuse the source map from the UnB talk, with a smaller selection. These sources are heterogeneous, not interchangeable measurements of one uniform system. Figueira 1687 is the edition named here; the uncertain bracketed date [1621] of another catalogue record is not silently treated as a verified imprint. We do not quote a VLB example with an unresolved edition/page pointer. The prayer genre supplies substantial structure but strongly shapes topic, translation, and repetition.
-->

---

# The paired Araújo corpus

<div class="cols"><div>

The doctorate commits to transcription and executable analysis of the Tupi textual units in **both 1686 and 1618**.

The 1686 scan was the initial working choice because it was easier to read.

</div><div>

The later edition reports changes in words, spelling, sentences, and included material.

Each 1618 passage needs independent collation. Transferring a later analysis begins a comparison.

</div></div>

<p class="source">Araújo 1686, “Aos Religiosos”; Sheik, ch. 4, “The Araújo editions”</p>

<!--
CORE 05. 2 minutes. Both editions are research commitments, not two completed corpora. The broader Old Tupi record is the longer-term horizon. Repeated prayers in successive editions are related textual evidence; counting them as independent confirmations would inflate support. Ask what kinds of change a collation must preserve before a grammatical comparison becomes possible.
-->

---

# A source before an analysis

<SharedImage image="araujo-invocation-crop.png" class="facsimile" alt="Opening of the Lord's Prayer in Araújo's 1686 catechism" />

<div class="cols"><div>

**Printed reading**<br><span class="large">Oré rúb</span>

</div><div>

**Normalized target**<br><span class="large">oré rub</span>

</div></div>

<p class="source">Araújo 1686, printed p. 1, physical scan p. 37, BNP copy. The two page systems are not interchangeable.</p>

<!--
CORE 06. 2 minutes. Locate the first two words in the image. Normalization changes capitalization and the printed accent under a stated orthographic policy; it does not delete a syllable here. The target must be recorded independently of the generated result. The facsimile is the existing manuscript crop, not a newly invented illustration. Its source locator is essential to making the analysis inspectable.
-->

---

# What the record must keep separate

| Level | This example |
|---|---|
| Attestation | Printed **Oré rúb** in the prayer |
| Editorial choice | Normalized **oré rub** |
| Grammatical proposal | Possessor + father, used as a vocative |
| Encoded operation | `(we_ex * father).voc()` |
| Generated result | **oré rub**, with possessor and vocative annotations |

<p class="source">Araújo 1686, p. 1; Sheik, ch. 4, “Readings, normalization, and analysis”</p>

<!--
CORE 07. 2 minutes. This distinction also covers reconstruction and generalization: an inferred analysis must not be presented as letters directly attested on the page. The author supplies the relations. The program calculates their consequences. An exact string match can coexist with a wrong interpretation or a mistaken source reading.
-->

---

# Possession and vocative use

<EvidenceExample example="father" lang="en" />

The same lexical relation is retained; its use affects realization.

<!--
CORE 08. 2 minutes. Read each form aloud without claiming a surviving historical recording. Explain exclusive plural: the group possessing the father excludes the person addressed. NA is the non-active person series; R is the proposed relational form; REF the referential ending; VOC the vocative interpretation. The normalized nominal is a controlled comparison. The prayer directly supplies the vocative, while Anchieta's grammar supports the contrasting pattern. A bare father form can also have a predicative interpretation outside this context.
-->

---

# The scope of the rule

<div class="cols"><div>

**A documented contrast**

Anchieta's *xérúba* contrasts with vocative *xérúb* or *xérúp*.

Final-stressed *abá* remains unchanged.

</div><div>

**A question for the model**

Which lexical and prosodic conditions license the selected form?

A command called `.voc()` is not a complete theory of vocatives.

</div></div>

<p class="source">Anchieta 1595, cap. IV, ff. 8r–8v; Sheik, ch. 5, worked specification</p>

<!--
CORE 09. 2 minutes. Preserve Anchieta's spelling here, unlike the normalized forms on the previous slide. The current realizer reproduces the chosen father contrast but does not yet constitute a stress-sensitive account for every class. Other final vowels and b/p variants require tests. This is a useful place to ask how an executable descriptive rule should state its domain and exceptions.
-->

---

# A small executable analysis

```python
we_ex = Pronoun("1ppe", "we (exclusive)")
father = Noun("uba", definition="(t); father")

(we_ex * father).eval()        # oré ruba
(we_ex * father).voc().eval()  # oré rub
```

`*` combines the possessor and nominal. `.voc()` selects vocative use.

<p class="source">Actual Pydicate output, 1 December 2026. Runnable example and exact dependency hashes accompany the deck.</p>

<!--
CORE 10. 2 minutes. Optional live run: python3 scripts/december-demo.py. The displayed calls use real current API methods. Import declarations are in the runnable script. No machine learning or automatic source interpretation is involved. If the live run is inconvenient, this slide and the saved transcript contain the same output. Do not spend class time debugging an environment.
-->

---

# The complete opening

<EvidenceExample example="invocation" lang="en" />

<!--
CORE 11. 2 minutes. Read the whole sentence before discussing its parts. The bottom lines are phrase-level orientation, not a full morpheme gloss. We have two address expressions followed by a wish concerning the name. The proposed analysis retains attested order. The translation is the conventional prayer translation, not a literal equation between every English and Tupi word.
-->

---

# What the composition diagram asserts

<div class="process"><span>oré rub<br><small>father vocative</small></span><span class="arrow">+</span><span>ybakype tekoar<br><small>resident vocative</small></span><span class="arrow">+</span><span>imoetepyramo nde rera toîkó<br><small>hortative predication</small></span></div>

The predication contains a translative expression, a subject, and a predicate.

A composition edge records how expressions combine. A contextual link records information consulted during realization.

<p class="source">Sheik, chs. 3 and 5. Schematic of the proposed analysis, not a syntactic tree established independently of it.</p>

<!--
CORE 12. 2 minutes. The editable diagram summarizes the linguistic proposal, not every Python object or every morpheme. Within the wish, nde rera is the subject and toîkó the predicate; imoetepyramo is the translative phrase. Different kinds of edge must have explicit meanings. Some program links point back to containing expressions, so the full object structure is not simply a tree.
-->

---

# Nominalization and lexicalized meaning

| Stage | Normalized form | Proposed interpretation |
|---|---|---|
| `eté` | eté | true, genuine |
| `mo * eté` | moeté | honor, respect |
| `pyra * (mo * eté)` | imoetepyra | one / that which is honored |
| Translative construction | imoetepyramo | as something honored |

<p class="source">Araújo 1686, p. 1, in the prayer; Sheik, ch. 3, patient nominalization. Intermediate forms are computed analytical stages.</p>

<!--
CORE 13. 2 minutes. Distinguish the attested whole from computed intermediate forms. The decomposition retains a causative operation and the conventional lexical sense honor. It is not evidence of a demonstrated historical derivation of that meaning. The initial i has competing analyses; the program's provisional object label is not adopted as linguistic proof. The translative suffix is conventionally glossed TRSL in the manuscript.
-->

---

# Identical output can retain different analyses

<div class="cols"><div>

`pyra * (mo * eté)`

<p class="large">imoetepyra</p>

Retains the causative component **mo-**.

</div><div>

`pyra * moeté`

<p class="large">imoetepyra</p>

Treats **moeté** as an atomic lexical entry.

</div></div>

<p class="discussion">What evidence would distinguish these representations?</p>
<p class="source">Current execution, 1 December 2026; Sheik, chs. 3 and 7</p>

<!--
CORE 14. 2 minutes including a brief invitation. The saved replay confirms equal surfaces and unequal annotations. Ask about productive causatives, lexical meaning, related forms, and distribution. A decomposition that merely matches substrings is insufficient. Conversely, storing a conventional meaning does not require suppressing supported internal structure. Longer discussion can happen after the core; accept one or two observations now.
-->

---

# A contextual problem in the Ave Maria

<p class="large">oré îekyî oré rúme béno</p>

<p>we / our · dying / death · we · lie.TEMP · also</p>

In the prayer, “when we are dying as well.”

The directive addresses Mary; the death circumstance concerns the speakers. The two occurrences of **oré** inside that circumstance refer to the same group.

<p class="source">Araújo 1686, p. 2; normalized excerpt and orienting glosses, Sheik, chs. 5 and 7. TEMP = temporal form.</p>

<!--
CORE 15. 2 minutes. Supply the wider context aloud: Santa Maria Tupã sy, etupãmongetá oré iangaîpaba'e resé, “Holy Mary, mother of God, pray for us sinners.” The relevant question is which predications and participants the analysis relates. The orienting gloss deliberately preserves the dying/death ambiguity; it must not silently settle the nominal/verbal analysis. See the optional full-source-context slide if someone wants to examine it further.
-->

---

# A participant link is a hypothesis

<div class="cols"><div>

**Outer relation**

Mary prays; the speakers die.

**Inner relation**

The death and positional expressions concern the speakers.

</div><div>

The implementation must know which expression provides the relevant context.

Matching person labels alone cannot establish discourse identity.

</div></div>

<p class="source">Anchieta 1595, cap. IX, f. 29v, speaking/going contrast; Sheik, ch. 5, contextual realization</p>

<!--
CORE 16. 2 minutes. The framework makes the chosen principal explicit but does not infer it. The current implementation's comparison of lexical person values can conflate different third-person referents. This is a concrete limitation, not a generic caveat. A nominal analysis of the death expression also changes whether it is legitimate to apply a verbal subject-comparison rule. The prayer requires evidence about category, scope, and participants together.
-->

---

# What a disagreement can reveal

<div class="process"><span>Located<br>passage</span><span class="arrow">→</span><span>Proposed<br>analysis</span><span class="arrow">→</span><span>Calculated<br>form</span><span class="arrow">→</span><span>Comparison<br>and revision</span></div>

When an output differs, inspect the reading, normalization, lexical choice, composition, and realization rule.

A revised rule must also be checked against previously analyzed passages.

<p class="source">Sheik, chs. 6 and 10. Cumulative comparison is part of the method.</p>

<!--
CORE 17. 2 minutes. Adapted from the ENAPOL demonstration but with the current manuscript's evidential distinctions. An error in an output does not identify its own cause. A local lexical exception and a global realization change have different consequences. Rechecking prior cases turns the corpus into a continuing set of descriptive obligations. An engineering repair becomes a linguistic result only when the distribution and interpretation justify that conclusion.
-->

---

# Sources and analyses in the working interface

<div class="cols"><div>
<SharedImage image="studio-source.png" alt="Existing manuscript capture of the Studio source view" />
</div><div>
<SharedImage image="studio-tree-detail.png" alt="Existing manuscript capture of an analysis tree in Studio" />
</div></div>

<p class="source">Pydicate Studio. Existing November manuscript captures; source view and analysis view. Optional live demonstration uses the separate checklist.</p>

<!--
CORE 18. 1.5 minutes. Point to the source region and then to the stored analysis. These genuine captures show the documented interface, not a new claim that every workflow has been tested today. The useful interaction is moving between a passage, proposed structure, generated form, and review. The printable deck remains usable without internet or a running Studio service.
-->

---

# Three kinds of evaluation

| Question | Relevant evidence |
|---|---|
| Does the program behave as specified? | Repeatable output; consistent annotations; regression checks |
| Does the analysis explain the text? | Reading, distribution, context, and independently assessed alternatives |
| Does the resource help its users? | Observed tasks, local decisions, and evaluation with intended users |

String agreement cannot answer all three questions.

<p class="source">Sheik, ch. 10. No measured learning gain or community-wide adoption is claimed.</p>

<!--
CORE 19. 2 minutes. The fresh 42-expression replay is a bounded engineering result. It is not a coverage percentage, an independent linguistic adjudication, or evidence of educational benefit. Explain that a passage can remain valuable even when its computational analysis is unfinished. Future evaluation needs independently reviewed cases and reserved material, with failures retained and described.
-->

---

# The documented inventory

| November manuscript snapshot | Expression/reference pairs | Recoverable page/section metadata |
|---|---:|---:|
| Araújo 1686 | 119 | 119, including source annotations |
| Bettendorff | 40 | 0 in this manifest |
| Catecismo Brasílico 1618 | 1 | 0 in this manifest |

These **160 pairs** are not 160 independently adjudicated analyses or a coverage percentage for either complete edition.

<p class="source">Sheik, ch. 10, source-status table, 14 November 2026. The 42-expression demonstration is a separate controlled replay.</p>

<!--
CORE 20. 1 minute. This is a dated baseline from the manuscript, not a live project counter. Of the Araújo records, 73 have saved page/section fields; the other 46 recover them from source annotations. The Bettendorff and 1618 manifest metadata gaps do not imply that every earlier source check is nonexistent. No count of independently adjudicated analyses is available, and a complete textual-unit census is still needed for a coverage denominator.
-->

---

# Historical databases and accountable reuse

**Bowern (2015)** combines detailed historical comparison with larger database analysis.

**Bowern (2016)** distinguishes source transcription from standardized representation and records source quality and access conditions.

For this project, the question is how to preserve those distinctions when an analysis also becomes executable.

<p class="source">Bowern 2015, §§2–3, 6; Bowern 2016, §§3.1, 4.2–4.3, 6.2–6.3. This is a methodological comparison, not a claim of historical influence.</p>

<!--
CORE 21. 2 minutes. These publications were read for this presentation. Avoid importing a numerical sample threshold from phonological wordlist studies into grammatical analysis. The application here is the dependence of a generalization on its selected data and coding decisions. The relation to the Old Tupi project is my comparison, not a claim that Bowern endorses this framework. Ask whether the executable layer makes interpretive choices more visible or merely easier to repeat.
-->

---

# Representation choices that need criticism

- Which relations belong in composition, and which belong in context?
- What independently motivates a lexical category or morpheme boundary?
- What evidence distinguishes analyses that generate the same string?
- How should related editions and repeated prayers count in evaluation?

<p class="source">Sheik, chs. 5, 7, 8, and 10; questions for discussion</p>

<!--
CORE 22. 2 minutes. Revisit the three cases instead of offering abstract questions alone. The father example raises category and use; the patient form raises decomposition and lexicalization; the Ave Maria raises attachment and discourse identity. Invite criticism of the representational commitments, not just requests for new features. Ask which alternative formalization would most clearly expose a mistake.
-->

---

# The next research phase

Complete and compare the **1686 and 1618** textual inventories, transcriptions, and auto-glosses.

Use those analyses to study constructions and variation, with independently reviewed material and explicit competing accounts.

Generation from a supplied analysis already runs. Broader controlled-generation experiments and a second-language implementation remain research possibilities.

<p class="source">Sheik, ch. 11. Completion and cross-language adequacy are not current results.</p>

<!--
CORE 23. 1.5 minutes. The remaining doctorate is primarily linguistic analysis, transcription, and review, alongside software changes required by new evidence. There is no compulsory or completed second-language pilot. Generation can help test consequences, but unattested generated sentences do not become historical examples. Generality needs a separate language's categories and failure conditions.
-->

---

# Discussion

<p class="discussion">What would make you reject one of these analyses?</p>

What evidence should be reserved for a meaningful test?

Which historical comparison would most improve the framework?

What should remain unresolved in the published resource?

<!--
CORE 24. 1 minute to open discussion; the core through here totals about 44 minutes. Do not force the remaining class into a single Q&A format. Suggested discussion blocks: 10 minutes on evidence/normalization, 10 on the same-surface alternatives, 10 on evaluation and generalization. If discussion begins earlier, omit the optional examples. Record objections faithfully after the class; do not claim consensus from silence.
-->

---

# Selected references

<div class="small">

Anchieta, José de. 1595. *Arte de grammatica da lingoa mais usada na costa do Brasil*. Coimbra, Antonio de Mariz. [BBM scan](https://digital.bbm.usp.br/handle/bbm/4674).

Araújo, António de. 1618. *Catecismo na lingoa brasilica*. Lisboa, Pedro Crasbeeck. [BNP](https://purl.pt/22940). 1686. *Catecismo brasilico da doutrina Christãa*, revised by Bertholameu de Leam. Lisboa, Miguel Deslandes. [BNP](https://purl.pt/14250).

Bowern, Claire. 2015. Data “big” and “small”. *Linguistics Vanguard* 1(1), 295–303. [DOI](https://doi.org/10.1515/lingvan-2014-1009).

Bowern, Claire. 2016. Chirila. *Language Documentation & Conservation* 10, 1–44. [Full text](https://scholarspace.manoa.hawaii.edu/bitstream/handle/10125/24685/bowern.pdf).

</div>

<!--
CORE 25. Reference slide, not additional lecture time. Complete titles and remaining bibliographic entries are in notes/december-2026/historical-linguistics-notes.md and the shared bibliography. Bowern 2015 has a December 2014 online date; use the journal issue year. The 2016 paper is consulted at the specified sections, not treated as a source for Old Tupi forms.
-->

---

<p class="optional">Optional · source comparison</p>

# Two printed versions of the prayer opening

<SharedImage image="araujo-invocation-crop.png" class="facsimile" alt="Araújo 1686 prayer opening" />
<SharedImage image="bettendorff-invocation-crop.png" class="facsimile" alt="Bettendorff 1800 reprint prayer opening" />

<p class="source">Top: Araújo 1686, p. 1. Bottom: Bettendorff 1800, p. 2. The lower item is a posthumous reprint, not a seventeenth-century imprint.</p>

<!--
OPTION 26. 3 minutes. Compare tecoár in Araújo with tocoár in Bettendorff's 1800 reprint. The manuscript treats the latter as a probable printing error, not a silently corrected reading. Repeated imagery is purposeful evidence comparison. Ask what additional material would distinguish printing error from linguistic variation. Preserve edition identity even where the wording is similar.
-->

---

<p class="optional">Optional · full grammatical context</p>

# The Ave Maria request

<div class="small">

*Santa Maria Tupã sy, etupãmongetá oré iangaîpaba'e resé*<br>
Holy Mary · God · mother · pray.IMP · us · sinners · for

*ko'yr irã oré îekyî oré rúme béno*<br>
now · future · we/our · dying/death · we · lie.TEMP · also

“Holy Mary, mother of God, pray for us sinners now and also in the future, when we are dying.”

</div>

<p class="source">Araújo 1686, p. 2; normalized text and orienting glosses from Sheik, ch. 5. IMP = imperative; TEMP = temporal form. Nominal and verbal readings remain in comparison.</p>

<!--
OPTION 27. 4 minutes. This is the request portion, not the whole Ave Maria. The word glosses orient readers and do not adjudicate the full morphological analysis. Compare a verbal “we die” account with a nominal “our death/dying” account. Both must explain the neighboring positional form and temporal particles. Do not describe the detached program output as a historically licensed independent clause.
-->

---

<p class="optional">Optional · formalism comparison</p>

# What a different implementation would test

**Grammatical Framework** provides a comparison in typed composition and concrete realization, including inflectional information.

**Finite-state morphology** provides a comparison in lexical-to-surface relations.

For the same Tupi example, specify the required features, permitted combinations, and predicted output in each account.

<p class="source">Ranta 2004, §§2.1–2.4, 5.1, 5.6; Beesley & Karttunen 2003; manuscript ch. 8. These are comparisons, not claims of superiority.</p>

<!--
OPTION 28. 3 minutes. The existence of Python objects does not show that another formalism cannot represent Tupi morphology. The useful comparison is the location of information and the constraints on composition. Use ybakype tekoar from the visible prayer as the shared target. A future comparison should implement both accounts rather than redescribe one in two vocabularies.
-->

---

<p class="optional">Optional · reproducible demonstration</p>

# The generated form and its annotations

```text
oré[POSSESSIVE_PRONOUN:1ppe]
r[PLURIFORM_PREFIX:R]ub[ROOT][VOCATIVE]
```

Removing the labels yields **oré rub**.

The labels record the implementation's analysis. Their names remain open to linguistic criticism.

<p class="source">Exact current output for the father vocative, 1 December 2026, line break inserted for display.</p>

<!--
OPTION 29. 2 minutes. Run the portable small demonstration and show its JSON transcript if wanted. 1ppe means first-person plural exclusive in the interface. These are literal runtime labels, not a standardized interlinear gloss. Distinguish annotation consistency from interpretation: stripping tags can verify the same surface while preserving a disputable analysis.
-->
