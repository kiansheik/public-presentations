# Yale and USP revision assessment · 3 December 2026

**Historical pass:** this records the earlier December 3 revision. The later [brief reconciliation](CONFIRMED_BRIEF.md) and [new handoff](../../docs/agent/session-handoffs/2026-12-03-organizer-brief-alignment.md) supersede its missing-correspondence status, old Chorus 75/50 routes, and pending Chromium check.

The December 1 branch was a careful, usable first draft, but its presentation quality lagged behind the UnB workshop. Many slides named a distinction without giving the audience enough material to work through it. The new cream/teal treatment also broke continuity with the author's established slate canvas, warm quotations, and large source images. Passing build, overflow, and PDF checks did not establish stylistic quality or oral intelligibility.

This pass improves the editable decks rather than expanding every talk indiscriminately. Counts remain **21 Portuguese, 29 historical linguistics, 17 Chorus, and 29 qualification**. The substantive unit of expansion is a source, a worked explanation, or an activity with a clear response—not another list of topics.

## What changed and why

| Deck | Weakness in the first draft | Revision |
|---|---|---|
| Portuguese | Vocabulary and research were largely reported to students; participation depended on volunteers and legible live browsing | Anchieta page, usable sentence models, concrete comparison tasks, offline dictionary instructions, and an attributed Potiguara teaching source; separate 50/45-minute routes |
| Historical linguistics | Extended abstract framing before a specific linguistic problem; UnB cited more than shown | Printed father form at the opening, source-led framing, an actual counterexample task, clearer questions distinguishing matching output from supported analysis; 45/30-minute routes |
| Chorus | A sound philological core but generic historical and rehearsal slides | Larger complete source page and title, UnB language-naming and *viva voz* material, one word followed through transcription/emendation/performance, and explicit source-to-discussion prompts; 75/50-minute routes |
| Qualification | Contribution framed in general infrastructure terms before the audience could recognize its payoff | Early linguistic contrast, concrete grammatical retrieval example from manuscript §3.11, contribution summary tied to presented cases, and explicit workload limits; 30/20-minute routes |

The shared theme now adapts UnB's slate/ivory/gold palette and text/facsimile composition. It retains bundled Charis for dependable Portuguese and Tupi glyphs. This is a deliberate adaptation, not a claim to reproduce every UnB layout or its fonts. Existing source images remain unchanged. Historical print is not decorative wallpaper, and the same title page can appropriately recur in different audience-specific talks.

## Simulations and conclusions

These are agent editorial reviews and arithmetic models. They are **not** observed rehearsals, classroom results, or approval from Lisa, Kevin, Claire, Finbow, the committee, or a community.

- [Portuguese review](review-portuguese-20261203.md): novice vocabulary needs, quiet room, five-minute late start, no internet. Cut optional elicitation and navigation before cutting the two core activities. The closed-package/word-only paçoca route remains available.
- [Historical review](review-historical-20261203.md): short slot, skeptical questions about novelty and falsification, early interruptions, failed runtime. Protect source distinctions and competing analyses; omit the interface tour first. A live demo replaces its allotted explanation rather than adding time.
- [Chorus review](review-chorus-20261203.md): long discussion, silence, unavailable playback, previously screened performance, five-minute library contribution. A reading activity can replace playback, but it does not achieve an audible-listening outcome. The classroom duration is not the speaker's allocation at the Beinecke.
- [Qualification review](review-qualification-20261203.md): 30/25/20-minute limits, a three-minute interruption, and demanding committee questions. The full model is **24:55 speech + 1:50 transitions + 1:30 reserve = 28:15**. It does not comfortably fit 25 minutes. The 20-minute route uses explicit cuts, not simply faster delivery.

`shared/december-2026/rehearsal-routes.json` records eight plans. `node scripts/check-december-rehearsal.mjs` checks budget sums, slide order, protected evidence, image paths, slide counts, and notes. Its success says the plans are internally consistent, not that the author can deliver them at those speeds. Portuguese activity blocks already include five distributed margin minutes; the final extra minute returns the class to its instructor. USP keeps speech and transitions separate.

Cross-review corrected an offline activity that required reading an illegibly small example, a Q&A note that risked double-counting margin, a missing 1619 citation, and a source/rehearsal analogy whose limit needed to be visible on screen. These were concrete findings, not scores assigned to the decks.

## Context still missing

The newer conversations with **Lisa, Kevin, and Claire were not accessible**. The repository had December 1 planning notes, and the available email integrations were not connected. Kian was asked where to find the correspondence. No new requirements were invented, and private correspondence was not added to this public repository.

The next context-rich agent should extract only the necessary presentation constraints: audience level, duration of Kian's contribution, assigned readings, expected interaction, prior screening, and requested examples. Record the date and a concise author-confirmed summary; do not copy entire private messages into the public branch.

The [public Beinecke listing](https://earlymodern.yale.edu/events/2026-12-08-talk-on-the-chorus-brasilicus-project), rechecked December 3, still gives 16:00–17:15. It does not resolve the older invitation's 17:30 end time or supersede newer direct organizer instructions. Exact Copia identity/contents, selected media, personal anecdotes, and USP oral duration also remain open.

## Verification and artifact status

- All six active Slidev decks build, including unchanged UnB and ENAPOL sources.
- All eight route plans pass; all four decks retain notes on every slide (96 total). Temporary extracted notes were generated under `/tmp/december-2026-review/`.
- The Portuguese subtask passed its selected no-screenshot DOM check. The full four-deck Chromium check was blocked by macOS launch restrictions; both automatic approval reviews timed out. Explicit permission was requested. Do not describe the revised set as fully geometry-verified.
- No Playwright screenshots were taken. Projected readability and final visual acceptance still need Kian's direct review.
- Tracked PDFs, extracted notes, and QA manifests remain the **December 1 snapshot** under the repo's instruction not to edit generated files without an explicit request. They are stale relative to these sources; the entry point marks them accordingly. Temporary exports can use `DECEMBER_OUTPUT_DIR=/tmp/december-2026-review` when Chromium is available.
- No new grammar-engine replay, corpus adjudication, deployment, or organizer communication occurred. Earlier runtime results keep their original date and limits.

Continue from the [branch handoff](../../docs/agent/session-handoffs/2026-12-03-yale-usp-revision.md), with the new correspondence and a timed human rehearsal as the next sources of evidence.
