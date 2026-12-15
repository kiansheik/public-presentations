# Delivery verification

## December 6 Toré audio — current

Resolved the QR on *Tupi Potiguara Kuapa*, PDF page 35, to the source's `Capítulo 4.mp3`. Added the unchanged file to local assets and a player on Portuguese slide 28. Build and all 12 routes pass; all 33 slides pass the actual-preview DOM/assets check with zero flags (`/tmp/portuguese-tore-layout.json`). The production build includes the same MP3 bytes. `scripts/check-portuguese-audio.mjs` verifies 113.19-second metadata, actual keyboard playback, seeking, automatic pause on leaving and no autoplay, with external requests blocked. Full source/byte provenance: [Toré audio](portuguese-tore-audio-20261206.md). No room-speaker check or new performer identification is claimed.

## December 6 optional listening bonus — preceding

Portuguese: **33 slides / 33 notes**, with slide 33 optional and both modeled routes unchanged. Build, all 12 route checks and the actual 3040 preview DOM check pass: 33 slides, zero geometry/image/markup flags. Report: `/tmp/portuguese-bonus-layout.json`. `node scripts/check-portuguese-video.mjs` passes deliberate-load, direct-link, stop-on-leave and reset-on-return checks with YouTube stubbed; it also scans the production bundle for the private ID and finds none. The ID exists only in ignored local configuration. Print-mode checks confirm the player and fallback link are omitted; the bonus PDF layout was visually inspected.

