# Open Questions

## December 2026 presentations

**8 December Lisa update:** English and scope are now confirmed: directly copy/translate UnB’s history/background, preserve content/images, omit technical analysis, and let Kian choose where to stop. Lisa supplies her own Chorus Brasilicus slides. No speaking-duration clarification or timing cut is required. [Current handoff](session-handoffs/2026-12-08-lisa-unb-english.md). The remaining step is author review of the local translated deck; Pages publication has not been requested for this revision.

Claire's direct emails and the user's supplied planning synthesis are reconciled in [CONFIRMED_BRIEF.md](../../notes/december-2026/CONFIRMED_BRIEF.md). Claire's 9:30 start and 45-minute talk are established; the supplied 17:30 Beinecke end time controls this plan. The earlier four-deck DOM pass used a print route unavailable in the current dev server; it is not reliable geometry evidence. The corrected visible-slide check has now been run for Portuguese and the revised 42-slide historical talk. See the [current handoff](session-handoffs/2026-12-03-organizer-brief-alignment.md).

**7 December update:** the author has delivered today’s presentations successfully. Work is now limited to the English historical talk. Its agreed title and revised route are in the [new handoff](session-handoffs/2026-12-07-historical-linguistics.md). Remaining immediate tasks are Kian’s aloud rehearsal and, if desired, a signed-in Studio preflight; the prepared captures make that demo optional. The historical talk was authorized for publication on8December; see the publication handoff for live verification. Earlier Portuguese preparation questions below are retained as history, not renewed blockers.

**Source-audit follow-up:** the inspected Bettendorff1800 p.2 reads *orébe*, whereas local stored/generated record`:0007` has *orébo*. Establish the record’s actual edition before correcting upstream; this presentation task deliberately leaves it unchanged. The attested-variant slide instead uses Anchieta1595 f.11r, whose locator is now verified. The earlier historical map attribution error is corrected by reusing the exact Portuguese asset.

Remaining author/organizer decisions:

- Direct visual review and an aloud rehearsal, especially source reading and student-response time. Modeled routes are not measured delivery times.
- Lisa’s entry cue and sharing with Anna remain flexible. English and the UnB background scope are settled; the former12-minute selection is superseded.
- Portuguese: author review of the workshop sequence and actual aloud pacing: keep the personal opening within 5–10 minutes, read the full indicative table, and protect the final discussion time. The personal story has been supplied; no CELPE-Bras anecdote is needed. The optional personal-video bonus is now slide 33; test actual YouTube playback and room audio before class; automated Firefox audio playback remains unresolved, while Chrome/WebKit passed. Its address stays out of public Git; prepare it in the classroom tab through **Preparar vídeo**. The author confirmed **8 December 2026** for the published cover; this does not independently reschedule the earlier class times. Confirm ingredients and peanut-allergy precautions before opening the paçoca.
- USP oral duration. Preserve the submitted November 14 manuscript's scope; incorporate only actual later Yale feedback.
- Exact Beinecke Copia identity/contents and remaining linguistic/source decisions, including physical folio collation for the Anchieta passage. The digital quotation locator is checked; it is not a new physical-copy verification.
- Replacement of tracked generated PDFs/notes/QA once requested. They remain December 1 snapshots; current Portuguese temporary exports are in `/tmp/portuguese-workshop-review-20261206/`; other December 3 review exports are in `/tmp/december-2026-brief-review/`.

The November 14 qualification manuscript and UnB reuse base were confirmed by the author. [REVIEW.md](../../REVIEW.md) consolidates decisions; the qualification preparation guide retains evidence-based answers without treating computation as historical adjudication.

## Earlier repository questions

- GitHub Pages is configured for the `gh-pages` branch root of `kiansheik/public-presentations`; HTTPS host `kiansheik.io/public-presentations/` is verified live.
- Confirm whether a tracked source-level `index.html` is wanted. The deployed landing page is currently generated as `dist/index.html`.
- Publication is explicitly authorized for Portuguese and the English historical talk. Preserve the existing UnB and ENAPOL decks; Chorus and USP qualification remain outside the published selection. No merge or organizer messages are authorized.
- Decide whether `@slidev/theme-default` should remain installed as an optional fallback theme or be removed in a later dependency cleanup.
