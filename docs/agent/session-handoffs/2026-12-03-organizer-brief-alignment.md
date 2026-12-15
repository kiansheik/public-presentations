# Handoff · organizer brief alignment · 3 December 2026

## Goal

Refine the four actual Yale/USP decks against the newly supplied organizer context, retaining UnB's source-led style, Kian's scholarly voice and the submitted qualification scope. Complete the preceding handoff's feasible priorities, run delivery checks, provide local previews, and commit/push `codex/yale-usp-presentations-20261201`. Do not merge, deploy or contact organizers.

Work began at clean `8eb7a48`. Fetch, safe checkout and `pull --ff-only` succeeded without discarding work. This handoff supersedes the earlier December 3 handoff's missing-context, Chorus 75/50-route and pending full-DOM statuses.

## Current requirements and conclusions

Read [CONFIRMED_BRIEF.md](../../../notes/december-2026/CONFIRMED_BRIEF.md) first. It separates Claire's direct emails from Kian's attached planning synthesis; original Lisa/Kevin correspondence was not supplied independently. No private correspondence is reproduced in the repo.

- **Portuguese:** three 50-minute classes on December 7, in Portuguese, using one reusable workshop. Complete-sentence discovery precedes the loanword reveal. Personal learning, source reading, paçoca and student response remain central. Do not invent a CELPE-Bras result or anecdote.
- **Research:** December 8, **9:30**, **37 Hillhouse G-08**, about **45 minutes plus discussion**. The later direct announcement overrides the synthesis's 9:25. The department-wide audience needs corpus/documentation context before executable formalism. There are now **32 slides: 21 timed, references, 10 backups**; full route models 42 minutes plus 3 reserve.
- **Chorus:** December 8, 14:35–15:50, HQ 129, shared with Anna More. The 75-minute class does not establish Kian's allocation. Use the 17-slide bank selectively, beginning with slide 4's printed page. Prepare 12 minutes including a question and hand-back; 10-minute fallback, 15/25 only if useful or invited. Spoken language/entry cue remain open.
- **Beinecke:** supplied plan is December 8, **16:00–17:30, Room 38/39**. It controls over the older public 17:15 listing. Prepare 5/3-minute contributions; these are targets, not confirmed exclusive slots. Reuse Chorus, with no fifth deck.
- **USP:** December 16, Portuguese; oral duration remains unconfirmed. The full route models **28:15**, so label it a 30-minute preparation route, not a comfortable 25-minute talk. A 20-minute cut is available. Capture actual Yale feedback after the events without inventing feedback or expanding the submitted project.

The historical walkthrough uses stored record `araujo_catecismo_1686:0004`, printed page 1 / scan 37. Searchable surfaces derive from authored expressions; they are not a complete independent diplomatic transcription. The deployed explorer displays this attestation as `araujo_catecismo_1686:3`, with annotations but no direct facsimile link. The talk therefore returns separately to the prepared record and scan. Optional Studio screenshots show a different example, unit `0067`, page 5 / scan 41, and are labeled accordingly.

## Files inspected

- `AGENTS.md`, required wiki files, previous December 3 handoff and assessment; the supplied attachment and direct Claire messages.
- Four December deck sources, targeted UnB/ENAPOL source sections, theme/components, manifests/routes, canonical examples, package config and verification scripts.
- Presenter/preparation guides, classroom handouts, source audits, review files, `DECEMBER_2026.md`, `SOURCE_MAP.md` and `REVIEW.md`.
- Relevant sibling manuscript/grammar/corpus records and explorer implementation, including the actual Araújo prayer record and Studio screenshot identity. No sibling checkout was edited.
- Anchieta digital text around `<pre id="8">` and the existing `melhor.png` crop; Yale public story/event and attempted Copia catalogue searches; deployed corpus lookup.

## Files changed

- All four December deck Markdown files. Most research changes restructure the core narrative and move specialist examples to backups; USP receives only a presenter-note boundary for later feedback.
- Portuguese presenter/activity handout; historical guide; Chorus presenter/reading handout and Beinecke notes; qualification preparation; historical and Chorus source audits.
- New `CONFIRMED_BRIEF.md` and three `review-*-brief-20261203.md` reports, with focused audience and interruption simulations.
- `shared/december-2026/{decks,rehearsal-routes}.json`; route checker's closing guidance.
- Entry point, source map, decisions and verification; historical-pass notices on the preceding assessment/handoff; agent current state, map, open questions, log and this handoff.

No tracked generated PDFs/notes/QA, original UnB/ENAPOL decks, image assets, canonical forms, dependency files or sibling repositories were changed.

## Commands run

```sh
git fetch origin
git checkout codex/yale-usp-presentations-20261201
git pull --ff-only origin codex/yale-usp-presentations-20261201
node scripts/check-december-rehearsal.mjs
npm run build
node scripts/check-december-layout.mjs /tmp/december-layout-brief-final.json
DECEMBER_OUTPUT_DIR=/tmp/december-2026-brief-review node scripts/december-2026.mjs notes
DECEMBER_OUTPUT_DIR=/tmp/december-2026-brief-review node scripts/december-2026.mjs pdf
python3 scripts/december-demo.py --output /tmp/december-demo-brief-20261203.json
git diff --check
```

