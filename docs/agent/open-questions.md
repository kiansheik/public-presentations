# Open Questions

## December 2026 presentations

As of December 3, the newer Lisa/Kevin/Claire conversations are still unavailable. Reconcile them before fixing speaking allocations, class activities, readings, or media. The [current handoff](session-handoffs/2026-12-03-yale-usp-revision.md) orders this work. Full-set DOM verification and direct visual acceptance remain pending; the checked-in December 1 PDF/notes/QA artifacts are stale relative to revised sources. Source/count/build checks are not an oral rehearsal or visual approval.

The November 14 qualification manuscript and UnB reuse base were confirmed by the author. Current content decisions are consolidated in [REVIEW.md](../../REVIEW.md): expected qualification speaking duration, optional video excerpts, classroom food policy, the Beinecke end-time discrepancy, exact Copia identity/contents, and unresolved linguistic analyses. These do not prevent use of the completed drafts. The qualification preparation document retains evidence-based responses rather than presenting computational output as adjudication.

## Earlier repository questions

- Confirm whether `public-presentations` is the final GitHub repository name. `scripts/build-all.mjs` uses that as the local fallback base path and `GITHUB_REPOSITORY` in Actions.
- Confirm whether a tracked source-level `index.html` is wanted. The deployed landing page is currently generated as `dist/index.html`.
- The active manifest now contains six decks. Confirm the publication scope before a future deployment; the December task requested local delivery and a commit.
- Decide whether `@slidev/theme-default` should remain installed as an optional fallback theme or be removed in a later dependency cleanup.
