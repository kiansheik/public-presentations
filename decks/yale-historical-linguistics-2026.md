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
<p class="hl-byline">Kian Arad Sheik<br>PhD candidate in Linguistics · University of São Paulo<br>Advisor · Dr. Thomas Daniel Finbow</p>
</div>
<figure><SharedImage image="facsimile-1686-title.png" alt="Title page of Araújo's catechism, second impression, 1686" /><figcaption>Araújo · <em>Catecismo brasilico</em> · 1686</figcaption></figure>
</div>

<!--
01 · title · 30 seconds in the main route.
Thank Claire and the department. I study Old Tupi through its surviving historical documents. I am building a corpus and an executable grammatical description together, so that a passage remains connected to the decisions used to analyze it. The talk begins with the sources, develops a small analysis, and ends with the authoring environment and uses of the resulting corpus.
The title is the one sent to Claire on 3 December. Confirmed visit: Tuesday 8 December, 9:30 a.m., 37 Hillhouse G-08; about 45 minutes, followed by discussion. Source: author-supplied correspondence; submitted qualification report, 14 November 2026. Auto-gloss is defined on slide 12.
-->

---

# The doctoral project

<p class="hl-definition">A grammar of Old Tupi grounded in its historical texts and descriptions.</p>
<ul class="hl-project-bullets">
<li>Build a corpus that keeps each reading and analysis connected to its source.</li>
<li v-click="1">Express grammatical proposals as operations that generate forms and annotations.</li>
<li v-click="2">Use new passages to test those proposals and revise the grammar.</li>
</ul>
<p class="hl-caption">Doctoral research at USP · historical linguistics, philology, and computational modeling</p>

<!--
02 · project · 45 seconds in the main route.
Give the audience the research question and its scale before introducing an isolated Tupi word. I am developing an Old Tupi grammar from surviving texts and descriptions, building the corpus and the executable description together. I will first locate the language and archive, then work through a grammatical analysis, and finally show how Studio brings that work together and what it lets us reuse.
Sources: submitted qualification abstract, sources, framework, and programme chapters. The detailed orébe example now occurs only after its historical and grammatical context.
-->

---

# Old Tupi: history and present-day projects

<div class="hl-geography">
<div><ul class="hl-profile-bullets">
<li><strong>Tupi-Guarani family, Tupian stock.</strong> Closely related varieties recorded along Brazil’s Atlantic coast.</li>
<li><strong>A colonial archive.</strong> Sixteenth- and seventeenth-century missionary descriptions and translated texts, alongside Indigenous correspondence.</li>
<li><strong>Contemporary reclamation.</strong> Potĩguara, Tupinambá de Olivença, and Tupinakyîa (Tupiniquim, Espírito Santo): historical sources in schooling and language work.</li>
</ul><p class="hl-citation">Finbow 2025: 7–16 · Araújo da Silva 2024: 8–10<br>Santos & Porto 2020: 1–4 · Secult-ES 2026</p></div>
<div class="hl-author-map"><HistoricalSourcePage image="portuguese/coastal-distribution-kian.png" alt="Kian Sheik’s map of estimated sixteenth-century coastal distributions" caption="Map by Kian Sheik · approximate sixteenth-century distributions" label="Enlarge map" /></div>
</div>

<!--
03 · language · 90 seconds in the main route.
This is the exact map used in the completed Portuguese presentation: portuguese/coastal-distribution-kian.png, identical to latex/mestrado/rendtrans.png. The previously selected tupi-dist-mapa.jpg was the wrong asset despite its caption. Preserve the full legend and light background. The colored areas are approximate; Tapuia is a historical category, not one linguistic family. Old Tupi is a modern research designation, not necessarily the self-name of every polity shown.
Historical sources are relevant to distinct current community projects. Tupinakyîa involves Tupiniquim school meetings and study groups in Aracruz, Espírito Santo; Secult-ES, 6 May 2026, https://secult.es.gov.br/projeto-valoriza-lingua-originaria-do-povo-tupinikim-em-aracruz. Its app, booklet, and documentary were planned outputs in that account, not verified completed products. Do not present one orthography or educational policy as shared by all communities or claim that these projects endorse my tools. Nheengatu is a living language with its own history, not simply another spelling of Old Tupi.
Sources: Finbow 2025, A Sociophilological Account..., pp.7–9,12–16, https://cadernos.abralin.org/index.php/cadernos/article/view/806; José Romildo Araújo da Silva / Guyraakanga Potiguara 2024, Tupi Potiguara Kuapa, pp.8–10; Santos & Porto 2020, Revitalização e recuperação de línguas originárias: o caso Tupinambá, Olivença (Bahia), pp.1–4, https://www.revistas.uneb.br/index.php/cenaseducacionais/article/view/8485. Map provenance: portuguese-map-20261206.md. This is contextual orientation before the unchanged source inventory.
-->

---

# A grammatical orientation

<ul class="hl-typology-bullets">
<li><strong>Agglutinative morphology.</strong> Prefixes, suffixes, and mono- and disyllabic reduplication express grammatical distinctions.</li>
<li v-click="1"><strong>Active–stative person-marking patterns.</strong> Traditionally described as split-S; the overall alignment analysis is debated.</li>
<li v-click="2"><strong>Clause-sensitive realization.</strong> A preposed adverbial can trigger Indicative II, changing the predicate’s morphology and argument marking.</li>
</ul>
<p v-click="3" class="hl-emphasis">To generate a form, the grammar may need information beyond the word itself.</p>
<p class="hl-citation">Ferraz Gerardi 2023: 24, 128 · Rodrigues & Cabral 2012: 541<br>Vieira 2014: 675–677 · Anchieta 1595, ch. IX, ff. 39v–40r</p>

