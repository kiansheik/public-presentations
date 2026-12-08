---
theme: default
title: 'Auto-gloss: Executable Linguistic Representations. A Research Framework and an Old Tupi Implementation.'
info: 'Yale Department of Linguistics, 8 December 2026, 9:30 a.m. Historical sources, corpus building, and executable analysis.'
layout: default
class: dec26 hist26
defaults:
  class: dec26 hist26
aspectRatio: 16/9
canvasWidth: 1200
colorSchema: light
preloadImages: false
fonts:
  sans: Charis
  serif: Charis
  provider: none
drawings:
  persist: false
transition: none
---

<div class="hl-cover">
<div>
<p class="kicker">Yale · Department of Linguistics · 8 December 2026</p>

# Auto-gloss

<p class="hl-title">Executable Linguistic<br>Representations</p>
<p class="hl-subtitle">A Research Framework<br>and an Old Tupi Implementation</p>
<p class="hl-byline">Kian Arad Sheik · University of São Paulo<br>Advisor · Thomas Daniel Finbow</p>
</div>
<figure><SharedImage image="facsimile-1686-title.png" alt="Title page of Araújo's catechism, second impression, 1686" /><figcaption>Araújo · <em>Catecismo brasilico</em> · 1686</figcaption></figure>
</div>

<!--
01 · title · 45 seconds in the main route.
Thank Claire and the department. I study Old Tupi through its surviving historical documents. I am building a corpus and an executable grammatical description together, so that a passage remains connected to the decisions used to analyze it. The talk begins with the sources, develops a small analysis, and ends with the authoring environment and uses of the resulting corpus.
The title is the one sent to Claire on 3 December. Confirmed visit: Tuesday 8 December, 9:30 a.m., 37 Hillhouse G-08; about 45 minutes, followed by discussion. Source: author-supplied correspondence; submitted qualification report, 14 November 2026. Auto-gloss is defined on slide 12.
-->

---

# A written form and an analysis

<figure class="hl-strip"><EnapolImage image="araujoPaiNosso" alt="Araújo 1686, printed page 2, with the daily-food request underlined" /><figcaption>Araújo 1686, p. 2 · the daily-food request</figcaption></figure>
<div class="hl-two hl-opening">
<div><p class="hl-form">orébe</p><p>“to us” · exclusive</p></div>
<div v-click="1"><p>The analysis relates this form to <strong>oré</strong>, “we,” and <strong>supé</strong>, “to/for.”</p><p>How can we keep that proposal available when we search, revise, and reuse the text?</p></div>
</div>

<!--
02 · problem · 60 seconds in the main route.
Begin with a visible form, not a software architecture. This occurs in the prayer's request for daily food. The normalized form is orébe, “to us,” excluding the addressee. Its relation to the pronoun and dative is a grammatical proposal supported by the descriptive tradition. We will return to the complete line after locating the sources. The project makes such decisions explicit enough to inspect and revise.
The underlining belongs to the author's ENAPOL source crop; the printed page is 2, not 1. A source image, a reading, an analysis, and an executable result are different objects. Sources: ENAPOL slide 6; qualification chapters on framework and grammatical development.
-->

---

# Old Tupi along the Atlantic coast

<div class="hl-split">
<div><p><strong>Tupi-Guarani family</strong><br>within the Tupian stock</p><p>Closely related varieties recorded mainly in the sixteenth and seventeenth centuries.</p><p>Historical names include <em>língua brasílica</em> and “the language most used on the coast of Brazil.”</p></div>
<figure class="hl-map"><DeckImage image="tupi-dist-mapa.jpg" alt="Kian Sheik's map of approximate sixteenth-century coastal distributions" /><figcaption>Approximate sixteenth-century distributions · map by Kian Sheik</figcaption></figure>
</div>

<!--
03 · language · 75 seconds in the main route.
Briefly locate Brazil and the coast. Old Tupi is a modern research designation for this complex of historical varieties, not evidence that every polity used the same name or spoke identically. The map is my own reused UnB map; its distributions are approximate. Tapuia is a historical classification on the map, not a linguistic family.
The advertised reconstruction concerns analysis from historical records in this talk. I am not presenting a reconstruction of Proto-Tupi-Guarani. Nheengatu is a living language with its own history and speakers. Sources: qualification historical-background chapter; Finbow 2025; Cruz, Magalhães, and Praça 2019. Map provenance: notes/december-2026/portuguese-map-20261206.md.
-->

---

# Early accounts and recorded language

<div class="hl-catalog">
<table><thead><tr><th>Work / text date</th><th>What it contributes</th></tr></thead><tbody>
<tr><td>Staden · 1557<br>Thevet · 1557/58</td><td>Words, names, and accounts of encounters</td></tr>
<tr><td>Gândavo · 1576<br>Léry · 1578</td><td>Colonial description; dialogue, vocabulary, and song</td></tr>
<tr><td>Soares de Sousa · 1587<br>Cardim · late 1500s</td><td>Lexicon, peoples, and reported language distributions</td></tr>
<tr><td>d’Abbeville · 1614<br>d’Évreux · 1615</td><td>Missionary accounts from Maranhão</td></tr>
</tbody></table>
<figure><DeckImage image="cardimtratados.png" alt="Passage from Fernão Cardim's account of coastal peoples and languages" /><figcaption>Cardim · a colonial account of peoples and languages</figcaption></figure>
</div>

<!--
04 · accounts · 75 seconds in the main route.
This is a map of the archive, not a list to read aloud in full. These works preserve different amounts of language. A name or word embedded in a European account is not equivalent to an extended dialogue. Léry is particularly useful for reported interaction and song; the Maranhão accounts extend the geographic and documentary setting.
Dates here identify works or composition periods, not necessarily the later printed copies consulted. Thevet's 1557/58 publication dating is retained as a range; Soares's 1587 is the text date. Cardim's texts circulated and were published later. Source inventory adapted from the author's UnB deck, source cards and timeline. These contextual sources are not all encoded in the current working corpus.
-->

---

# Grammars and lexical descriptions