Also ran targeted `rg`/source reads, Slidev parser inventories, native Swift/PDFKit page-count checks, relative documentation-link checks, HTTP checks of the previews and a no-screenshot Playwright deployed-lookup check. Final build log: `/tmp/december-build-brief-final.log`; PDF log: `/tmp/december-pdf-brief-final.log`; lookup report: `/tmp/december-live-lookup-20261203.json`. Commit/push use only the requested existing branch.

## What worked

- All **six active builds** passed after the final slide edit.
- All **12 modeled routes** passed arithmetic, slide order, protected evidence, image-path, count and note checks. Full/short/interruption and absent-media cases are documented in the three brief-review reports. Simulated questions are advisory exercises, not feedback from the named organizers.
- All **99 slides / 99 notes** passed full DOM checks: **21 / 32 / 17 / 29**, zero geometry flags, broken images or raw-markup failures. No Playwright screenshots were taken.
- Four current temporary PDFs exported successfully; PDFKit verified **21 / 32 / 17 / 29 pages**. Matching notes are extracted in the same temporary directory. Export/page count and DOM bounds do not establish rendered visual quality.
- Fresh two-expression grammar demo passed for `oré ruba` / `oré rub`, including annotations. The larger 42-expression replay remains dated December 1; it was not rerun in this session.
- A deployed `rub` lookup reached the `uba` / `pai` entry and exact prayer attestation. Checking the actual UI exposed the ID/scan-link distinction, which is now explicit in the talk. This was one workflow check, not whole-site acceptance.
- Source and teaching explanations are fuller without forcing all optional material into the allotted time. Technical references and historical context remain available for questions.

## What failed or remains unverified

- Copia catalogue searches produced no verified item record; direct Yale Library search was unavailable. Exact shelfmark/contents remain open. No claim that this particular copy contains the lyrics was added.
- The Anchieta quotation matches the local digital text/crop, with digital locator `emerson_arte_anchieta.html#8`. Physical folio collation was not established; do not turn that digital locator into a newly verified physical folio.
- No human timed rehearsal, final direct visual acceptance, chosen-clip playback or room-audio check occurred. The earlier Chromium restriction did not block this session's authorized full checks.
- Tracked `deliverables/december-2026/` artifacts remain **stale December 1 snapshots** under the generated-file instruction. Current exports are temporary; no manual editing of generated files.

## Local review

These processes were started and returned HTTP 200. They must remain running; restart instructions are in [DECEMBER_2026.md](../../../DECEMBER_2026.md).

| Deck | Preview |
|---|---|
| Portuguese | <http://localhost:3040/> |
| Research | <http://localhost:3041/> |
| Chorus, printed-source entry | <http://localhost:3042/4> |
| USP | <http://localhost:3043/> |

Use `/presenter/` for notes and `/overview/` for slide overview. Current rehearsal PDFs/notes are in `/tmp/december-2026-brief-review/`; copy them elsewhere if needed before temporary storage is cleaned.

## Remaining questions and next priorities

1. Kian reviews the local decks: Portuguese slides 7–10 and tool activity; research slides 4–14 and closing questions; Chorus source entry and lyric comparison; USP dense query/evaluation slides. Change specific observations, not the established scholarly scope.
2. Measure an aloud rehearsal, including source reading, student answers and transitions. Adjust routes from actual times; apply prepared cuts before rushing evidence. Protect Claire's 45-minute allocation and shared-class hand-back.
3. Confirm Lisa's spoken language/entry cue, any real personal anecdote/CELPE-Bras detail, selected optional excerpts and USP oral duration. Verify Copia identity from an actual item record or organizer-supplied evidence.
4. Recheck the public lookup shortly before delivery; retain the local record/scan and PDF fallback. Do not equate displayed explorer IDs with ground-truth record IDs.
5. When replacement of tracked release artifacts is requested, regenerate PDFs, notes, layout report and manifest hashes together; perform rendered visual review and update stale labels only after verification. Until then keep review exports outside tracked deliverables.

## Suggested next prompt

> Work in `/Users/kian/code/public-presentations`. Fetch origin, safely check out `codex/yale-usp-presentations-20261201`, and pull with `--ff-only` without discarding local work. Read `AGENTS.md`, its required wiki files, `docs/agent/session-handoffs/2026-12-03-organizer-brief-alignment.md`, `notes/december-2026/CONFIRMED_BRIEF.md`, and the three `review-*-brief-20261203.md` reports. Use my visual feedback, actual rehearsal timings and any newly supplied organizer instructions to refine the actual decks. Preserve UnB's source-led style, my scholarly voice, source/analysis distinctions and the submitted qualification scope. Keep Claire's confirmed 45-minute talk and the shared-class contribution separate; do not invent an allocation, anecdote or future feedback. Resolve the handoff's remaining decisions where evidence is supplied. Run route/build/no-screenshot DOM checks, provide local preview URLs, update the wiki and a new handoff, then commit and push this branch. Keep tracked generated artifacts unchanged unless I explicitly request their replacement. Do not merge, deploy or message organizers.
