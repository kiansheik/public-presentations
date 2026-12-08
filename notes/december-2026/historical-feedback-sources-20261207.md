# Historical talk feedback · source evidence · 7 December 2026

## A proposed historical boundary

**Navarro, Eduardo de Almeida. 2012.** “Tradução do ‘Catálogo de todos os dias de guarda e de jejum’.” *Língua e Literatura* 30:381–417. **Printed p. 383** places Bettendorff’s 1687 catechism at the end of the Old Tupi print tradition and describes the contemporary development toward Língua Geral. [Article and DOI](https://doi.org/10.11606/issn.2594-5963.lilit.2012.97585).

This passage was checked in `../latex/build/author-review-local-20261114/citation-packet/sources/navarro2012catalogo.pdf`, physical PDF p. 3. Render: `/tmp/navarro-transition-review/03.png`. The article’s printed running header has a different page-range notation; cite the publisher’s article metadata, 381–417, and the actual printed locator 383.

**Barros, Maria Cândida Drumond Mendes. 2003.** “A relação entre manuscritos e impressos em tupi como forma de estudo da política lingüística jesuítica no século XVIII na Amazônia.” *Revista Letras* 61, especial:125–152. **Printed p. 133** emphasizes Bettendorff’s retention of Araújo’s prayers and lists of precepts. Her discussion of standardization and the divergence between printed religious language and mission usage supplies a necessary textual-history control. [Publisher PDF](https://revistas.ufpr.br/letras/article/download/2884/2366/5820), physical PDF p. 9.

These are complementary observations, not a single agreed date at which a new grammar suddenly began. Use the proposed boundary as a research question and preserve the different dates and documentary identities: Bettendorff’s first edition is **1687**; the copy used for the current worked prayer is the **1800 reprint**.

## The dative alternatives

**Anchieta 1595, chapter V, f. 11r** explicitly lists **Orébe / Orébo** under the plural dative, alongside **Yandébe / Yandébo**, with Latin *nobis*. The working forms **oré-be / oré-bo** both receive **1PL.EXCL-DAT**, “to/for us” (excluding the addressee). These alternatives are already in the sixteenth-century description; the appearance of *orébo* alone cannot establish later innovation.

[BBM original-edition catalog](https://digital.bbm.usp.br/handle/bbm/4674). The inspected file is `../latex/build/continuation24/sources/anchieta1595-bbm.pdf`, **physical PDF p. 30**, printed f. 11r. Chapter V starts on f. 10v, the preceding page. The original full page was rendered with macOS PDFKit/CoreGraphics, without altering its content; the temporary render is `/tmp/anchieta-variant-review/30.png`. An unchanged copy is now `public/assets/december-2026/historical/anchieta-1595-f11r.png`.

- Source PDF SHA-256: `0a278ff4d640daa5ec5a7c24a6e1da1c17269d0c8a742132d449b1654861fab0`.
- Render/copied PNG SHA-256: `8718b01b2c8237ed7c88b6b4fbe6d4c83e8ccb2d0a9c2102c6125d18d943bb5a`.
- Render dimensions: 1440 × 1975 pixels.

The existing ENAPOL `anchietaSupe.png` crop was inspected and displays **orébe only**; it cannot show the two alternatives together. Araújo’s existing daily-food source crop shows **orébe**, printed p. 2. A source-led comparison can therefore place the occurrence alongside Anchieta’s attested paradigm, without inventing an Araújo/Bettendorff opposition.

The paired variants are also supported by **Navarro 2005:125, §§175–177**, reproduced in the qualification report’s `chapters/11-prayer.tex`, dative-paradigm table. The current implementation selects *orébe* with `.var(1)` and *orébo* with `.var(0)`; their software ordering does not encode historical priority.

## Bettendorff reading versus the stored corpus

The inspected **1800 printed p. 2**, physical PDF p. 14, reads **o-rébe** across the line break in the daily-food request. It also shows *orébe* in the following forgiveness request. The page is available in `../latex/build/revision2/post-round6-primary/bettendorff-bbm.pdf`; an existing checked render is `../latex/build/author-review-local-20261114/feedback-sources/bettendorff-014.png`. [BBM edition catalog](https://digital.bbm.usp.br/handle/bbm/4892) identifies the 1800 Lisbon reprint, Officina de Simão Thaddeo Ferreira.

By contrast, `../oldtupicorpus/ground_truth/records/historic/bettendorff_compendio.jsonl`, record **`bettendorff_compendio:0007`**, stores the normalized daily-food request ending **orébo**. Its current expression uses the default dative variant. This is a source/record discrepancy, not evidence that the printed catechism has the requested variant. **No upstream record, expression, or status was changed in this presentation revision.** A later source-audit task should establish the precise edition underlying that stored reference before correcting it.

Do not conflate this printed catechism with the manuscript grammar attributed to Bettendorff (Coimbra ms. 69) discussed in Cabral 2011. Her claim about a *-Bo*-only paradigm concerns that different document and cannot serve as a page-level reading of the *Compêndio*.

## Comparative test to propose

1. Identify a fixed version of the grammar developed against the earlier texts and its supported construction domains.
2. Apply that version to separately located Bettendorff passages before introducing rules specific to those passages.
3. Record successes and mismatches by construction and text type. Separate spelling, source-reading mistakes, lexical choices, textual revision, and grammatical differences.
4. Compare inherited prayer wording with less formulaic dialogue; repeated passages and related editions are related evidence, not independent confirmations.
5. Investigate whether differences cluster systematically and whether they require changes to the analysis. A corpus-wide pattern would support an argument about historical change; one generated mismatch or one selectable variant would not.

This is a proposed use of the executable grammar to quantify and localize differences, not a completed experiment, a claim that the current implementation has full coverage, or proof of an exact chronological breakpoint.

## Typological orientation and current projects

- Ferraz Gerardi2023, *A Role and Reference Grammar Description of Tupinambá*, pp.24,128: mildly agglutinating morphology, and the traditional active–stative/split-intransitive classification. He argues against that overall alignment account, so the slide describes marking patterns and explicitly identifies the analysis as debated. [Published book](https://doi.org/10.15496/publikation-83610).
- Vieira2014, “A Manifestação de Tópico e Foco em Línguas da Família Tupi-Guarani,” *DELTA*30(spe):659–683, pp.675–677, n.19: Indicative II and its focused-adverbial trigger, distinguished from a co-occurring topic. Anchieta1595 ch.IX ff.39v–40r supplies the historical description and second-person exception. [Article](https://doi.org/10.1590/0102-445075991809767769). These are construction-sensitive dependencies, not unrestricted effects of any preposed adverb.
- Finbow2025, *A Sociophilological Account of the Formation and Evolution of the Term Língua Geral, with Emphasis on Amazonia*, pp.7–9,12–16: historical labels and context. [Article](https://cadernos.abralin.org/index.php/cadernos/article/view/806).
- José Romildo Araújo da Silva / Guyraakanga Potiguara2024, *Tupi Potiguara Kuapa*, pp.8–10, and Santos & Porto2020, “Revitalização e recuperação de línguas originárias: o caso Tupinambá, Olivença (Bahia),” pp.1–4, document distinct community projects. [Santos & Porto](https://www.revistas.uneb.br/index.php/cenaseducacionais/article/view/8485). Their inclusion does not claim uniform orthographic policy or endorsement of these tools.

The exact Portuguese-deck map is now reused: `portuguese/coastal-distribution-kian.png`, SHA-256 `5d7613ab27160abb65b35a2777f7e123f42248707ae381c51ed7ce4f0962be7d`. The preceding historical draft mistakenly selected `tupi-dist-mapa.jpg` while attributing it to Kian. That attribution/file mismatch is corrected; source image bytes are unchanged.

## Formal notation, glosses, and actual output

The added formal slide follows `../latex/doctoral-qualification/chapters/04-framework.tex`, “Terms and a minimal formal description”: `p = ⟨ℓ,c,A,M−,M+,F,π⟩`. The fields are lexical value, category, ordered arguments, preceding/following modifier lists, settings, and a principal/context link. `R_L(p,k)` and `A_L(p,k)` name plain and annotated outputs in a language and context. This is a compact summary of selected fields, not an exhaustive storage schema. The operator key follows that chapter and actual class overrides; it deliberately avoids universal head-direction and word-order claims.

`HistoricalBreadGloss.vue` reproduces the segmentation/gloss of `10-development.tex`, example `ex:daily-bread`. The literal annotated dative is `oré[PATIENT_PREFIX:1ppe]be[POSTPOSITION:DATIVE]`. PATIENT_PREFIX is the implementation’s series label, not the semantic role recipient. `scripts/historical-demo.py` now asserts both dative variants, the exact tags, six other surface outputs, and both word- and complete-clause orthography mappings. Three rendered clauses are actual mapper output, with only typographic apostrophes and display wrapping changed.

A focused read-only agent audit checked the final typology, map, boundary, dative source pairing, tuple, operator meanings, annotation tags, gloss, spelling outputs, and closing questions against their named sources. It found no further substantive correction. This is internal preparation, not independent linguistic adjudication or author/community approval.