<div class="hl-split hl-description">
<figure><DeckImage image="anchieta-arte-grammatica.png" alt="Title page of Anchieta's 1595 grammar" /><figcaption>Anchieta · <em>Arte de grammatica</em> · 1595</figcaption></figure>
<div class="hl-entries">
<p><strong>Anchieta · 1595</strong><br>Rules, paradigms, examples, and regional observations.</p>
<p><strong>Figueira · early 1600s</strong><br>A further grammatical description, with later editions.</p>
<p><strong><em>Vocabulário na Língua Brasílica</em></strong><br>Manuscript lexicography, subsequently edited.</p>
<p v-click="1"><strong>Navarro · 2013</strong><br>A modern synthesis and a route back to cited passages.</p>
</div>
</div>

<!--
05 · descriptions · 75 seconds in the main route.
Historical grammars preserve explicit generalizations, but their categories also need interpretation. Lexicography supplies meanings, combinations, and references that can lead us back to the text. Navarro's dictionary is a central practical route into those sources; it is not a colonial document or a replacement for checking a quotation.
The UnB chronology gives Figueira 1621; the previously selected scan is the 1687 edition, and editions must remain distinct. VLB manuscript history and published editorial layers require specific edition/page references for individual forms. Do not repeat the unresolved VLB II,62 pointer as verified. Sources: UnB inventory; qualification Sources chapter; Anchieta 1595; Figueira 1687; Navarro 2013.
-->

---

# Extended texts and different voices

<div class="hl-split">
<div class="hl-entries">
<p><strong>Catechisms, poetry, and drama</strong><br>Anchieta; Araújo (1618, 1686); Bettendorff (1687).</p>
<p><strong>Political correspondence</strong><br>Six surviving Tupi letters from named Potĩguara leaders · 1645.</p>
<p><strong>Performance texts</strong><br>The <em>Chorus Brasilicus</em>, performed in Lisbon in 1619.</p>
</div>
<figure><SharedImage image="chorus/sousa-1619-f10r-chorus-detail.png" alt="Printed Tupi lyrics associated with the Chorus Brasilicus" /><figcaption>Sousa · <em>Tragicomedia</em> · 1619<br>Tupi lyrics preserved in print</figcaption></figure>
</div>

<!--
06 · genres · 80 seconds in the main route.
The archive is more than descriptions of a language. Extended texts let us investigate constructions in discourse, although genres and translation histories constrain what they show. The letters provide a rare comparison with named Indigenous senders and political purposes. Distinguish sender, dictator, signatory, and scribe wherever the evidence permits.
Briefly connect the visit to Chorus Brasilicus: surviving lyrics supported the Yale/USP collaboration; the historical music did not survive. I contributed linguistic work, not a recovery of the original melody. Keep this to about twenty seconds so the research talk does not become the separate Chorus talk. Sources: qualification Sources chapter; Navarro 2022 on the six letters; inspected Sousa 1619 source; Yale MacMillan article, 26 August 2026.
-->

---

# A historical core, not a hard linguistic cutoff

<div class="hl-date-line"><div><b>1500s–1600s</b><span>Main historical documentation</span></div><div><b>1687</b><span>Bettendorff’s catechism</span></div><div><b>1800</b><span>The later reprint used here</span></div></div>
<p class="lead">A publication date, a text’s history, and a stage of a language are different things.</p>
<p v-click="1">Later Língua Geral and Nheengatu records require their own historical comparison.</p>

<!--
07 · boundaries · 70 seconds in the main route.
The sixteenth and seventeenth centuries provide a practical documentary core. Bettendorff is a useful late reference point, not a claim that the language changed discontinuously in 1687. A later imprint can preserve earlier material. Conversely, the same historical language label does not guarantee that two texts represent the same variety or period.
The report uses a posthumous 1800 reprint of Bettendorff for the prayer comparison; its imprint must not be labeled 1687. The wider program can connect to later documentation without silently absorbing it into the same corpus. Sources: UnB corpus-boundary discussion; qualification Sources and historical-background chapters; Bettendorff 1800 title.
-->

---

# The doctoral corpus

<div class="hl-split">
<div><div class="hl-edition"><b>1618</b><p>Araújo’s first edition<br>Independent transcription and inventory</p></div><div class="hl-edition"><b>1686</b><p>Amended second impression<br>The initial working text</p></div><p class="hl-emphasis">Align corresponding passages and preserve the differences.</p></div>
<div><h2>More than opening prayers</h2><p>Ten books, including doctrinal dialogues, ritual instructions, a calendar, and a kinship catalog.</p><p v-click="1">The doctorate commits to the Tupi material in <strong>both editions</strong>.</p><p class="hl-caption">The wider Old Tupi archive is the longer-term program.</p></div>
</div>

<!--
08 · scope · 100 seconds in the main route.
Starting with 1686 was a practical choice because its available scan was easier for me to read. The 1686 notice describes changes to vocabulary, spelling, sentences, and selections of material. These are the editors' stated intentions; collation is needed to establish what actually changed in each passage.
The two editions are related evidence, not independent observations whenever a prayer repeats. The 1618 edition needs its own census and transcription before transferred analyses can be accepted. There are 371 numbered positions in the 1686 body, but pages are not the denominator for linguistic coverage. The full ten-book inventory is in a backup. Source: qualification Sources chapter, tables of locators and book spans; Araújo 1686, Aos Religiosos.
-->

---

# A variant is a question for the reader

<figure class="hl-comparison-source"><SharedImage image="araujo-invocation-crop.png" alt="Araújo 1686 opening prayer with tecoár" /><figcaption>Araújo · 1686 · printed p. 1</figcaption></figure>
<figure class="hl-comparison-source"><SharedImage image="bettendorff-invocation-crop.png" alt="Bettendorff 1800 prayer opening with tocoár" /><figcaption>Bettendorff · 1800 reprint · printed p. 2</figcaption></figure>
<p v-click="1" class="hl-emphasis"><em>tecoár → tekoar</em> changes a writing convention.<br><em>tecoár / tocoár</em> also requires a decision about the reading.</p>

<!--
09 · editions · 120 seconds in the main route.
Read the two relevant forms. Changing c to k or the accent convention is a declared orthographic operation. The vowel difference between these printed forms is a separate textual and linguistic problem; it cannot be justified merely by selecting a spelling profile. The report adopts a reading for its analysis while retaining the source comparison.
This is why I preserve the document, diplomatic reading, normalized target, and analysis separately. The reprint is an additional comparison, not a license to overwrite Araújo's text or proof of a historical sound change. Sources: qualification prayer opening and historical-background chapters, source crops copied from the submitted report.
-->

