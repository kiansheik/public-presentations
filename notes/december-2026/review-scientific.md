# Focused scientific review of the Yale historical-linguistics deck

1 December 2026. Independent review of the actual draft, followed by checks against the current manuscript, canonical examples, and saved execution. This is an advisory agent assessment, not a review or approval by Kian Sheik, Thomas Finbow, or Claire Bowern. No score is assigned.

## Scope and reading order

First read `decks/yale-historical-linguistics-2026.md` as a complete presentation. Then inspected `shared/december-2026/examples.json`, relevant cases in `runtime-replay.json`, `notes/december-2026/historical-linguistics-notes.md`, and the source-audit note. Compared the claims with the November 14 manuscript's chapters 3–5, 7–8, 10–11 and the final Finbow-informed observations. The reviewer had already read those manuscript chapters for preparing the separate qualification deck; this was therefore an independent deck check, not a blind reading of an unfamiliar manuscript.

The check covered morphological representations, source versus normalized forms, scope of execution, source-location counts, same-surface alternatives, participant comparison, and implemented versus future work. It did not recollect the whole historical corpus, repeat the 42-case execution, or independently reread the complete Bowern papers. The Bowern summaries remain tied to the orchestrator's recorded primary-source reading.

## Actionable findings

### BS01. Clarify which generation work is future

**Location:** slide 23, “Controlled generation and a second-language implementation remain research possibilities.”

The manuscript §10.4 already describes implemented generation through lexical substitutions and grammatical templates, and the deck itself demonstrates generation from an explicit input. The intended future item is broader controlled-generation experiments and their evaluation, not generation as an entirely absent capability. A precise revision would be “Broader controlled-generation experiments and a second-language implementation require separate evaluation.” This retains the future direction without blurring implemented output generation with future experimental validation.

### BS02. Correct the provenance sentence for Finbow 2022

**Location:** slide 3 notes, “Finbow's discussion is already used in the UnB workshop and current manuscript.”

The named reference on this slide is Finbow 2022. It is reused in the UnB materials. The current manuscript's chapter 2 instead cites Finbow 2025 for the historical-label distinctions and subsequent Nheengatu history; `references.bib` has the 2025 item and no `finbow2022` entry. The statement should identify the two references separately, for example “Finbow 2022 is reused from the UnB workshop; the current manuscript develops this framing with Finbow 2025.” Alternatively cite the manuscript's 2025 item directly on the slide.

### BS03. Standardize Ranta's article title in the notes

**Location:** bibliography in `historical-linguistics-notes.md`.

The current manuscript bibliography identifies the 2004 *Journal of Functional Programming* article as “Grammatical Framework,” DOI 10.1017/S0956796803004738. The deck notes add “A Type-Theoretical Grammar Formalism.” Use the verified article title consistently unless a primary bibliographic record supports that longer title. This does not change the substantive comparison.

## Findings that were checked without a required content correction

- The shared `father` example distinguishes a generated nominal comparison from the prayer's vocative and cites Araújo p. 1 plus Anchieta cap. IV, ff. 8r–8v. Its segmentation agrees with the manuscript's working analysis. It does not make every vocative an arbitrary final-vowel deletion.
- The code in slide 10 uses explicit `.eval()` calls. The saved replay's `father-nominal` and `father-address` cases reproduce the two displayed strings. The annotation on optional slide 29 matches `father-address`, with only the stated line break inserted.
- The decomposed and atomic patient examples both yield `imoetepyra` in the saved replay while preserving different annotation structures. The slides label the intermediate forms as computed analytical stages and retain the initial-*i* issue.
- The whole invocation remains in the manuscript's source order and uses orienting phrase glosses, explicitly distinguished from a morpheme-by-morpheme analysis. The traditional English prayer translation is identified as conventional.
- The Ave Maria excerpts do not turn the nominal/verbal ambiguity into a settled category. Slide 16 correctly distinguishes the inner and outer participant relations and explicitly recognizes that equal stored person values do not identify discourse referents.
- The 160-pair inventory agrees with manuscript §10.1. The table's 119 recoverable Araújo locations includes source annotations; the notes distinguish 73 saved locations and 46 recoverable ones. Bettendorff/1618 zeros are framed as manifest gaps, not a claim that every historical source check was absent.
- The 42-expression replay is kept separate from the manuscript inventory and from independent linguistic adjudication. No coverage percentage or educational-effect claim is inferred.
- The plan preserves full work on both Araújo editions and does not make a second-language pilot mandatory for completion.

## Remaining substantive discussion

The deck appropriately invites criticism of category assignments, morpheme boundaries, principal/context relations, related editions as evidence, and same-surface alternatives. These are research questions, not presentation defects to remove through confident wording. The final discussion should retain them after the small corrections above.

The deck is a 40–45-minute research presentation rather than an exhaustive account of every unresolved Finbow item. It need not enumerate the eight internal partial identifiers. Those identifiers belong in preparation records, while the audience should see the relevant empirical difficulties.