<!--
04 · typology · 90 seconds in the main route.
Agglutinative is a useful orientation, not a claim that every boundary has one invariant exponent. Rodrigues & Cabral 2012, “Tupían,” p.541, describe monosyllabic and disyllabic reduplication in Tupinambá, with event-multiplicity and frequentative readings; this is not a claim that every described pattern is implemented in my grammar. Gerardi describes Tupinambá as mildly agglutinating (p.24) and reports the traditional active–stative/split-intransitive classifications (p.128), while arguing for a nominative–accusative account. Accordingly, describe the active/stative marking patterns without attributing an unqualified split-S consensus to him.
The preposed-adverbial construction is often called Indicative II or circumstantial. Vieira analyzes its trigger as focused material, distinct from a co-occurring topic; a topicalized constituent can intervene. Anchieta’s description includes a second-person exception. Position alone is therefore not an unrestricted mechanical rule for every adverb, subject, or discourse context. The phrase “clause-sensitive” replaces “unconnected elements”: the expressions are related grammatically even if not adjacent in the string. Later dependent-form examples also require the containing predication and participant relations.
Sources: Fabrício Ferraz Gerardi 2023, A Role and Reference Grammar Description of Tupinambá, pp.24,128, https://doi.org/10.15496/publikation-83610; Marcia Maria Damaso Vieira 2014, A Manifestação de Tópico e Foco em Línguas da Família Tupi-Guarani, DELTA30(spe):659–683, pp.675–677 and n.19, https://doi.org/10.1590/0102-445075991809767769; Anchieta1595 ch.IX ff.39v–40r; qualification 11-prayer.tex, dependent-forms section. This is not a claim that my model implements Vieira’s entire syntactic account.
-->

---

# Early accounts and recorded language

<div class="hl-catalog">
<table><thead><tr><th>Work / text date</th><th>What it contributes</th></tr></thead><tbody>
<tr><td>Staden · 1557<br>Thevet · 1557/58</td><td>Words, names, and accounts of encounters</td></tr>
<tr><td>Gândavo · 1576<br>Léry · 1578</td><td>Colonial description; dialogue, vocabulary, and song</td></tr>
<tr><td>Soares de Sousa · 1587<br>Cardim · late 1500s</td><td>Lexicon, peoples, and reported language distributions</td></tr>
<tr><td>Pero de Castilho · 1613</td><td><em>Nomes das partes do corpo humano</em><br>Anatomical vocabulary and person forms</td></tr>
<tr><td>d’Abbeville · 1614<br>d’Évreux · 1615</td><td>Missionary accounts from Maranhão</td></tr>
</tbody></table>
<figure><DeckImage image="cardimtratados.png" alt="Passage from Fernão Cardim's account of coastal peoples and languages" /><figcaption>Cardim · a colonial account of peoples and languages</figcaption></figure>
</div>

<!--
05 · accounts · 60 seconds in the main route.
This is a map of the archive, not a list to read aloud in full. These works preserve different amounts of language. A name or word embedded in a European account is not equivalent to an extended dialogue. Léry is particularly useful for reported interaction and song; the Maranhão accounts extend the geographic and documentary setting.
Dates here identify works or composition periods, not necessarily the later printed copies consulted. Thevet's 1557/58 publication dating is retained as a range; Soares's 1587 is the text date. Cardim's texts circulated and were published later. Castilho's Nomes das partes do corpo humano, pella lingua do Brasil is a 1613 manuscript, separately edited by Plínio Ayrosa in 1937; it is distinct from the anonymous VLB. Its fuller title specifies first-, second-, and third-person forms. Sources: CEDOCH-USP https://cedoch.fflch.usp.br/ficha004 and edition catalogue https://bibliotecadigital.mj.gov.br/handle/1/7907. Do not imply an anatomical treatise or assign Castilho authorship of the whole VLB. Source inventory adapted from the author's UnB deck, source cards and timeline. These contextual sources are not all encoded in the current working corpus.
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
06 · descriptions · 60 seconds in the main route.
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
07 · genres · 65 seconds in the main route.
The archive is more than descriptions of a language. Extended texts let us investigate constructions in discourse, although genres and translation histories constrain what they show. The letters provide a rare comparison with named Indigenous senders and political purposes. Distinguish sender, dictator, signatory, and scribe wherever the evidence permits.
Briefly connect the visit to Chorus Brasilicus: surviving lyrics supported the Yale/USP collaboration; the historical music did not survive. I contributed linguistic work, not a recovery of the original melody. Keep this to about twenty seconds so the research talk does not become the separate Chorus talk. Sources: qualification Sources chapter; Navarro 2022 on the six letters; inspected Sousa 1619 source; Yale MacMillan article, 26 August 2026.
-->

---

# Testing a proposed historical boundary

<ul class="hl-boundary-bullets">
<li><strong>Navarro (2012: 383)</strong> places Bettendorff’s 1687 catechism in the transition from Old Tupi toward Língua Geral.</li>
<li><strong>Barros (2003: 133)</strong> also identifies prayers and doctrinal lists inherited from Araújo.</li>
</ul>
<div class="hl-boundary-test"><div><b>Earlier texts</b><p>Fix the grammar developed from their analyses.</p></div><div><b>Bettendorff</b><p>Apply it to comparable constructions.</p></div><div><b>Compare</b><p>Count differences and the rule changes they require.</p></div></div>
<p v-click="1" class="hl-emphasis">Do differences cluster by construction and text type, beyond spelling and editorial transmission?</p>
<p class="hl-caption">Bettendorff: first edition 1687 · selected copy: 1800 reprint</p>