---

# Transcription, normalization, and analysis

<div class="hl-layers">
<div><span>Printed reading</span><p>Oré rúb</p><small>Capital and accent retained</small></div>
<div v-click="1"><span>Working spelling</span><p>oré rub</p><small>The same written reading, normalized</small></div>
<div v-click="2"><span>Proposed structure</span><p>oré = r-ub</p><small>1PL.EXCL = R-father · vocative</small></div>
</div>
<p v-click="3" class="hl-emphasis">Removing a written accent is not the same operation as explaining the absence of nominal <em>-a</em>.</p>

<!--
10 · layers · 120 seconds in the main route.
The diplomatic reading follows the report's collation of Araújo 1686, p.1. The normalized target follows the project's working spelling, largely mediated by Navarro. The third line introduces a grammatical interpretation: possessors and a vocative, with a proposed relational boundary. R means relational form; the equals sign marks the proposed clitic boundary. These are analytical symbols, not punctuation read from the source.
The speaker group excludes the addressee. The contrast with oré ruba will return later. The printed accent question, a spelling policy, a lexical meaning, and a constructional analysis can each be revised for different reasons. Source: qualification Sources chapter, source-pipeline table; prayer and historical-background chapters.
-->

---

# The passage remains identifiable

<div class="hl-record">
<div><b>Document</b><p>Araújo · 1686<br><em>Padre Nosso</em></p></div>
<div><b>Location</b><p>Printed p. 1<br>Physical PDF p. 37</p></div>
<div><b>Reading</b><p>Source image<br>Diplomatic text</p></div>
<div><b>Analysis</b><p>Normalized target<br>Auto-gloss and review</p></div>
</div>
<figure class="hl-record-source"><SharedImage image="araujo-invocation-crop.png" alt="Located Araújo invocation used throughout the analysis" /></figure>
<p class="hl-emphasis">A correction should lead back to the same passage and the decision it changes.</p>

<!--
11 · record · 90 seconds in the main route.
The record identifier is araujo_catecismo_1686:0004 in the ground-truth JSONL; printed p.1 is scan p.37 in the selected digitization. Source regions, transcriptions, analysis drafts, and review have related but distinct records in the authoring workflow. This diagram describes the linked scholarly record, not a screenshot of a single database row.
A public corpus entry can display generated text without being a diplomatic transcription. The explorer uses a different expression-index identifier and does not expose every source-locator field. Do not promise a direct scan link from its attestation if it is absent. Sources: inspected ground-truth entry and corpus code; qualification Sources and Studio chapters.
-->

---

# An auto-gloss

<p class="hl-definition">An executable analysis that generates the form it describes, together with grammatical annotations.</p>
<div class="hl-flow"><span>Lexical choices<br>and relations</span><b>→</b><span>Grammatical<br>realization</span><b>→</b><span>Written form<br>and annotations</span></div>
<p v-click="1">I supply the analysis. Running it makes its consequences available for comparison.</p>

<!--
12 · definition · 75 seconds in the main route.
Define the term once in ordinary language. The analysis retains lexical choices, operations, and relations. Realization calculates a form in context, then an orthographic renderer writes it. “Auto” does not mean that an algorithm discovers or validates the interpretation for me.
Pydicate is the framework; the Old Tupi implementation supplies language-specific lexical and grammatical behavior. Python is a convenient notation for constructing the objects. Operators are not automatically claims that a particular formal syntactic theory is correct. Sources: qualification abstract, framework chapter, and AUTHOR_STYLE.md definition.
-->

---

# The dative across descriptions

<div class="hl-source-pair">
<figure><EnapolImage image="anchietaSupe" alt="Anchieta's description of çupê and pronominal dative forms" /><figcaption>Anchieta · 1595 · <em>çupê</em></figcaption></figure>
<figure><EnapolImage image="gerardiSupe" alt="Ferraz Gerardi's modern description of supe" /><figcaption>Ferraz Gerardi · 2023 · <em>supe</em></figcaption></figure>
</div>
<div v-click="1" class="hl-dative"><p class="hl-form">supé</p><p>A reusable dative postposition in the executable analysis.</p></div>

<!--
13 · supe · 90 seconds in the main route.
Reuse the strong ENAPOL comparison, translating the explanation for linguists. Anchieta describes the dative and explicitly lists special forms with personal pronouns; the visible crop includes orébe. Gerardi supplies a modern descriptive analysis. I draw on this scholarship to make a reusable object whose behavior can be checked.
The three notations do not erase the differences between the descriptions. In particular, choosing a written variant is not discovery of that variant. Sources: unchanged ENAPOL anchietaSupe.png and gerardiSupe.png; ENAPOL notes, slide 4; qualification framework and development chapters. The exact folio/page of these existing crops has not been independently recovered in this revision, so none is invented on the slide.
-->

---

# The daily-food request

<figure class="hl-strip hl-bread"><EnapolImage image="araujoPaiNosso" alt="Araújo 1686 printed page 2, daily-food request" /><figcaption>Araújo · 1686 · p. 2</figcaption></figure>
<p class="hl-sentence">oré rembi’u ’ara îabi’õndûara<br>eîme’eng kori <strong>orébe</strong></p>
<p class="hl-translation">“Give us today our food for each day.”</p>
<div v-click="1" class="hl-inline-analysis"><strong>oré</strong><span>we, exclusive</span><b>+</b><strong>supé</strong><span>to / for</span><b>→</b><strong>orébe</strong></div>

<!--
14 · bread · 120 seconds in the main route.
Read the whole normalized request and its translation before focusing on the dative. The longer phrase supplies the thing given, the imperative identifies the action and addressee, kori supplies “today,” and orébe supplies the recipients. The source's spacing and line break do not expose this structure for us.
The normalized string is freshly reproduced from the actual Araújo expression at list index 6. Typographic apostrophes on the slide correspond to the straight apostrophes in the execution transcript; they are not a diplomatic transcription. The source crop is printed page 2. Source: current corpus expression; ENAPOL slide 6; qualification development chapter. Return to this sentence if an audience member asks what the code is supposed to explain.
-->

