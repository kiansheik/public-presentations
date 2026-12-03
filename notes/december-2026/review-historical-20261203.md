# Historical linguistics editorial review · 3 December 2026

This is an agent review and a set of modeled delivery scenarios. It is not a rehearsal with Kian, audience testing, or feedback from Claire Bowern. The newer Claire conversation mentioned in the task was unavailable to this subtask; no new instruction or endorsement is attributed to her.

## Assessment

The existing deck had a defensible scholarly core: three concrete grammatical problems, exact source/analysis distinctions, and an honest account of the 160-pair inventory and 42-expression replay. Its weakness was presentation. The first source crop arrived after nine modeled minutes of framing; the early slides described documents without letting the audience inspect one. UnB was acknowledged in citations but its strongest teaching device—reading a source image before generalizing—was little used. Several concluding questions were so general that a historical linguist could agree with them without testing the actual analyses.

The revision retains **29 slides: 25 core including references, four optional**. It changes the opening to a source-led cover and an immediate *Oré rúb / oré ruba* problem, reuses the UnB Anchieta title image, makes the paired-edition task more concrete, and turns the vocative scope into a two-row comparison with *abá*. The revision/evaluation close returns to those examples. More explanatory work is in the speaker notes; the slides have not been expanded into a script.

## Reuse and evidence

- UnB: `decks/oficina-unb.md`, source-title and corpus-definition sections; `public/assets/oficina-unb/anchieta-arte-grammatica.png` through `DeckImage`. The source asset was visually inspected. Historical spellings are retained, and older UnB assertions such as a blanket Figueira 1621 date are not imported.
- ENAPOL: source–analysis–output–revision sequence, used as a method with the current father example. Its older tree illustration concerns another prayer line, so it was not inserted as if it represented the invocation.
- Existing December provenance: Araújo 1686 title page, invocation crop, canonical examples, runtime record, and bibliography. The title-page image was visually inspected. No new linguistic forms or source quotations were invented.
- Shared visual styling is integrated by the parent task. This subtask uses `editorial-cover`, `cover-copy`, `cover-art`, `archive-layout`, `archive-figure`, `reading-prompt`, and `takeaway`; its changes require the shared theme to be present.

## Modeled delivery tests

| Scenario | Assumption and arithmetic | Conclusion and change |
|---|---|---|
| 45-minute talk | Existing note allocations total 44 minutes; one-minute transition reserve. Add 20-minute Q&A separately. | Retain the core; no justification for filling the entire 115-minute class with exposition. |
| 30-minute talk | Route 1–3, 5–6, 8–10, 13–16, 19–20, 23–24 = 27.5 minutes plus 2.5-minute margin. | Keep the source, contrasts, and evaluation limits; remove the interface tour and broad framework discussion. |
| Two early interruptions | Two questions add five minutes. Omit 18, 21, 23: 1.5 + 2 + 1.5 = five minutes. | Protect the three grammatical cases and the inventory's qualification. |
| Linguist unfamiliar with code | Viewer must understand the contrast without reading Python syntax. | Slide 2 starts with a printed form; slide 9 lets the audience reject an overbroad rule using *abá*. Syntax follows the question. |
| Skeptical discussion | Same output may hide different analyses; related editions may inflate evidence; person values may conflate referents. | Slides 14, 16, and 20 retain these specific difficulties. Presenter guide supplies response paths without inventing solutions. |
| Runtime unavailable | At most 20 seconds to switch to the stored 1 December output within the two-minute demonstration segment. | No extra demo time; identify saved output accurately and continue the grammatical question. |

These allocations include brief observations, not extended seminar exchanges. A timed spoken rehearsal can falsify them. If the first 10 slides exceed 19 minutes, use the shorter route or reduce framing; do not rush the later examples.

## Checks and remaining work

The Slidev parser reports 29 slides and 29 notes. `git diff --check` passes for this working tree at the subtask check. `node scripts/december-2026.mjs build yale-historical-linguistics-2026` passed after the source edits (log: `/tmp/historical-build-20261203.log`). All-deck build and DOM geometry checks belong to the parent integration after the shared CSS changes; no Playwright screenshots were taken. No PDF or generated notes were edited by this subtask.

Before delivery: read the newer Claire exchange; confirm the audience's background, speaking allowance, and desired balance of historical evidence and computation; rehearse the 44-minute route aloud; inspect the source/caption sizes in the integrated theme. The existing source audits retain open linguistic analyses and incomplete collation as research questions.