<!--
08 · boundaries · 70 seconds in the main route.
Present an empirical research proposal: modern scholarship places Bettendorff near a transition; can an earlier-text grammar help us characterize it? Record the baseline grammar before adapting it to the comparison text. Compare matched constructions, distinguishing inherited prayers from other passages; report located opportunities, differences, and the kinds of revisions they require. A mismatch can be a source-reading, spelling, lexical, structural, or realization problem. Matching letters do not establish historical continuity either.
The aim is to quantify a distribution and test where grammatical changes are needed, rather than infer a sudden breakpoint from a publication date. The 1800 selected reprint is distinct from the 1687 first edition. Multiple earlier/later sources and edition collation are needed before locating the onset of change. This comparison is proposed, not a completed benchmark or a thesis-wide percentage.
Sources: Eduardo de Almeida Navarro 2012, Tradução do “Catálogo de todos os dias de guarda e de jejum”, Língua e Literatura30:381–417, p.383, https://doi.org/10.11606/issn.2594-5963.lilit.2012.97585; Maria Cândida Drumond Mendes Barros 2003, A relação entre manuscritos e impressos em tupi como forma de estudo da política lingüística jesuítica no século XVIII na Amazônia, Revista Letras61:125–152, p.133, https://revistas.ufpr.br/letras/article/download/2884/2366/5820. See historical-feedback-sources-20261207.md. Do not transfer claims about Coimbra manuscript69 to this printed catechism.
-->

---

# The doctoral corpus

<div class="hl-split">
<div><div class="hl-edition"><b>1618</b><p>Araújo’s first edition<br>Independent transcription and inventory</p></div><div class="hl-edition"><b>1686</b><p>Amended second impression<br>The initial working text</p></div><p class="hl-emphasis">Align corresponding passages and preserve the differences.</p></div>
<div><h2>More than opening prayers</h2><p>Ten books, including doctrinal dialogues, ritual instructions, a calendar, and a kinship catalog.</p><p v-click="1">The doctorate commits to the Tupi material in <strong>both editions</strong>.</p><p class="hl-caption">The wider Old Tupi archive is the longer-term program.</p></div>
</div>

<!--
09 · scope · 85 seconds in the main route.
Starting with 1686 was a practical choice because its available scan was easier for me to read. The 1686 notice describes changes to vocabulary, spelling, sentences, and selections of material. These are the editors' stated intentions; collation is needed to establish what actually changed in each passage.
The two editions are related evidence, not independent observations whenever a prayer repeats. The 1618 edition needs its own census and transcription before transferred analyses can be accepted. There are 371 numbered positions in the 1686 body, but pages are not the denominator for linguistic coverage. The full ten-book inventory is in a backup. Source: qualification Sources chapter, tables of locators and book spans; Araújo 1686, Aos Religiosos.
-->

---

# Two documented dative forms

<div class="hl-two hl-variants">
<div><figure class="hl-variant-context"><EnapolImage image="araujoPaiNosso" alt="Araújo’s daily-food request ending in orébe" /><figcaption>Araújo · 1686 · p. 2</figcaption></figure><p class="hl-form">oré-be</p><p class="hl-gloss">1PL.EXCL-DAT · “to/for us”</p></div>
<div><div class="hl-variant-paradigm"><HistoricalSourcePage image="historical/anchieta-1595-f11r.png" alt="Anchieta’s plural pronoun paradigm, listing Orébe and Orébo under the dative" caption="Anchieta · 1595 · f. 11r" label="Read full page" /></div><p class="hl-form">oré-be / oré-bo</p><p class="hl-gloss">1PL.EXCL-DAT · “to/for us”</p></div>
</div>
<p v-click="1" class="hl-emphasis">Both variants are documented. Their distribution across passages is a further question.</p>

<!--
10 · editions · 90 seconds in the main route.
Araújo supplies a contextual orébe occurrence in the giving petition. Anchieta’s original1595 paradigm at f.11r explicitly lists Orébe and Orébo together as dative, with Latin nobis. The analytical hyphens below the images are our segmentation, not source punctuation. Both forms are glossed and translated. The later code example selects the variant in Araújo’s passage. The program’s default order gives neither form historical priority.
The author identifies tocoár as a typo; it has been removed as a linguistic-variation example. Do not replace it with an unsupported Araújo/Bettendorff contrast: the local Bettendorff record :0007 generates orébo, but inspection of the selected1800 printed p.2 shows orébe. This discrepancy is documented for future corpus review; no upstream record was edited. Neither variant’s existence by itself demonstrates late language change.
Sources: Anchieta1595 ch.V f.11r, physical PDF30, BBM original https://digital.bbm.usp.br/handle/bbm/4674; original page render copied unchanged. Araújo1686 p.2 crop from ENAPOL. Navarro2005 p.125 §§175–177 also documents the pair; qualification11-prayer.tex, dative discussion. See historical-feedback-sources-20261207.md.
-->

---

# Transcription, normalization, and analysis

<p class="hl-context">The invocation addresses God as <strong>“our Father!”</strong></p>
<div class="hl-layers hl-layers-compact">
<div><span>Printed reading</span><p>Oré rúb</p><small>Capital and accent retained</small></div>
<div v-click="1"><span>Working spelling</span><p>oré rub</p><small>The same written reading, normalized</small></div>
<div v-click="2"><span>Proposed structure</span><p>oré = r-ub</p><small>1PL.EXCL = R-father · vocative</small></div>
</div>
<p v-click="3" class="hl-emphasis">The first two lines record and respell the text; the third proposes how its parts express “our Father!”</p>

<!--
11 · layers · 90 seconds in the main route.
The diplomatic reading follows the report's collation of Araújo 1686, p.1. The normalized target follows the project's working spelling, largely mediated by Navarro. The third line introduces a grammatical interpretation: possessors and a vocative, with a proposed relational boundary. R means relational form; the equals sign marks the proposed clitic boundary. These are analytical symbols, not punctuation read from the source.
The speaker group excludes the addressee. The nominal/vocative contrast will be introduced with its own examples later. Here the task is simply to distinguish the visible spelling, a normalized representation, and the proposed structure. No knowledge of an absent nominal ending is assumed. Source: qualification Sources chapter, source-pipeline table; prayer and historical-background chapters.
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

# What an executable expression retains