---

# Making the dative analysis executable

<div class="hl-two">
<div>
<div class="hl-code hl-code-panel"><code>recipient = (oré * supé).var(1)<br>recipient.eval()<br><br>→ orébe</code></div>
</div>
<div><p><code>oré</code> supplies the pronoun.</p><p><code>supé</code> supplies the dative relation.</p><p><code>.var(1)</code> selects the required surface variant.</p></div>
</div>
<p v-click="1" class="hl-emphasis">The representation retains the relation even when the written form is a single word.</p>

<!--
15 · execute · 100 seconds in the main route.
The object is built from a pronoun and a postposition. The multiplication symbol is the implementation's composition notation; explain it in words. Variant 1 is an explicit choice, not a learned decision or evidence that all dative variants are interchangeable in every setting.
The current realizer looks up pronominal dative forms, while other nominal combinations receive supé. The familiar surface can therefore be searched together with the underlying lexical/grammatical information. Optional execution is a substitution for explaining this saved output, not another segment: python3 scripts/historical-demo.py. Seven controlled outputs and an orthographic mapping were rerun on 7 December; this is a bounded demonstration, not a performance score.
-->

---

# The rest of the clause stays available

<p class="hl-sentence hl-centered">oré rembi’u ’ara îabi’õndûara eîme’eng kori orébe</p>
<div class="hl-clause">
<div class="hl-clause-main"><b>Giving · imperative</b><p><em>eîme’eng</em></p><span>giver: you<br>thing given: our food for each day</span></div>
<div v-click="1"><b>Time</b><p><em>kori</em></p><span>today</span></div>
<div v-click="2"><b>Recipient</b><p><em>orébe</em></p><span>oré + supé</span></div>
</div>
<p class="hl-caption">Simplified composition of the encoded request</p>
<p v-click="3">We can inspect a part, its contribution to the clause, and the relations used to compute it.</p>

<!--
16 · composition · 120 seconds in the main route.
Keep the linguistic relations readable; do not ask the audience to parse the entire Python expression. This is a simplified explanatory diagram of the encoded request, not a claim that the runtime is only a phrase-structure tree. The fuller composition is available in the backup. In this implementation the dative is attached through the expression's composition/adjunct mechanism; “recipient” here names its interpreted role, not a claim about the implementation's argument-number slot.
The food phrase itself is composed and nominalized. Shared lexical objects can participate in other passages, which is why revising one rule can have consequences beyond this sentence. Source: actual Araújo expression at index 6; qualification framework/development chapters; ENAPOL generated tree.
-->

---

# Possession and vocative use

<div class="hl-two hl-contrast">
<div><p class="hl-form">oré ruba</p><p>“our father”</p><p class="hl-gloss">oré = r-ub-a<br>1PL.EXCL = R-father-REF</p></div>
<div v-click="1"><p class="hl-form">oré rub</p><p>“our Father!”</p><p class="hl-gloss">oré = r-ub<br>1PL.EXCL = R-father · VOC</p></div>
</div>
<p class="hl-emphasis">The possessor relation is retained; vocative use changes the realization.</p>
<p class="hl-caption">R = relational form · REF = referential ending · VOC = vocative</p>

<!--
17 · vocative · 60 seconds in the main route.
Both normalized outputs were freshly reproduced with the same father entry. The prayer supplies the vocative; Anchieta supports the nominal/vocative contrast. A conventional translation alone does not choose the structure. Explain the relational boundary as the implementation's declared analysis, with alternatives in the linguistic literature.
Sources: Araújo 1686 p.1; Anchieta 1595, chapter IV, ff.8r–8v (recto misnumbered 9); qualification framework and historical-background chapters. The analysis uses the non-active pronominal series; the abbreviated gloss here keeps only the labels needed for this contrast.
-->

---

# A rule needs a domain

<table class="hl-rule"><thead><tr><th>Anchieta’s spelling</th><th>Vocative</th></tr></thead><tbody>
<tr><td><em>xérúba</em></td><td><em>xérúb / xérúp</em></td></tr>
<tr v-click="1"><td><em>abá</em></td><td><em>abá</em></td></tr>
</tbody></table>
<p v-click="2" class="hl-emphasis">“Delete final <em>a</em>” is too broad.</p>
<p v-click="2">Lexical class, stress, and the reported consonant alternatives belong in the comparison.</p>

<!--
18 · domain · 90 seconds in the main route.
The second row challenges an overgeneralization immediately. Abá retains its stressed final vowel. The current implementation reproduces the illustrated father and abá contrasts; that does not amount to a complete stress-sensitive account of every lexical class. Anchieta also reports a b/p alternative that needs to remain visible rather than being erased by one selected output.
A useful criticism names a domain and an attested counterexample that would require us to revise it. I would welcome that kind of feedback at the end. Source: Anchieta 1595, chapter IV, ff.8r–8v; qualification worked descriptive specification. The rule-domain issue is linguistic, not merely a software error.
-->

---

# The same output can preserve different analyses

<p class="hl-context"><em>imoetepyramo nde rera toîkó</em><br>“May your name be honored.” · Araújo 1686, p. 1</p>
<div class="hl-two hl-alternatives">
<div><code>pyra * (mo * eté)</code><p class="hl-form">imoetepyra</p><p>Retains a causative component<br><em>mo-</em> + <em>eté</em></p></div>
<div v-click="1"><code>pyra * moeté</code><p class="hl-form">imoetepyra</p><p>Uses <em>moeté</em>, “honor,”<br>as an atomic lexical entry</p></div>
</div>
<p v-click="2" class="hl-emphasis">Productivity, lexical meaning, and distribution must decide what the matching letters cannot.</p>

<!--
19 · alternatives · 90 seconds in the main route.
Read the contextual clause first, then explain that the contrasted expressions produce the patient nominalization before the translative construction in the clause. The fresh replay gives equal surfaces and different annotations. A lexicalized meaning need not exclude internal structure, but a matching substring alone does not prove that structure either.
Do not claim that this slide establishes the historical derivation of “honor.” The initial i also has unresolved analyses. The point is to retain a meaningful alternative and identify the evidence that could discriminate between accounts. Sources: qualification prayer, framework, and cases chapters; current replay. More detailed nominalization is available through the full invocation backup.
-->

