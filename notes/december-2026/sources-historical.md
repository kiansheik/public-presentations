# Historical deck source audit

The deck adapts the ENAPOL source-to-analysis demonstration and the UnB source inventory, replacing older framing with the 14 November doctoral report. Shared facsimiles and Studio captures are copied byte-for-byte from that report's assets. Canonical examples are defined once in `shared/december-2026/examples.json`.

Fresh execution reproduced the manuscript's 42 controlled expressions. The small portable demonstration independently ran the two father constructions. Neither run assesses global coverage, semantic licensing, independent collation, or discourse tracking. Current local sibling modifications are preserved; imported file hashes identify the runtime actually used.

Bowern 2015 was read through the publisher's full text, particularly §§2–3 and 6. Bowern 2016 was read through the University of Hawai‘i repository at the specific sections listed in the presenter notes. Dockum and Bowern's “Swadesh lists are not long enough” was located bibliographically, but the full-text endpoint was inaccessible; it is deliberately not cited as read and no numerical sampling claim is transferred to Old Tupi grammar.

Current local source uncertainty remains visible: the Araújo first-edition goal is unfinished; the VLB edition pointer in the manuscript's open questions is unresolved; lexical-value equality is not discourse identity; the initial i analysis and temporal construction analyses remain open. The B deck is based on the verified current local manuscript bytes, confirmed by the author as the submitted version on 1 December.

## Execution and provenance follow-up, 3 December

`python3 scripts/december-demo.py --output /tmp/december-demo-brief-20261203.json` reproduced the two father outputs and their literal annotations on the current local engine. This narrow rerun is distinct from the 42-expression December 1 snapshot; no fresh full replay or independent linguistic adjudication is claimed.

The departmental brief is now based on Claire's emails pasted by the author: 9:30, 37 Hillhouse G-08, approximately 45 minutes plus discussion. The revised talk distinguishes the historical page, the target reading, corpus records rendered from authored expressions, and a future independent collation. A searchable generated surface is not automatically a diplomatic transcription. See [the current brief](CONFIRMED_BRIEF.md) and the new editorial review.

The corpus frontend’s expression-index identifier differs from the ground-truth `:0004` ID. Cross-review of `dictionary/utils.py` and `frontend/src/App.jsx` established that its displayed attestations omit the stored page/section fields and do not link directly to the shown scan. The demonstration therefore returns explicitly to the prepared record and facsimile, rather than suggesting a continuous UI path.

Integration subsequently verified one deployed lookup on 3 December: search `rub`, find `uba` / `pai`, expand its attestations, and locate `oré rub ybakype tekoar imoetepyramo nde rera toîkó`. The displayed expression ID was `araujo_catecismo_1686:3`; annotations were visible and that attestation contained no source link. This is a bounded public-browser observation, distinct from the stored record `:0004` and from source adjudication. The temporary report is `/tmp/december-live-lookup-20261203.json`; no screenshot was taken.

## English departmental revision, 7 December

The current 39-slide route and evidence audit are in [historical-revision-20261207.md](historical-revision-20261207.md). It supersedes prior slide numbers and talk-title descriptions. The source inventory is broader, the ENAPOL daily-food request (printed **p. 2**) is central, and the archived Studio correction is part of the core talk. The dated 160-pair baseline is still the November 14 report’s baseline, not a newly counted corpus. A fresh seven-output execution plus three orthographic realizations passed; the older 42-case replay remains a dated prior result.

## Author feedback and formal introduction, 7 December

The subsequent **42-slide** draft corrects the map attribution/file mismatch, gives the language a cited typological introduction, and replaces the typo example with Anchieta’s attested *orébe/orébo* paradigm. It adds the report’s formal tuple/operator key before concrete code, actual annotation output, interlinear glosses, three full-clause spellings, and evidence-specific final questions. The [feedback source audit](historical-feedback-sources-20261207.md) records the verified Bettendorff printed/stored reading discrepancy and the modern transition references; this supersedes the preceding variant comparison and source-identity assertions.