$$
p=\langle\ell,c,A,M^{-},M^{+},F,\pi\rangle
$$

<div class="hl-formal-fields">
<div><p><b>ℓ</b><span><strong>Lexical value</strong><br>The stored lexical base</span></p><p><b>c</b><span><strong>Category</strong><br>The classification used by the analysis</span></p><p><b>A</b><span><strong>Ordered arguments</strong><br>Material in construction-defined positions</span></p></div>
<div><p><b>M⁻, M⁺</b><span><strong>Modifier lists</strong><br>Preceding and following material</span></p><p><b>F</b><span><strong>Settings</strong><br>Constructional and variant choices</span></p><p><b>π</b><span><strong>Principal link</strong><br>The containing expression that supplies context</span></p></div>
</div>

<div class="hl-realization-functions">

$R_L(p,k)$: **surface-form realization** — the resulting written string.

$A_L(p,k)$: **annotated realization** — the string with tags on its realized parts.

</div>

<p class="hl-caption">Realization functions for language L and context k · p is a lexical or composed expression</p>

<!--
13 · formal-model · 90 seconds in the main route.
This is the submitted report’s exact compact notation, introduced only after the ordinary-language definition. Read the tuple as a summary of what an expression retains, not as a seven-item formula the audience must memorize. ℓ is the stored lexical value, not necessarily a morphological root. c is an analytical category. A retains ordered argument positions, interpreted by the construction. M−/M+ are modifier storage lists; their names do not establish linguistic adjuncthood or every final word position. F summarizes constructional settings. π links a dependent to its containing expression, providing the nonlocal context mentioned in the language profile.
The realization functions R_L(p,k) and A_L(p,k) name plain and annotated outputs in language L and context k. The tuple summarizes selected ordinary object fields, not a new storage format or an exhaustive theory of evidence. Source readings, definitions, identifiers, reviews, further composition links, and annotation records remain connected resources. The framework’s “predicate” is broader than a truth-valued predicate: nouns, particles and postpositions also participate.
Source: submitted qualification04-framework.tex, Terms and a minimal formal description, table tuple-map and sections tuple-lexical through tuple-principal; realization comparison at lines190–196. This is the language-general descriptive proposal; the current base implementation still contains Tupi-specific dependencies. No second-language validation is implied.
-->

---

# Reading the operators

<table class="hl-operators"><thead><tr><th>Notation</th><th>What the operation does</th></tr></thead><tbody>
<tr><td><code>x * y</code></td><td>Combines units; their classes determine the grammatical roles.</td></tr>
<tr><td><code>x + y</code></td><td>Attaches modifying material; realization determines its order.</td></tr>
<tr><td><code>-p</code></td><td>Toggles the expression’s negation setting.</td></tr>
<tr><td><code>+p</code> <small>(pronoun)</small></td><td>Suppresses the independent word while retaining person marking.</td></tr>
<tr><td><code>P &lt;&lt; D</code> / <code>D &gt;&gt; P</code></td><td>Links dependent D to principal P, following / preceding it.</td></tr>
<tr><td><code>.voc()</code> / <code>.var(n)</code></td><td>Selects vocative realization / a numbered variant.</td></tr>
<tr><td><code>.eval()</code><br><code>.eval(annotated=True)</code></td><td>Realizes the surface string / the string with annotation tags.</td></tr>
</tbody></table>
<p class="hl-caption">Operators construct the analysis; language-specific rules realize its forms.</p>

<!--
14 · operators · 75 seconds in the main route.
This is a reading key before the first concrete Pydicate expression or tree. For the next worked case emphasize multiplication, variant selection, and evaluation. The other rows orient later diagrams and optional examples; do not teach Python syntax in full. p, x and y stand for expression objects; P and D label principal and dependent. Method names select settings or request output; they are grouped here for practical reading although they are not all Python operators.
The multiplication symbol is composition/argument application, not numerical multiplication. Base behavior appends the second expression to the first expression’s argument list, but noun/postposition/deverbal overrides mean that this is not a universal head-direction or word-order claim. The grammatical class determines the relation. Binary plus and unary plus do different jobs. In the verbal clause diagnostics P<<D attaches following D to P and D>>P attaches preceding D to P; language classes have special cases. Negation toggles a setting; it is not arithmetic subtraction.
Sources: qualification04-framework.tex, argument application, composition and contextual links, and11-prayer.tex dependent-form diagnostics. Read-only runtime inspection: Predicate __mul__, __add__, __neg__, __lshift__, __rshift__, Tupilang Pronoun __pos__, and class overrides. No exponentiation operator is introduced. The table describes implemented notation, not a universal inventory of linguistic operations.
-->

---

# The dative across descriptions

<div class="hl-source-pair">
<figure><EnapolImage image="anchietaSupe" alt="Anchieta's description of çupê and pronominal dative forms" /><figcaption>Anchieta · 1595 · <em>çupê</em></figcaption></figure>
<figure><EnapolImage image="gerardiSupe" alt="Ferraz Gerardi's modern description of supe" /><figcaption>Ferraz Gerardi · 2023 · <em>supe</em></figcaption></figure>
</div>
<div v-click="1" class="hl-dative"><p class="hl-form">supé</p><p><strong>DAT · “to, for”</strong><br>A reusable postposition in the executable analysis.</p></div>

<!--
15 · supe · 75 seconds in the main route.
Reuse the strong ENAPOL comparison, translating the explanation for linguists. Anchieta describes the dative and explicitly lists special forms with personal pronouns; the visible crop includes orébe. Gerardi supplies a modern descriptive analysis. I draw on this scholarship to make a reusable object whose behavior can be checked.
The three notations do not erase the differences between the descriptions. In particular, choosing a written variant is not discovery of that variant. Sources: unchanged ENAPOL anchietaSupe.png and gerardiSupe.png; ENAPOL notes, slide 4; qualification framework and development chapters. The exact folio/page of these existing crops has not been independently recovered in this revision, so none is invented on the slide.
-->