---

# Revising an analysis

<div class="hl-loop"><div><b>1</b><p>Read a passage</p></div><div><b>2</b><p>Propose an analysis</p></div><div><b>3</b><p>Generate and compare</p></div><div><b>4</b><p>Revise a reading, entry, rule, or structure</p></div><div><b>5</b><p>Rerun earlier passages</p></div></div>
<p v-click="1" class="hl-emphasis">Each accepted comparison becomes a regression test.</p>
<p v-click="2">A new rule should explain its new case and make its effects on earlier cases visible.</p>

<!--
20 · regression · 90 seconds in the main route.
This is the methodological center of the ENAPOL talk, now with time to explain the scholarly decisions. The reference is the stored comparison target, not an infallible truth. A failure can come from transcription, normalization, lexical classification, composition, or a shared realization rule. A good correction records which decision changed and why.
“Regression test” means repeating an earlier comparison after a change. It does not replace grammatical argument. The next Studio example is useful precisely because a matching target once concealed a discrepancy with the printed source. Sources: ENAPOL cumulative-revision slide; qualification Studio, development, and evaluation chapters.
-->

---

# Studio brings the evidence together

<div class="hl-studio-layout">
<figure><SharedImage image="studio-source.png" alt="Studio source view for the prohibition eporapiti umẽ, Araújo 1686 page 5" /><figcaption>Studio · Araújo 1686, p. 5 · qualification-report capture</figcaption></figure>
<div><p><strong>Locate</strong> the source page and passage.</p><p v-click="1"><strong>Inspect</strong> the reading and generated result.</p><p v-click="2"><strong>Revise</strong> the proposed analysis.</p><p class="hl-context"><em>eporapiti umẽ</em><br>“Do not kill (people).”</p></div>
</div>

<!--
21 · studio-source · 90 seconds in the main route.
Introduce this as another passage, not the next screen in the daily-food request. It is Araújo unit 0067, printed p.5, scan p.41. The main purpose is to show that source work, grammatical analysis, and comparison happen together. The capture in the submitted report comes from an archived native interface; the current implementation is a collaborative browser application. Do not describe this image as a newly captured browser screen.
The current README and contributor guide establish the browser workflow: attach a source, mark a region, enter a diplomatic reading, construct or edit the analysis, evaluate, save, and review. Browser-session access was unavailable in this revision; no authenticated authoring or publication was performed. The still works without network access. Source: qualification Studio chapter and studio-source.png.
-->

---

# Following the structure of a passage

<div class="hl-studio-panels">
<figure><SharedImage image="historical/studio-tree-left.png" alt="Studio tree detail showing negation and imperative" /><figcaption>Negation and imperative</figcaption></figure>
<figure><SharedImage image="historical/studio-tree-right.png" alt="Studio tree detail showing arguments and lexical references" /><figcaption>Arguments and lexical references</figcaption></figure>
</div>
<p class="hl-emphasis">Inspect the selected operation, the part it applies to, and the result in context.</p>
<p><a href="https://studio.academiatupi.com" target="_blank">Open Studio</a> · <a href="https://studio.academiatupi.com/help" target="_blank">Contributor guide</a></p>

<!--
22 · studio-tree · 90 seconds in the main route.
These are adjacent details of the same revised prohibition tree, with some branches collapsed. Resultado means result; argumento verbal means verbal argument. The display is a view of the encoded composition. Some relations to containing expressions are additional contextual links, so it should not be treated as an exhaustive unlabeled syntactic tree.
If already signed in, substitute a short read-only browser demonstration here: open the prepared passage, show source/region, expand one branch, and show its result. Do not edit a research record or improvise a login during the talk. Return to these captures within 20 seconds if access fails. The public help page returned HTTP 200 on 7 December; authenticated authoring was not reverified. Source: qualification Studio chapter and archived captures; current Studio README and contributor guide.
-->

---

# A matching reference can still need correction

<div class="hl-split">
<div class="hl-correction"><p>Earlier output and reference</p><p class="hl-form">epor<strong>o</strong>apiti umẽ</p><p>Reading checked against the source</p><p class="hl-form">eporapiti umẽ</p><p>“Do not kill (people).”</p></div>
<figure><SharedImage image="historical/studio-review.png" alt="Studio review preview showing the corrected eporapiti umẽ reference" /><figcaption>Review preview · save the analysis and accept a reference deliberately</figcaption></figure>
</div>

<!--
23 · review · 60 seconds in the main route.
The earlier generated output and its stored reference shared an extra vowel. Their agreement could not reveal the reading problem. Returning to the printed prohibition motivated the explicit por- selection and a corrected reference. This is a concrete reason to keep comparison and editorial judgment distinct.
The screenshot is the report's revised review state, not a reconstruction of the earlier erroneous state. I have labeled that earlier form separately from the actual UI. Ground truth in the interface means an accepted comparison reference. Source: qualification Studio and cases chapters. Avoid claiming that the UI grants historical correctness or that a new change was saved during this preparation.
-->

---

# One analysis, several writing conventions

<div class="hl-spellings">
<div><span>Working spelling</span><p>îagûara</p><small>Navarro-based</small></div>
<div v-click="1"><span>Potĩguara mapping</span><p>iaguara</p><small>Used in the lesson materials</small></div>
<div v-click="2"><span>Olivença mapping</span><p>îawara</p><small>Used in the lesson materials</small></div>
</div>
<p v-click="3" class="hl-emphasis">A new rendering convention can be added without replacing the historical transcription or the grammatical relations.</p>
<p class="hl-caption">These mappings remain open to correction by the people whose usage they represent.</p>

<!--
24 · orthography · 90 seconds in the main route.
The three forms were freshly computed with the existing mapper. The lesson context uses this lexical item for “dog”; lexical senses still require context. These are mappings used in my materials, not a claim that every member of a community writes uniformly or that one mapping is the correct standard for everyone.
A renderer handles declared spelling correspondences. It cannot decide a disputed source reading, infer a different lexical choice, or automatically represent every possible orthography. Adding a convention requires explicit rules and checking with its intended users. The aim is to retain a shared analysis while supporting different written outputs. Sources: qualification historical-background/framework chapters and first-lesson materials; tupi.map_orthography; fresh historical-demo.py output.
-->