Actual embedded YouTube metadata loaded (the supplied clip's title and author), but the first check did not establish playing media and a retry timed out loading the frame. No successful streaming/audio check is claimed. The direct YouTube fallback is present. Public builds intentionally omit the recording link; no private video download or thumbnail is committed. See the [bonus handoff](../../docs/agent/session-handoffs/2026-12-06-portuguese-listening-bonus.md).

## December 6 workshop revision — preceding

Portuguese now has **32 slides / 32 notes**, title **Oficina de tupi antigo**. Build and all 12 route checks pass. `DECEMBER_PREVIEW_URL=http://localhost:3040` selected the actual running preview for layout and click checks. All 32 slides passed geometry/image/markup checks with external requests blocked: **zero broken images and zero external image URLs**. Report: `/tmp/portuguese-workshop-layout.json`. English reveals, all three reading panels and both full-entry/paradigm enlargements pass keyboard checks with no browser errors.

The author was right about the broken images: inspecting the original running preview returned **six images without a src**. Files had already been downloaded. A stale module glob mapping in that long-running server was the cause; fresh test servers had concealed it. Verified PID 45363 belonged only to the Portuguese preview, stopped it gracefully and restarted port 3040. No remote hotlinks remain. The check helpers now support an existing preview URL so this gap is covered.

A 32-page temporary PDF and extracted notes are in `/tmp/portuguese-workshop-review-20261206/`. PDFKit renders support visual review of the new cover, illustrated place names, author's map, full conjugation table and closing slides. No presentation screenshots were taken; the explicitly requested live dictionary screenshots preserve the complete six-row table and inline-entry context. Map metadata/history and the dictionary's pindaíba analysis received separate source checks. Timing 39:00 + transitions 2:00 + discussion 9:00 remains modeled, not an aloud rehearsal.



## December 6 Portuguese visual/reveal revision — current

**30 slides / 30 notes.** Portuguese build, all 12 route checks, and the corrected visible-slide DOM check pass: zero overflow, broken-image or raw-markup flags. Report: `/tmp/portuguese-visual-layout.json`. The new keyboard check exercises all twelve English-card steps and all three Anchieta panels, including initial hiding, reversal, page enlargement, Esc/focus and resumed navigation. No browser errors.

The old DOM check's `/print?print=true` URL is **not a print route in the installed Slidev dev server**. Hidden slides had zero bounds and were skipped. Earlier “zero geometry” claims from that path cannot establish layout correctness. The revised checker visits each numbered slide at `?clicks=999`, waits for a visible canvas and rejects zero-size measurements. Only Portuguese was rerun with this correction here.

A 30-page current PDF and notes are in `/tmp/portuguese-visual-review-20261206/`. PDFKit page renders were inspected; the initial render exposed a clipped caption on 15, now fixed. The PDF shows final reveal states; Slidev preserves buildup. Real source screenshots were explicitly requested and captured; no Playwright screenshots of presentation slides. The temporary assets do not replace tracked December 1 deliverables.

Source/copy subtasks checked photographs/licenses, full-page Anchieta readings and quarar/toponyms. The integrated text preserves dictionary uncertainty and historical spelling/normalization distinctions. These are advisory agent checks, not author approval, community approval or a measured human rehearsal. See the [current handoff](../../docs/agent/session-handoffs/2026-12-06-portuguese-visual-reveals.md).

## 6 December: Portuguese-only revision

The Portuguese deck now contains **31 slides / 31 notes**; the other deck sources are unchanged (32/17/29). Its build, all route checks and a final Portuguese-only DOM check pass with **zero geometry flags, broken images or raw-markup failures**. Report: `/tmp/portuguese-layout-20261206.json`. An initial check found two filename errors; both were corrected before the successful final check.

A current 31-page temporary PDF and extracted notes are in `/tmp/portuguese-review-20261206/`. PDFKit rendered every page; the full set was inspected in contact sheets and detailed source-reading pages checked separately. The paçoca source was enlarged after review and the final page reinspected. No Playwright screenshots of slides were taken; literal source-page screenshots were explicitly requested by the author. This is an agent visual check, not author acceptance or a human rehearsal.

Definitions and etymologies were checked in the author’s dictionary and traced to local cited page images; English loanwords were checked in reputable dictionaries. Exact paths, editions and limits are in the three `portuguese-*-20261206.md` source notes. No new corpus/grammar accuracy claim was tested. Relative documentation links, audience-text assertions (no editorial/task phrases; peanut warning present), and `git diff --check` also pass. Current preview: http://localhost:3040/. Tracked generated deliverables remain stale December 1 snapshots. See the [handoff](../../docs/agent/session-handoffs/2026-12-06-portuguese-personal-story.md).

## 3 December follow-up: organizer brief and source workflow

This section supersedes the earlier missing-correspondence and pending-layout statuses. Claire’s supplied direct emails and Kian’s planning synthesis are reconciled in [CONFIRMED_BRIEF.md](CONFIRMED_BRIEF.md). It does not convert modeled timing into a human rehearsal or optional contribution targets into confirmed allocations.

- Git fetch, safe checkout, and `pull --ff-only` completed from clean `8eb7a48`; no local work was discarded.
- Six active web builds pass. Four revised deck counts are **21 / 32 / 17 / 29**, totaling **99 slides with 99 notes**.
- All **12 route plans** pass budget, order, protected-slide, image-path, count, and note checks. They include 12/10/15/25-minute class contribution options and 5/3-minute Beinecke options, not ownership of either shared event.
- Full four-deck DOM checks pass: zero geometry flags, broken images or raw-markup failures. The checker includes captions and source/rendered count agreement. Report: `/tmp/december-layout-brief-final.json`. No Playwright screenshots were taken.
- Four temporary PDFs exported successfully to `/tmp/december-2026-brief-review/`; native PDFKit verified **21, 32, 17, 29 pages**. Notes were extracted to the same directory. This verifies export and page count, not a rendered visual review or author acceptance.
- The two-expression grammar demo passed on the current sibling engine, including nominal/vocative annotations. Report: `/tmp/december-demo-brief-20261203.json`. The larger 42-expression replay remains the dated December 1 evidence.
- A deployed `rub` lookup reached `uba` / `pai` and the exact prayer attestation with annotations. Its displayed ID `araujo_catecismo_1686:3` differs from stored record `:0004`, and it has no direct facsimile link. The talk now makes the return to separately prepared metadata/scan explicit. Report: `/tmp/december-live-lookup-20261203.json`.
- Local preview URLs on ports **3040–3043** returned HTTP 200; restart commands are in [DECEMBER_2026.md](../../DECEMBER_2026.md).
- `git diff --check` and documentation-link checks pass. Tracked generated PDFs/notes/QA remain the clearly labeled December 1 snapshots, per repository instructions.

Remaining: direct visual review and an aloud rehearsal by Kian; Lisa’s spoken language and entry cue; personal anecdotes/CELPE-Bras detail if used; media selections and room audio; USP oral duration; exact Copia identity/contents. No deployment, merge, organizer message, dissertation change, or whole-corpus validation was performed.

## Earlier verification record

1 December 2026. This record describes the delivered files, not advisor, institutional, community, or classroom approval. Exact source/PDF hashes and page counts are in [the artifact manifest](../../deliverables/december-2026/qa/manifest.json).

## Final artifacts and checks

| Deck | Slides / PDF pages | Notes | Visual inspection |
|---|---:|---:|---|
| Portuguese classes | 21 | 21 | Every page rendered and reviewed; changed pages rechecked |
| Historical linguistics | 29 | 29 | Every final page rendered at 1400 pixels and reviewed in eight contact sheets |
| Chorus discussion | 17 | 17 | Every page rendered and reviewed; changed pages rechecked |
| USP qualification | 29 | 29 | Every page rendered and reviewed; delivered changes and dense pages rechecked |

- `npm run build` passed for all six active decks, including UnB and ENAPOL. The existing deck sources were preserved.
- `node scripts/december-2026.mjs pdf` exported all four complete PDFs. Qualification was exported again after its final cover/font adjustment.
- `node scripts/december-2026.mjs notes` generated one note section per slide; the installed Slidev parser confirms 96 slides and no missing notes.
- `node scripts/check-december-layout.mjs` passed on the final sources: 96 slides, zero geometry flags, zero broken images, and zero escaped markup blocks. Its full results are in [layout.json](../../deliverables/december-2026/qa/layout.json).
- Poppler rendered all PDF pages. Visual review covered text fit, contrast, source-image use, diacritics, tables, code, citations, and optional/reference slides. [A/C report](visual-review-ac.md) and [D report](qualification-visual-review.md) retain the observations and final PDF hashes.
- Final staged `git diff --cached --check` passed after normalizing Markdown hard-break syntax and license line endings. No dependency or lockfile changes were needed.

No Playwright screenshots were taken. Chromium supplied PDF export and DOM checks; visual inspection used PDF page renderings. The DOM check is a bounds/image/markup check and does not by itself establish legibility or detect every possible overlap.

## Scientific and source verification

The author confirmed the November 14 manuscript (609 pages) as the submitted qualification version and the UnB deck as the prior Chorus base. The manuscript PDF hash is recorded in [SOURCE_MAP.md](../../SOURCE_MAP.md). The dissertation was not edited.

The live grammar replay was run from the LaTeX repository with:

```sh
python3 scripts/qualification/finbow_prayer_probe.py --label current-2026-12-01 --report /Users/kian/code/public-presentations/shared/december-2026/runtime-replay.json
```

It passed 42 specified output checks and five structural/annotation comparisons. The saved report contains the actual imported-file hashes and annotations. The separate command `python3 scripts/december-demo.py --output shared/december-2026/demo-output.json` reproduced the two displayed father forms. This checks computation, not independent historical correctness. The 160-pair manuscript inventory remains a separate dated object.

The orchestrator read the relevant Bowern 2015 and 2016 publications; exact sections, links, and limits are in [sources-historical.md](sources-historical.md). An inaccessible related paper was not treated as read. The Chorus audit inspected the 1620 Relación f. 59r and 1619 Tragicomedia ff. 10r–10v, preserving their differing readings. Exact Beinecke Copia contents remain unverified. The qualification source audit checked the programme-specific rules but found no prescribed oral duration.

## Review dispositions

The original [editorial](review-historical.md) and [scientific](review-scientific.md) reports are retained. Their draft slide numbers predate the added historical-deck inventory slide.

| Finding | Delivered correction |
|---|---|
| B-R01 / BS02 | Added the full Finbow 2022 reference and distinguished its UnB provenance from the manuscript's Finbow 2025 citation. |
| B-R02 | Changed the comparison title to “Two printed versions of the prayer opening.” |
| B-R03 | Added Bowern 2016 §4.2 to the source-data discussion. |
| BS01 | Distinguished currently implemented generation from broader future controlled-generation experiments and evaluation. |
| BS03 | Standardized Ranta's article title as “Grammatical Framework.” |
| Suggested empirical baseline | Added the dated 160-pair inventory, with location gaps and no coverage percentage. Core timing is now about 44 minutes. |
| Suggested extra Ave Maria segmentation | Kept the orienting phrase gloss and explicit category/participant uncertainty; deeper segmentation is available in the manuscript and optional discussion. No new adjudication was invented. |
| AV01 | Overrode inherited translation styling with dark, full-sized text; rechecked affected PDFs. |
| CV01 | Added a literal close crop of the 1619 chorus for C8; retained wider page context in optional material. |
| A19 caption | Explicitly marked the lesson date as unverified. |
| D layout and source locators | Increased lower margins on slides 5/12, shortened slide 19's heading, made `.eval()` explicit, and corrected manuscript section locators. |

The final B review found no visible clipping, contrast, glyph, or source-image failure. UI overview images illustrate organization; small interface text is not assigned as collective reading. The two source openings have separate labels, and close-reading text is supplied at slide size. The core argument proceeds from a source passage through nominal/vocative and patient examples to structural alternatives, evaluation, and methodological discussion.

## Failures corrected and limits

Initial local browser launches were blocked by macOS sandbox port/Chromium restrictions; the authorized escalated exports and DOM check passed. An early shared-footer property typo prevented rendering and was corrected before final export. The checker was corrected to use Slidev's print query, require nonzero slides, and disregard only its expected wake-lock permission warning. Initial pale translation styling and the small Chorus spread were repaired and reinspected. A missing `await` in an exploratory parser call was corrected; the final parser check passed. The first staged diff check identified Markdown hard-break spaces, one CSS trailing space, and the copied license's CRLF endings. These were normalized without changing text or layout. After regeneration, all 29 qualification pages were pixel-identical to the reviewed export; all six builds and the full DOM check passed again.

PDFs are usable offline, with public media links for optional playback. No live video playback, room-audio check, classroom food approval, full corpus refresh, new Studio acceptance test, timed human rehearsal, deployment, or repository push is claimed. Remaining decisions and research questions are in [REVIEW.md](../../REVIEW.md); the preparation guide supplies rehearsal routes and 14 committee questions with evidence-based responses.

## Portuguese Pages release · 2026-12-06

Published with the author-confirmed 8 December cover. Live 33-slide rendering passes across nine Chrome/Chromium/Firefox/WebKit profiles, including failed font requests, high contrast, dark/reduced motion and phone/projector dimensions: zero text/layout/image/script/HTTP flags. Chrome/WebKit playback passes; Firefox playback remains unresolved. Public video session lifecycle passes with YouTube stubbed. Final PDF has 33 readable pages, embedded fonts, 33 links and no private recording ID; media pages were visually checked after correcting the initial export. See [publication handoff](../../docs/agent/session-handoffs/2026-12-06-portuguese-pages-publication.md) for commits, commands, hashes and limits.