---

# The daily-food request

<div class="hl-glossed-example">
<div><figure class="hl-strip hl-bread"><EnapolImage image="araujoPaiNosso" alt="Araújo 1686 printed page 2, daily-food request" /><figcaption>Araújo · 1686 · p. 2</figcaption></figure><HistoricalBreadGloss /></div>
<HistoricalGlossKey />
</div>

<!--
16 · bread · 120 seconds in the main route.
Read the whole normalized request and its translation before focusing on the dative. The longer phrase supplies the thing given, the imperative identifies the action and addressee, kori supplies “today,” and orébe supplies the recipients. The source's spacing and line break do not expose this structure for us.
The segmented gloss follows qualification10-development.tex, ex:daily-bread, rather than inferred English segmentation. Read the free translation first, then identify the recipient; detailed food nominalization can remain for questions. The normalized string is freshly reproduced from the actual Araújo expression at list index 6. Typographic apostrophes on the slide correspond to the straight apostrophes in the execution transcript; they are not a diplomatic transcription. The source crop is printed page 2. Source: current corpus expression; ENAPOL slide 6; qualification development chapter. Return to this sentence if an audience member asks what the code is supposed to explain.
-->

---

# Making the dative analysis executable

<div class="hl-two hl-execution">
<div><div class="hl-code hl-code-panel"><code>recipient = (oré * supé).var(1)<br>recipient.eval()<br><br>→ orébe</code></div></div>
<div><p><code>oré</code> supplies the pronoun.</p><p><code>supé</code> supplies the dative relation.</p><p><code>.var(1)</code> selects <em>orébe</em>.</p><p class="hl-gloss">oré-be · 1PL.EXCL-DAT · “to/for us”</p></div>
</div>
<div v-click="1" class="hl-annotation"><p><code>recipient.eval(annotated=True)</code></p><div class="hl-annotation-parts"><div><strong>oré</strong><code>[PATIENT_PREFIX:1ppe]</code></div><div><strong>be</strong><code>[POSTPOSITION:DATIVE]</code></div></div><p class="hl-caption">The pronominal-series tag and the dative tag remain attached to their realized parts.</p></div>

<!--
17 · execute · 115 seconds in the main route.
Explain the expression before the code. Multiplication composes the two units; variant1 selects orébe from the documented alternatives. Read the ordinary gloss “to/for us,” then reveal the actual annotated evaluation. This is the literal runtime string oré[PATIENT_PREFIX:1ppe]be[POSTPOSITION:DATIVE], line-broken between its two chunks for display. No tag has been invented or renamed.
PATIENT_PREFIX is the implementation’s name for the pronominal series, not a claim that the recipient has the semantic role patient. In this giving construction its role is recipient. 1ppe labels first-person plural exclusive; DAT marks the relation. The code preserves these annotations even though the written output is one word. Qualification10-development.tex explicitly distinguishes the series label from the semantic role. The current realizer selects stored pronominal forms and uses separate supé with other nominal hosts.
Optional execution substitutes for explaining the saved output: PYTHONDONTWRITEBYTECODE=1 python3 scripts/historical-demo.py. The feedback revision also reproduces both dative variants and the three full-clause spelling mappings. These controlled outputs are not a grammar-accuracy score.
-->

---

# From an analysis to a corpus entry

<div class="hl-report-views">
<div>
<figure><SharedImage image="historical/qualification-daily-food-source.png" alt="Qualification report excerpt: historical source and generated daily-food request" /><figcaption>“Give us today our food of each day.”</figcaption></figure>
<p>One structure supplies text, morpheme annotations, and lexical links.</p>
<p v-click="1">Group realized occurrences under lexical headwords.</p>
<p class="hl-corpus-link"><a href="https://kiansheik.io/oldtupicorpus/?query=uba&amp;metric=headword&amp;sort=best_match&amp;dir=asc" target="_blank" rel="noopener noreferrer">Open corpus explorer ↗</a><br><span>Headword → attested forms → complete passages</span></p>
</div>
<div><HistoricalSourcePage image="historical/qualification-daily-food-features.png" expandedImage="historical/qualification-daily-food-page.png" alt="Qualification report: emitted morphemes and features for the daily-food request" caption="Qualification report · p. 283 · extracts from the same entry" label="Open complete report page" /></div>
</div>

<!--
18 · outputs · 90 seconds in the main route.
Immediately after the dative execution, show what the whole encoded request can supply. These are unchanged crops from the submitted qualification report, printed p.283 / physical PDF291, Passage7. The full page opens from the feature table. It preserves the source region (Araújo1686 printed p.2, scan38), normalized reference, 15 emitted pieces, and the beginning of the composition table. Its continuation on p.284 also contains the expression and lexical declarations. Explain one or two rows, not the whole table. This is one report layout derived from the structure, not a limit on its possible outputs: choose a surface reading, selected features, a full composition, lexical index, or a teaching view as needed.
The report page records workflow status “approved,” but explicitly states no saved diplomatic transcription, translation, selected source check, or independent linguistic review. Do not equate that label with external validation. The English translation on the slide comes from the worked gloss, not a saved translation field in that entry. Crops remove surrounding furniture for legibility; the complete page retains the evidence statement. Exact report SHA256 and crop bounds are in historical-outputs-sources-20261208.md.
Optional public demo within this allocation: the link opens headword uba (“father”). Open Attestations; compare tuba, oré rub, tubamo, and nde ruba in their complete passages, letting the interface show each occurrence and annotations. The source code groups encoded occurrences by lexical headword/category; it is not a separately exhaustive list of all possible inflections. Explain that the representation can support minimally or maximally detailed products. Keep the corpus tab ready; if it is not ready within20 seconds, use these report extracts and continue. Do not imply that every explorer entry includes the original scan or a diplomatic transcription. The earlier unclear “passage remains identifiable” diagram is replaced by this actual output.
Sources: submitted qualification corpus appendix p.283–284; oldtupicorpus dictionary/build_entries.py31–73,110–174, utils.py150–176, frontend/lib.js397–476, frontend/App.jsx732–770. Public root returned successfully on8December; current live counts and every interaction are not independently verified.
-->