---

# Regenerating a reading edition

<div class="hl-split">
<figure><EnapolImage image="araujoPaiNosso" alt="Historical daily-food request retained as the source image" /><figcaption>The historical page remains available</figcaption></figure>
<div class="hl-reading-edition"><span>Proposed edition view · Araújo 1686, p. 2</span><p class="hl-form">oré rembi’u ’ara îabi’õndûara eîme’eng kori orébe</p><p>Give us today our food for each day.</p><p class="hl-edition-note">Reading · analysis · chosen spelling · revision</p></div>
</div>
<p v-click="1" class="hl-emphasis">A recorded revision can update the edited text, glosses, and index together.</p>

<!--
25 · edition-output · 60 seconds in the main route.
This is a proposed reading-edition layout using the actual generated clause, not an existing product screenshot. It makes the requested revision-based edition concrete. A photographic facsimile preserves the document's appearance; a regenerated reading edition presents a selected transcription/analysis and orthography, linked to that document. The two should be available side by side rather than replacing one another.
The implementation already produces forms and annotations from the same analysis. A complete revision-aware publication pipeline, apparatus, and automatic book-wide edition are further work. Preserve source order, locators, revision identity, and alternative readings when building it. Source: current example output; qualification framework, workflow, and proposed uses; author's request in this revision.
-->

---

# Training data tied to source passages

<table class="hl-training"><thead><tr><th>Retained material</th><th>Dataset it can support</th></tr></thead><tbody>
<tr><td>Page region + checked transcription</td><td>OCR and historical text recognition</td></tr>
<tr v-click="1"><td>Passage + auto-gloss + annotations</td><td>Morphological and grammatical analysis</td></tr>
<tr v-click="2"><td>Controlled changes to a structure</td><td>Labeled synthetic examples</td></tr>
</tbody></table>
<p v-click="3" class="hl-emphasis">Keep related prayers, editions, and generated variants together when designing evaluation splits.</p>
<p class="hl-caption">Proposed datasets and experiments; constructed examples retain their generating analyses.</p>

<!--
26 · training · 90 seconds in the main route.
The value is that an example can retain what it was generated from, which reading it follows, and whether it is attested or constructed. Page-region/transcription pairs could support OCR. Auto-glosses can supply structured supervision. Controlled substitutions can produce synthetic data, but they inherit the assumptions and errors of the grammar.
These are planned datasets and evaluations, not reported trained-model gains. A repeated prayer in another edition and generated variants should not quietly cross a training/test boundary as if they were independent evidence. Preserve unresolved analyses and do not turn every alternative into a negative label. Sources: qualification Sources, evaluation, and programme chapters; current Studio evidence-region workflow.
-->

---

# Materials that retain different choices

<table class="hl-lessons"><thead><tr><th>Navarro-based</th><th>Potĩguara</th><th>Tupinambá de Olivença</th></tr></thead><tbody>
<tr><td>Îandéapysyk<br>akaîu ri</td><td>Iandéapysyk<br>akaiu ri</td><td>Îandéapysyk<br>akaîu ri</td></tr>
<tr class="hl-translation-row"><td colspan="3">“You and I like cashew.”</td></tr>
<tr v-click="1"><td>Oréapysyk<br>îagûara ri</td><td>Oréapysyk<br>iaguara ri</td><td>Oréapysyk<br>îawara ri</td></tr>
<tr v-click="1" class="hl-translation-row"><td colspan="3">“He and I like dogs.”</td></tr>
</tbody></table>
<p v-click="2">The same grammatical contrast can be taught in different writing conventions.</p>
<p class="hl-caption">Examples from my first-lesson materials · inclusive and exclusive “we”</p>

<!--
27 · teaching · 90 seconds in the main route.
These are existing lesson examples reproduced in the submitted report, not newly invented sentences. The first includes the addressee; the second excludes the addressee. They show a concrete use of generation while preserving the lesson's chosen conventions. The archived strings are retained exactly apart from line wrapping.
Spelling is only part of adaptation. The same lesson separately selects Aûîebeté, Aikuguab, and Kwekatu as expressions of thanks; those are lexical choices, not transliterations. Teachers and other participants decide what is suitable for their uses. The author has used lessons and received informal feedback; no measured learning effect follows from this example. Source: qualification programme chapter; assets/author-followup-20261114/teaching-examples.tex and its owners tupi_lessons/all/gostar.tex and basicas.tex.
-->

---

# The working baseline and the next phase

<table><thead><tr><th>Submitted report · 14 November 2026</th><th>Encoded records</th></tr></thead><tbody>
<tr><td>Araújo · 1686</td><td>119</td></tr>
<tr><td>Bettendorff</td><td>40</td></tr>
<tr><td>Araújo · 1618</td><td>1</td></tr>
</tbody></table>
<p><strong>160 expression/reference pairs.</strong> These are encoding units, not a percentage of the complete texts.</p>
<p v-click="1" class="hl-emphasis">Next: complete the paired Araújo inventories, transcriptions, alignments, and analyses.</p>

<!--
28 · baseline · 80 seconds in the main route.
This is the submitted report's baseline, not a live counter. Araújo's 119 records extend into printed page8; the body contains many further genres and constructions. An inventory of textual units, rather than a page count, is needed for a completion denominator. Independent adjudication is a separate status, not something inferred from the record total.
Much of the initial work developed the representation and tools. The next phase is primarily transcription, analysis, comparison, and revision, with software changes where new cases require them. Completion of both Araújo editions is the doctoral commitment; the whole known archive is the longer program. Source: qualification Sources/evaluation/programme chapters. No throughput estimate is inferred from the first eight printed pages.
-->

---

# What the evaluation needs to establish

<div class="hl-evaluation">
<div><b>Computation</b><p>Reproduce forms and annotations.<br>Locate the effects of a revision.</p></div>
<div v-click="1"><b>Linguistic analysis</b><p>Compare readings, distributions,<br>and competing explanations.</p></div>
<div v-click="2"><b>Use</b><p>Observe source lookup, correction,<br>teaching, and other intended tasks.</p></div>
</div>
<p v-click="3" class="hl-emphasis">Agreement with a stored string answers only part of the research question.</p>

