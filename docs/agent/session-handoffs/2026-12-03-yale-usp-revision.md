# Handoff · Yale/USP presentation revision · 3 December 2026

**Historical pass:** this records the earlier December 3 revision. The later [brief reconciliation](../../../notes/december-2026/CONFIRMED_BRIEF.md) and [new handoff](2026-12-03-organizer-brief-alignment.md) supersede its missing-correspondence status, old Chorus 75/50 routes, and pending Chromium check.

## Goal

Assess and improve `codex/yale-usp-presentations-20261201`, recovering the stronger style and source-led explanation of UnB, testing audience/timing scenarios, and leaving concrete next work for an agent with the newer Lisa/Kevin/Claire context. Work began at clean local/remote commit `7e34410b4c86db0fb098b3d475869feceb42fe96`.

## Start here

1. Follow `AGENTS.md` and the four required wiki files.
2. Read [the assessment](../../../notes/december-2026/ASSESSMENT-20261203.md), [DECEMBER_2026](../../../DECEMBER_2026.md), and [REVIEW](../../../REVIEW.md).
3. Read the four `notes/december-2026/review-*-20261203.md` reports and relevant presenter guides.
4. Obtain the actual newer correspondence from Kian's supplied context or an authorized connected source. It was unavailable during this pass. Do not claim it has already been incorporated.

## Files inspected

- `AGENTS.md`; `docs/agent/{index,current-state,repo-map,open-questions,log}.md`; December 1 handoff.
- Four December decks, `decks/oficina-unb.md`, relevant ENAPOL sections, shared theme/components/examples, scripts, package config, source map, decision register, and presenter/source audits.
- Reused Anchieta, Araújo, Toré, dictionary, and Chorus images. The prior `chorus.png` was inspected as an author analysis; its spell-check underlines make it unsuitable as a new polished slide image.
- Subtasks read relevant November manuscript passages, including §3.11, and author-style guidance. No sibling repo was edited.
- GitHub branch identity and PR search (no matching PR was returned); public Beinecke listing and the collaborators' published listening article. The listing still ended at 17:15 on December 3.

## Files changed

- Four `decks/*-2026.md` entries; `styles/december-2026.css`; `decks/slide-top.vue`.
- Four presenter/preparation guides; `notes/december-2026/beinecke.md`; qualification source map.
- New assessment and four dated editorial/simulation reviews in `notes/december-2026/`.
- New `shared/december-2026/rehearsal-routes.json` and `scripts/check-december-rehearsal.mjs`.
- Export helper accepts `DECEMBER_OUTPUT_DIR`; layout checker accepts a report path, checks captions/headings, waits for image decoding, and compares rendered/source counts plus notes.
- `DECEMBER_2026.md`, `SOURCE_MAP.md`, `REVIEW.md`, agent state/map/open questions/log, and this handoff.

No tracked generated artifacts were changed. No new image asset was fabricated or modified. UnB/ENAPOL deck sources, canonical linguistic examples, and sibling repositories were preserved.

## Commands run

- Targeted `rg`, parser-based title inventories, `git status`, `git log`, and selected source reads.
- `git ls-remote origin refs/heads/codex/yale-usp-presentations-20261201` verified the initial remote head.
- `npm run build` (all six decks); per-deck builds during delegated edits.
- `node scripts/check-december-rehearsal.mjs` (eight routes).
- `DECEMBER_OUTPUT_DIR=/tmp/december-2026-review npm run notes:december` (all 96 notes).
- `git diff --check`.
- Portuguese subtask's selected DOM check passed, report `/tmp/portuguese-layout-20261203.json`.
- `node scripts/check-december-layout.mjs /tmp/december-layout-20261203.json`: full check pending. Initial sandbox launch failed at Chromium's macOS MachPort permission; two automatic escalation reviews timed out. An explicit permission question was left pending.

## What worked

- Recovered UnB's slate/gold source composition without importing its entire long workshop into short talks.
- Preserved slide counts **21/29/17/29**, optional boundaries, exact evidence distinctions, all notes, and existing asset provenance.
- Replaced generic exposition with concrete source inspection, activities, a grammatical counterexample, an actual query, and case-based contribution summaries.
- Modeled **Portuguese 50/45**, **historical 45/30**, **Chorus 75/50**, **USP 30/20** routes. Preserved essential examples; made cuts explicit. Full USP model needs 28:15, so do not label it a comfortable 25-minute talk.
- Cross-review corrected missing citations, a small-image activity, double-counted Q&A margin, and an overly implicit historical analogy.

## What failed / not established

- New organizer correspondence was not accessible. The existing planning record cannot substitute for it.
- Full-set DOM verification could not launch through the sandbox; automatic approval timed out twice. This was an approval-service timeout, not a safety finding. A separate Portuguese check passed, but do not generalize that result to all decks or all later edits.
- No final PDF export or rendered-slide visual review was performed in this pass. The checked-in PDF/notes/QA records are December 1 snapshots, prominently labeled stale. Do not manually patch generated files; regenerate deliberately when requested.
- Timing simulations are allocations, not measured human rehearsal. Scholarly question simulations are not feedback or endorsement from the named people.

## Remaining questions and order of work

1. **Organizer constraints first.** Reconcile Lisa's class/library roles, prior screening and excerpts; Kevin's proficiency, readings and activity expectations; Claire's contribution duration and desired linguistic emphasis. Record a concise dated requirements summary without publishing private messages.
2. **Direct visual review.** Start local Slidev servers, let Kian inspect, and run the full no-screenshot layout command after permission. Check the new covers, Portuguese 7/12/15, historical 2/3/9/14, Chorus 3/9/12, and USP 3/10/18/20/22. Large facsimiles should support observation; source captions need not be read aloud. Do not use DOM fit as visual approval.
3. **Human rehearsal.** Measure source reading, student response, example explanation, and transitions. Revise route estimates from actual time; cut optional apparatus before cutting the linguistic argument.
4. **Source decisions.** Review Chorus normalization and speech/song translation, exact Copia shelfmark/contents, and Anchieta *viva voz* folio locator. The existing crop supports the quotation, labeled lightly modernized, but no new folio was invented. Confirm USP duration locally.
5. **Final artifacts.** Once the route and wording settle and export replacement is authorized, regenerate all four PDFs, extracted notes, layout report, and artifact hashes together. Reconcile `VERIFICATION.md` and remove stale labels only after that work passes. Until then use temporary exports.
6. **Finish the branch.** Update state/log/new handoff; commit and push this same branch. Do not deploy Pages, merge, or contact organizers unless requested.

## Suggested next prompt

> Work in `/Users/kian/code/public-presentations`. Fetch origin, safely check out `codex/yale-usp-presentations-20261201`, and fast-forward it without discarding local work. Read `AGENTS.md`, the required `docs/agent/` files, and `docs/agent/session-handoffs/2026-12-03-yale-usp-revision.md`. Then read `notes/december-2026/ASSESSMENT-20261203.md` and the four dated reviews. Use the newer Lisa, Kevin, and Claire conversations in my context as the latest requirements; distinguish confirmed requests from your assumptions and avoid publishing private correspondence. Iterate on the actual Slidev decks, keeping UnB's source-led style and my scholarly voice. Use focused subtasks and audience/timing simulations, but do not treat them as human rehearsal. Show concrete sources and worked explanations, protect the unresolved analyses, and fit each confirmed speaking allocation. Run the route checker, all-deck build, and no-screenshot DOM checks; give me local URLs for direct review. Prioritize the remaining work in the handoff, update the wiki and a new handoff, then commit and push this branch. Do not merge, deploy, or message organizers.