---

# The rest of the clause stays available

<div class="hl-glossed-example hl-clause-example"><div><HistoricalBreadGloss />
<div class="hl-clause hl-clause-compact">
<div class="hl-clause-main"><b>Giving · imperative</b><p><em>eîme’eng</em></p><span>giver: you<br>given: our daily food</span></div>
<div v-click="1"><b>Time</b><p><em>kori</em></p><span>today</span></div>
<div v-click="2"><b>Recipient</b><p><em>orébe</em></p><span>oré + supé</span></div>
</div>
</div><HistoricalGlossKey /></div>
<p v-click="3" class="hl-caption">The analysis retains both the internal structure of each expression and its role in this clause.</p>

<!--
19 · composition · 75 seconds in the main route.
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
20 · vocative · 60 seconds in the main route.
Both normalized outputs were freshly reproduced with the same father entry. The prayer supplies the vocative; Anchieta supports the nominal/vocative contrast. A conventional translation alone does not choose the structure. Explain the relational boundary as the implementation's declared analysis, with alternatives in the linguistic literature.
Sources: Araújo 1686 p.1; Anchieta 1595, chapter IV, ff.8r–8v (recto misnumbered 9); qualification framework and historical-background chapters. The analysis uses the non-active pronominal series; the abbreviated gloss here keeps only the labels needed for this contrast.
-->

---

# A rule needs a domain

<table class="hl-rule"><thead><tr><th>Anchieta’s spelling</th><th>Vocative</th></tr></thead><tbody>
<tr><td><em>xérúba</em><small>“my father”</small></td><td><em>xérúb / xérúp</em><small>“my Father!”</small></td></tr>
<tr v-click="1"><td><em>abá</em><small>“person”</small></td><td><em>abá</em><small>“person!”</small></td></tr>
</tbody></table>
<p v-click="2" class="hl-emphasis">“Delete final <em>a</em>” is too broad.</p>
<p v-click="2">Lexical class, stress, and the reported consonant alternatives belong in the comparison.</p>

<!--
21 · domain · 75 seconds in the main route.
The second row challenges an overgeneralization immediately. Abá retains its stressed final vowel. The current implementation reproduces the illustrated father and abá contrasts; that does not amount to a complete stress-sensitive account of every lexical class. Anchieta also reports a b/p alternative that needs to remain visible rather than being erased by one selected output.
A useful criticism names a domain and an attested counterexample that would require us to revise it. I would welcome that kind of feedback at the end. Source: Anchieta 1595, chapter IV, ff.8r–8v; qualification worked descriptive specification. The rule-domain issue is linguistic, not merely a software error.
-->

---

# The same output can preserve different analyses

<p class="hl-context"><em>imoetepyramo nde rera toîkó</em><br>“May your name be honored.” · Araújo 1686, p. 1</p>
<div class="hl-two hl-alternatives">
<div><code>pyra * (mo * eté)</code><p class="hl-form">imoetepyra</p><p class="hl-word-translation">“one/that which is honored”</p><p>Retains a causative component<br><em>mo-</em> “CAUS” + <em>eté</em> “be true”</p></div>
<div v-click="1"><code>pyra * moeté</code><p class="hl-form">imoetepyra</p><p class="hl-word-translation">“one/that which is honored”</p><p>Uses <em>moeté</em>, “honor,”<br>as an atomic lexical entry</p></div>
</div>
<p v-click="2" class="hl-emphasis">Productivity, lexical meaning, and distribution must decide what the matching letters cannot.</p>

<!--
22 · alternatives · 60 seconds in the main route.
Read the contextual clause first, then explain that the contrasted expressions produce the patient nominalization before the translative construction in the clause. The fresh replay gives equal surfaces and different annotations. A lexicalized meaning need not exclude internal structure, but a matching substring alone does not prove that structure either.
Do not claim that this slide establishes the historical derivation of “honor.” The initial i also has unresolved analyses. The point is to retain a meaningful alternative and identify the evidence that could discriminate between accounts. Sources: qualification prayer, framework, and cases chapters; current replay. More detailed nominalization is available through the full invocation backup.
-->

---

# Bootstrapping the corpus and grammar

<HistoricalBootstrappingCycle />
<p class="hl-caption">Each accepted comparison becomes a regression test for the shared grammar.</p>

<!--
23 · regression · 75 seconds in the main route.
This is the methodological center of the ENAPOL talk, now with time to explain the scholarly decisions. Its native source/structure/output/comparison/revision/regression/next-line flowchart is adapted into an English clockwise cycle. Source and structure become “encode a source line”; acceptance is explicit. Follow the gold path: encode, generate, compare, accept a supported case, rerun every accepted passage, then take the next line. The dashed branches return mismatches and regressions to revision before proceeding. The reference is the stored comparison target, not an infallible truth. A failure can come from transcription, normalization, lexical classification, composition, or a shared realization rule. A good correction records which decision changed and why.
“Regression test” means repeating an earlier comparison after a change. It does not replace grammatical argument. The next Studio example is useful precisely because a matching target once concealed a discrepancy with the printed source. Sources: ENAPOL cumulative-revision slide; qualification Studio, development, and evaluation chapters.
-->

---

# Studio brings the evidence together

<div class="hl-studio-layout">
<figure><SharedImage image="studio-source.png" alt="Studio source view for the prohibition eporapiti umẽ, Araújo 1686 page 5" /><figcaption>Studio · Araújo 1686, p. 5 · qualification-report capture</figcaption></figure>
<div><p><strong>Locate</strong> the source page and passage.</p><p v-click="1"><strong>Inspect</strong> the reading and generated result.</p><p v-click="2"><strong>Revise</strong> the proposed analysis.</p><p class="hl-context"><em>eporapiti umẽ</em><br>“Do not kill (people).”</p></div>
</div>