<!--
29 · evaluation · 80 seconds in the main route.
Explain what would count as progress in each column. The fresh controlled examples demonstrate specified computational behavior. A linguistic evaluation needs evidence and independently reasoned alternatives, including cases outside those used to develop a rule. Usability and learning require observing intended users and tasks.
This separation makes the claims more useful, rather than turning every result into a disclaimer. A failure should stay available as a source-linked research problem. Bowern's work on historical databases offers useful comparisons concerning source representation and coding decisions; do not imply endorsement or that it supplied an evaluation of this project. Sources: qualification evaluation chapter; Bowern 2015 and 2016, previously consulted sections.
-->

---

# Questions for the next stage

<div class="hl-questions">
<p>Which constructions would put this representation under the most pressure?</p>
<p>How should related editions and translations be sampled for evaluation?</p>
<p>Which comparative questions would make the paired Araújo corpus most useful?</p>
</div>
<p class="hl-caption">My qualification is on 16 December. I would value your criticism of the analysis and the research design.</p>

<!--
30 · discussion · 45 seconds in the main route.
Close the 45-minute talk here and leave the discussion open. The central proposal is a corpus whose grammatical analyses can be inspected, executed, and revised while the historical sources remain available. Ask for specific counterexamples, comparison designs, and research questions. Do not assign an audience exercise or imply that participation is approval.
The author confirmed the qualification date in the current request. Keep a record after the talk of an objection, its source or example, and the decision it challenges. We can incorporate actual feedback into the qualification presentation later; do not invent future responses.
-->

---

# Resources

<div class="hl-resource-list">
<p><strong>Corpus explorer</strong><br><a href="https://kiansheik.io/oldtupicorpus/">kiansheik.io/oldtupicorpus</a></p>
<p><strong>Nhe’enga dictionary and tools</strong><br><a href="https://kiansheik.io/nhe-enga/">kiansheik.io/nhe-enga</a></p>
<p><strong>Studio and contributor guide</strong><br><a href="https://studio.academiatupi.com/help">studio.academiatupi.com/help</a></p>
<p><strong>Code and research in progress</strong><br><a href="https://github.com/kiansheik">github.com/kiansheik</a></p>
</div>
<p class="hl-caption">Kian Arad Sheik · University of São Paulo</p>

<!--
31 · resources · 0 seconds in the main route.
Reference screen during questions, not additional lecture time. Navarro authored the dictionary's lexical scholarship; I developed the interface and grammatical tools, with other contributors credited in the repositories. Studio contributors use invited accounts. The public help page can be opened without asking audience members to log in.
The public corpus consists of generated representations from authored analyses, not a complete diplomatic transcription. The corpus was reachable by HTTP in preparation; no whole-site functional acceptance is claimed. The Portuguese workshop is complete and unchanged by this revision.
-->

---

<p class="kicker">Discussion reference</p>

# Source inventory at a glance

<table class="hl-compact"><thead><tr><th>Material</th><th>Authors / dates</th><th>Comparative use</th></tr></thead><tbody>
<tr><td>Early accounts</td><td>Staden; Thevet · 1557/58<br>Gândavo · 1576; Léry · 1578</td><td>Lexicon, reported speech, and encounter settings</td></tr>
<tr><td>Description and ethnography</td><td>Soares · 1587; Cardim · late 1500s<br>d’Abbeville · 1614; d’Évreux · 1615</td><td>Geographic and documentary comparison</td></tr>
<tr><td>Grammars and vocabulary</td><td>Anchieta · 1595; Figueira · early 1600s<br>VLB manuscript tradition</td><td>Rules, paradigms, meanings, and examples</td></tr>
<tr><td>Extended religious texts</td><td>Anchieta; Araújo · 1618/1686<br>Bettendorff · 1687; reprint 1800</td><td>Construction and discourse in translated genres</td></tr>
<tr><td>Other situated texts</td><td>Chorus · 1619<br>Potĩguara letters · 1645</td><td>Performance and political correspondence</td></tr>
</tbody></table>

<!--
32 · backup-inventory · 0 seconds in the main route.
Use to answer a source-scope question, not to extend the core lecture. This is a selected inventory adapted from the author's UnB cards and submitted report, not a claim that all surviving Old Tupi documents are digitized or encoded. Work dates, composition periods, first editions, and later copies must not be conflated. The edition-specific references and unresolved crop locators are recorded in the source audit.
-->

---

<p class="kicker">Discussion reference</p>

# The ten books of Araújo 1686

<table class="hl-book-table"><thead><tr><th>Book</th><th>Printed sequence</th><th>Contents</th></tr></thead><tbody>
<tr><td>I</td><td>1–12</td><td>Prayers and doctrinal summary</td></tr>
<tr><td>II</td><td>13–39</td><td>Cross, invocations, and prayers in dialogue</td></tr>
<tr><td>III–IV</td><td>40–69; 70–93</td><td>Creed; Passion history in dialogue</td></tr>
<tr><td>V–VI</td><td>94–142; 143–168</td><td>Commandments and calendar; sacramental doctrine</td></tr>
<tr><td>VII</td><td>169–217</td><td>Baptismal ritual and instructions</td></tr>
<tr><td>VIII</td><td>218–274</td><td>Confession; kinship catalog at 267–274</td></tr>
<tr><td>IX–X</td><td>275–345; 346–371</td><td>Marriage, final rites, burial; blessings and reconciliation</td></tr>
</tbody></table>

<!--
33 · backup-books · 0 seconds in the main route.
The table condenses the report's ten-book inventory without dropping a book. Physical pages of the selected scan run37–407 for the numbered body. Printed sequence142 is misprinted342. BookVIII's heading occurs at218 although the contents list219. These particulars explain why stable locators and a textual census matter.
The contents includes Portuguese instructions and other-language material, not371 pages of uniformly comparable Tupi sentences. The paired doctoral corpus includes all Tupi material, while other-language framing is inventoried for context. Source: qualification Sources chapter, book-inventory table.
-->

---

<p class="kicker">Discussion reference</p>

# The complete invocation

<EvidenceExample example="invocation" lang="en" />