<!--
24 · studio-source · 90 seconds in the main route.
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
25 · studio-tree · 90 seconds in the main route.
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
26 · review · 60 seconds in the main route.
The earlier generated output and its stored reference shared an extra vowel. Their agreement could not reveal the reading problem. Returning to the printed prohibition motivated the explicit por- selection and a corrected reference. This is a concrete reason to keep comparison and editorial judgment distinct.
The screenshot is the report's revised review state, not a reconstruction of the earlier erroneous state. I have labeled that earlier form separately from the actual UI. Ground truth in the interface means an accepted comparison reference. Source: qualification Studio and cases chapters. Avoid claiming that the UI grants historical correctness or that a new change was saved during this preparation.
-->

---

# One analysis, several writing conventions

<p class="hl-context"><strong>“Dog”</strong> · the sense used in the lesson examples</p>
<div class="hl-spellings hl-spellings-compact">
<div><span>Working spelling</span><p>îagûara</p><small>Navarro-based</small></div>
<div v-click="1"><span>Potĩguara mapping</span><p>iaguara</p><small>Used in the lesson materials</small></div>
<div v-click="2"><span>Olivença mapping</span><p>îawara</p><small>Used in the lesson materials</small></div>
</div>
<p v-click="3" class="hl-emphasis">A new rendering convention can be added without replacing the historical transcription or the grammatical relations.</p>
<p class="hl-caption">These mappings remain open to correction by the people whose usage they represent.</p>

<!--
27 · orthography · 75 seconds in the main route.
The three forms were freshly computed with the existing mapper. The lesson context uses this lexical item for “dog”; lexical senses still require context. These are mappings used in my materials, not a claim that every member of a community writes uniformly or that one mapping is the correct standard for everyone.
A renderer handles declared spelling correspondences. It cannot decide a disputed source reading, infer a different lexical choice, or automatically represent every possible orthography. Adding a convention requires explicit rules and checking with its intended users. The aim is to retain a shared analysis while supporting different written outputs. Sources: qualification historical-background/framework chapters and first-lesson materials; tupi.map_orthography; fresh historical-demo.py output.
-->

---

# Regenerating a reading edition

<div class="hl-edition-renderings">
<figure><EnapolImage image="araujoPaiNosso" alt="Historical daily-food request retained as the source image" /><figcaption>Araújo · 1686 · p. 2</figcaption></figure>
<div class="hl-reading-edition hl-three-renderings">
<div><span>Working spelling · Navarro-based</span><p>oré rembi’u ’ara îabi’õndûara<br>eîme’eng kori orébe</p></div>
<div v-click="1"><span>Potĩguara mapping</span><p>oré rembi’u ’ara iabi’õnduara<br>eime’eng kori orébe</p></div>
<div v-click="2"><span>Olivença mapping</span><p>oré rembi’u ’ara îabi’õndwara<br>eîme’eng kori orébe</p></div>
</div>
</div>
<p class="hl-translation">“Give us today our food of each day.”</p>
<p v-click="3" class="hl-emphasis">The analysis stays the same while the selected writing conventions change.</p>

<!--
28 · edition-output · 60 seconds in the main route.
The full clause is actually rendered through the three current mappings, not approximated by hand. Working output: oré rembi'u 'ara îabi'õndûara eîme'eng kori orébe. POTIGUARA: oré rembi'u 'ara iabi'õnduara eime'eng kori orébe. TUPINAMBA: oré rembi'u 'ara îabi'õndwara eîme'eng kori orébe. Only apostrophe typography and line wrapping are adjusted for display. The English translation and earlier interlinear gloss apply to all three. These are the mappings used in my materials, not universal community standards.
The panel is a proposed reading-edition layout containing real output, not a finished publication product. A recorded revision could regenerate edited text, glosses and indexes together; a complete revision-aware book pipeline and apparatus remain work to do. Keep the actual historical image and its transcription available alongside the reading edition. Source: fresh historical-demo.py mappings; qualification10-development.tex and framework/workflow chapters.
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
29 · training · 90 seconds in the main route.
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
30 · teaching · 90 seconds in the main route.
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
31 · baseline · 80 seconds in the main route.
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
32 · evaluation · 80 seconds in the main route.
Explain what would count as progress in each column. The fresh controlled examples demonstrate specified computational behavior. A linguistic evaluation needs evidence and independently reasoned alternatives, including cases outside those used to develop a rule. Usability and learning require observing intended users and tasks.
This separation makes the claims more useful, rather than turning every result into a disclaimer. A failure should stay available as a source-linked research problem. Bowern's work on historical databases offers useful comparisons concerning source representation and coding decisions; do not imply endorsement or that it supplied an evaluation of this project. Sources: qualification evaluation chapter; Bowern 2015 and 2016, previously consulted sections.
-->

---

# Questions for the next stage

<div class="hl-questions">
<p>What would distinguish grammatical change in Bettendorff from spelling, translation, or editorial change?</p>
<p>Which unseen constructions would provide the strongest test of a grammar developed on the earlier texts?</p>
<p>When two analyses generate the same form, what corpus evidence should make us prefer one?</p>
</div>
<p class="hl-caption">My qualification is on 16 December. I would value your criticism of the analysis and the research design.</p>

<!--
33 · discussion · 45 seconds in the main route.
Close the 45-minute talk here and leave the discussion open. The central proposal is a corpus whose grammatical analyses can be inspected, executed, and revised while the historical sources remain available. Ask for specific counterexamples, comparison designs, and research questions. Do not assign an audience exercise or imply that participation is approval.
The author confirmed the qualification date in the current request. Keep a record after the talk of an objection, its source or example, and the decision it challenges. We can incorporate actual feedback into the qualification presentation later; do not invent future responses.
-->

---

# Resources

<div class="hl-resource-list">
<p><strong>Corpus explorer</strong><br><a href="https://kiansheik.io/oldtupicorpus/">kiansheik.io/oldtupicorpus</a></p>
<p><strong>Nhe’enga dictionary and tools</strong><br><a href="https://kiansheik.io/nhe-enga/">kiansheik.io/nhe-enga</a></p>
<p><strong>Studio and contributor guide</strong><br><a href="https://studio.academiatupi.com/help">studio.academiatupi.com/help</a></p>
<p><strong>Community dictionary and neologisms</strong><br><a href="https://neo.academiatupi.com/">neo.academiatupi.com</a></p>
<p><strong>Code and research in progress</strong><br><a href="https://github.com/kiansheik">github.com/kiansheik</a></p>
</div>
<p class="hl-caption">Kian Arad Sheik · University of São Paulo</p>

<!--
34 · resources · 0 seconds in the main route.
Reference screen during questions, not additional lecture time. Navarro authored the dictionary's lexical scholarship; I developed the interface and grammatical tools, with other contributors credited in the repositories. Studio contributors use invited accounts. The public help page can be opened without asking audience members to log in.
The public corpus consists of generated representations from authored analyses, not a complete diplomatic transcription. The corpus was reachable by HTTP in preparation; no whole-site functional acceptance is claimed. The Portuguese workshop is complete and unchanged by this revision.
-->

---

<p class="kicker">Discussion reference</p>

# Source inventory at a glance

<table class="hl-compact"><thead><tr><th>Material</th><th>Authors / dates</th><th>Comparative use</th></tr></thead><tbody>
<tr><td>Early accounts</td><td>Staden; Thevet · 1557/58<br>Gândavo · 1576; Léry · 1578</td><td>Lexicon, reported speech, and encounter settings</td></tr>
<tr><td>Description and ethnography</td><td>Soares · 1587; Cardim · late 1500s<br>d’Abbeville · 1614; d’Évreux · 1615</td><td>Geographic and documentary comparison</td></tr>
<tr><td>Grammars and vocabulary</td><td>Anchieta · 1595; Figueira · early 1600s<br>VLB; Castilho’s anatomy glossary · 1613</td><td>Rules, paradigms, meanings, and examples</td></tr>
<tr><td>Extended religious texts</td><td>Anchieta; Araújo · 1618/1686<br>Bettendorff · 1687; reprint 1800</td><td>Construction and discourse in translated genres</td></tr>
<tr><td>Other situated texts</td><td>Chorus · 1619<br>Potĩguara letters · 1645</td><td>Performance and political correspondence</td></tr>
</tbody></table>

<!--
35 · backup-inventory · 0 seconds in the main route.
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
36 · backup-books · 0 seconds in the main route.
The table condenses the report's ten-book inventory without dropping a book. Physical pages of the selected scan run37–407 for the numbered body. Printed sequence142 is misprinted342. BookVIII's heading occurs at218 although the contents list219. These particulars explain why stable locators and a textual census matter.
The contents includes Portuguese instructions and other-language material, not371 pages of uniformly comparable Tupi sentences. The paired doctoral corpus includes all Tupi material, while other-language framing is inventoried for context. Source: qualification Sources chapter, book-inventory table.
-->

---

<p class="kicker">Discussion reference</p>

# The complete invocation

<EvidenceExample example="invocation" lang="en" />

<!--
37 · backup-invocation · 0 seconds in the main route.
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
38 · backup-context · 0 seconds in the main route.
This is the normalized Ave Maria request used in the report; repeat it before discussing the temporal construction. Anchieta distinguishes dependent forms by whether the acting participant is the same or different. The present model's lexical/value comparisons are not a general solution to discourse reference. Two tokens of “he” can denote the same person or different people.
The current Studio has explicit antecedent/reference link features according to its checked-in implementation and documentation; this is distinct from claiming that all historical participant links have been independently adjudicated. Source: qualification framework and prayer chapters; Anchieta1595 chapterIX f.29v; Studio current-state and coreference documentation.
-->

---

<p class="kicker">Discussion reference</p>

# The encoded daily-food request

<HistoricalSourcePage image="historical/bread-tree.svg" alt="Full composition diagram generated for the ENAPOL daily-food request" caption="“Give us today our food of each day.” · Araújo 1686, p. 2" />

<!--
39 · backup-tree · 0 seconds in the main route.
Full existing ENAPOL diagram, copied unchanged. Use enlargement to inspect a branch. The simplified diagram in the main talk was an explanatory projection, not a replacement for the recorded expression. The complete current sentence was freshly reproduced, while this diagram retains its original generation provenance. Source: scripts/generate-pydicate-tree-svg.py and the ENAPOL asset README.
-->

---

<p class="kicker">Discussion reference</p>

# Framework and language implementation

<div class="hl-two"><div><h2>Pydicate</h2><p>Units, composition, settings,<br>context links, and evaluation.</p></div><div><h2>Old Tupi implementation</h2><p>Lexicon, morphology, allomorphy,<br>ordering, and written realization.</p></div></div>
<p class="hl-emphasis">Another language would test which representational choices travel beyond the current implementation.</p>
<p>Comparison with Grammatical Framework and finite-state morphology should use shared tasks and explicit analyses.</p>

<!--
40 · backup-architecture · 0 seconds in the main route.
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
41 · backup-primary-refs · 0 seconds in the main route.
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
42 · backup-research-refs · 0 seconds in the main route.
The Bowern publications were consulted during the prior preparation, at the sections recorded in the historical presenter guide. Their inclusion is a methodological comparison, not a claim of historical influence or endorsement. Full source history, crop provenance, execution receipts, and outstanding questions are in the accompanying notes. These references add no lecture time.
-->