<!--
34 · backup-invocation · 0 seconds in the main route.
Read the complete passage before returning to a constituent. These are normalized forms, orientation glosses, and the conventional prayer translation. The code preserves the printed nde rera toîkó order. More detailed morphological analysis belongs to the submitted prayer chapter. Do not treat the conventional English wording as a morpheme-by-morpheme translation. Source: Araújo1686 p.1; qualification prayer chapter; shared canonical example.
-->

---

<p class="kicker">Discussion reference</p>

# A dependent form needs context

<p class="hl-sentence">Santa Maria Tupã sy etupãmongetá oré iangaîpaba’e resé<br>ko’yr irã oré îekyî oré rúme béno</p>
<p>“Holy Mary, mother of God, pray for us sinners now and also in the future, when we are dying.”</p>
<p class="hl-emphasis">A relation to the containing predication can affect the realization of a dependent expression.</p>
<p>Identical pronoun forms do not, by themselves, establish identical discourse participants.</p>

<!--
35 · backup-context · 0 seconds in the main route.
This is the normalized Ave Maria request used in the report; repeat it before discussing the temporal construction. Anchieta distinguishes dependent forms by whether the acting participant is the same or different. The present model's lexical/value comparisons are not a general solution to discourse reference. Two tokens of “he” can denote the same person or different people.
The current Studio has explicit antecedent/reference link features according to its checked-in implementation and documentation; this is distinct from claiming that all historical participant links have been independently adjudicated. Source: qualification framework and prayer chapters; Anchieta1595 chapterIX f.29v; Studio current-state and coreference documentation.
-->

---

<p class="kicker">Discussion reference</p>

# The encoded daily-food request

<HistoricalSourcePage image="historical/bread-tree.svg" alt="Full composition diagram generated for the ENAPOL daily-food request" caption="ENAPOL composition diagram · Araújo 1686, p. 2" />

<!--
36 · backup-tree · 0 seconds in the main route.
Full existing ENAPOL diagram, copied unchanged. Use enlargement to inspect a branch. The simplified diagram in the main talk was an explanatory projection, not a replacement for the recorded expression. The complete current sentence was freshly reproduced, while this diagram retains its original generation provenance. Source: scripts/generate-pydicate-tree-svg.py and the ENAPOL asset README.
-->

---

<p class="kicker">Discussion reference</p>

# Framework and language implementation

<div class="hl-two"><div><h2>Pydicate</h2><p>Units, composition, settings,<br>context links, and evaluation.</p></div><div><h2>Old Tupi implementation</h2><p>Lexicon, morphology, allomorphy,<br>ordering, and written realization.</p></div></div>
<p class="hl-emphasis">Another language would test which representational choices travel beyond the current implementation.</p>
<p>Comparison with Grammatical Framework and finite-state morphology should use shared tasks and explicit analyses.</p>

<!--
37 · backup-architecture · 0 seconds in the main route.
The report discusses GF's abstract/concrete separation and finite-state morphological descriptions. No claim that Python is inherently more expressive or that this project replaces those traditions follows from the choice of implementation. A fair comparison would specify a common construction, representational requirements, input, and output. A second-language implementation is a proposed portability test, not a completed result or a new compulsory thesis commitment. Sources: qualification related-work/framework chapters; Ranta2004; Beesley and Karttunen2003.
-->

---

<p class="kicker">References</p>

# Selected historical and descriptive sources

<div class="hl-bibliography">
<p>Anchieta, José de. 1595. <em>Arte de grammatica da lingoa mais usada na costa do Brasil.</em> Coimbra. <a href="https://digital.bbm.usp.br/handle/bbm/4674">BBM</a></p>
<p>Araújo, António de. 1618. <em>Catecismo na lingoa brasilica.</em> Lisbon. <a href="https://purl.pt/22940">BNP</a></p>
<p>Araújo, António de. 1686. <em>Catecismo brasilico da doutrina Christãa.</em> Second impression, amended by Bertholameu de Leam. Lisbon. <a href="https://purl.pt/14250">BNP</a></p>
<p>Bettendorff, João Felipe. 1800. <em>Compendio da Doutrina Christãa na lingua portugueza, e brasilica.</em> Lisbon. Posthumous reprint. <a href="https://digital.bbm.usp.br/handle/bbm/4892">BBM</a></p>
<p>Navarro, Eduardo de Almeida. 2013. <em>Dicionário de tupi antigo.</em> São Paulo, Global.</p>
<p>Ferraz Gerardi, Fabrício. 2023. <em>A Role and Reference Grammar Description of Tupinambá.</em></p>
</div>

<!--
38 · backup-primary-refs · 0 seconds in the main route.
Selected references for the worked examples; the source audit and submitted report preserve the wider bibliography. The displayed Figueira comparison in the earlier inventory refers to the tradition, not a new quotation whose edition has been established here. Retain specific imprints for actual source comparisons.
-->

---

<p class="kicker">References</p>

# Research and methodological references

<div class="hl-bibliography">
<p>Sheik, Kian Arad. 2026. <em>Auto-gloss: Executable Linguistic Representations. A Research Framework and an Old Tupi Implementation.</em> Doctoral qualification report, USP, 14 November.</p>
<p>Bowern, Claire. 2015. Data “big” and “small”. <em>Linguistics Vanguard</em> 1(1), 295–303. <a href="https://doi.org/10.1515/lingvan-2014-1009">DOI</a></p>
<p>Bowern, Claire. 2016. Chirila. <em>Language Documentation & Conservation</em> 10, 1–44. <a href="https://scholarspace.manoa.hawaii.edu/bitstream/handle/10125/24685/bowern.pdf">Full text</a></p>
<p>Ranta, Aarne. 2004. Grammatical Framework. <em>Journal of Functional Programming</em> 14(2), 145–189.</p>
<p>Beesley, Kenneth R., and Lauri Karttunen. 2003. <em>Finite State Morphology.</em> CSLI.</p>
</div>

<!--
39 · backup-research-refs · 0 seconds in the main route.
The Bowern publications were consulted during the prior preparation, at the sections recorded in the historical presenter guide. Their inclusion is a methodological comparison, not a claim of historical influence or endorsement. Full source history, crop provenance, execution receipts, and outstanding questions are in the accompanying notes. These references add no lecture time.
-->
