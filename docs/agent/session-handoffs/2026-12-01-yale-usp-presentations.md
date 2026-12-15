# Yale and USP presentations, 1 December 2026

## Goal

Produce, verify, and commit four complete presentation drafts for Yale on December 7–8 and USP qualification on December 16, sharing the existing Slidev architecture. Provide sources, PDFs, notes, activities, provenance, a concise decision register, and qualification preparation. The author confirmed the November 14 manuscript and the UnB reuse base during the session.

## Files inspected

- Repository agent instructions, build scripts, package/lockfile, active UnB and ENAPOL decks, styles, assets, notes, and relevant UnB git history.
- LaTeX agent instructions and AUTHOR_STYLE; November 14 doctoral source/PDF, bibliography, chapters, source assets, current Finbow feedback and advisory review, unresolved-question records, and earlier personal history.
- `nhe-enga` grammar modules; `oldtupicorpus` corpus/tokenizer/source infrastructure; Studio README and manuscript screenshots. Exact checkout/runtime identities are in SOURCE_MAP and the replay JSON.
- Local Chorus project documents and 1619/1620 scans; relevant Bowern publications; public Yale/project/media pages; Portuguese dictionary entries; USP programme rules. Detailed audit files retain links, locators, and reading limits.

## Files changed

- Four `decks/*-2026.md` entry points, shared theme/components/footer/assets/fonts/examples/bibliography, and four-deck manifest.
- Build integration, PDF/notes helper, small grammar demonstration, and DOM checker; package scripts and root README.
- `deliverables/december-2026/` PDFs, extracted notes, layout results, and artifact manifest.
- DECEMBER_2026.md, SOURCE_MAP.md, REVIEW.md, all `notes/december-2026/` guides/audits/reviews, and agent documentation.

The working branch is `codex/yale-usp-presentations-20261201`. No existing deck source or dissertation source was changed. The LaTeX worktree already had a deleted `artifacts/qualification/doctoral-qualification.pdf`; that unrelated deletion was preserved.

## Commands run

- Targeted `rg`, file reads, `git status`, `git log`, and `git show` for inventory and prior material.
- `python3 scripts/qualification/finbow_prayer_probe.py --label current-2026-12-01 --report /Users/kian/code/public-presentations/shared/december-2026/runtime-replay.json` from the LaTeX checkout.
- `python3 scripts/december-demo.py --output shared/december-2026/demo-output.json` from this repository.
- `npm run build`; individual Slidev builds during integration.
- `node scripts/december-2026.mjs pdf`, followed by a final qualification-only export after its cover adjustment; `node scripts/december-2026.mjs notes`.
- Installed `@slidev/parser` checks; `node scripts/check-december-layout.mjs`; `pdfinfo`; `pdftoppm` all-page rendering; image inspection and decoded-pixel comparisons for final changed pages; SHA-256 hashing.
- `git diff --check`, final status inspection, staging, and commit of the completed delivery. No push or deployment.

## What worked

All six active web builds passed. All four PDFs exported; the 21/29/17/29 slides total 96, with notes throughout. Every PDF page was rendered and visually reviewed. The final DOM check reported zero geometry or image/markup failures. Source comparisons, exact generated examples, and remaining scientific difficulties are visible in the decks. Two independent advisory checks of the historical deck produced concrete corrections recorded in VERIFICATION.md. All requested guides and qualification questions are complete.

## What failed

Initial sandbox restrictions blocked local Chromium/ports; authorized escalated runs succeeded. A footer config-property typo, initial pale inherited translation style, and undersized Chorus source spread were corrected and rechecked. Exploratory parser/print-route calls were corrected before final validation. An inaccessible related publication was not cited as read. Full details and scope limits are in [VERIFICATION.md](../../../notes/december-2026/VERIFICATION.md).

## Remaining questions

Consult [REVIEW.md](../../../REVIEW.md). In particular, do not infer exact Copia contents, a musical score, human approval, corpus coverage, community adoption, or programme-mandated speaking time from this work. The 42-case execution is separate from the 160-pair submitted inventory. The additional 1618/study workload remains unmeasured. Optional media playback and food distribution require the practical checks specified in the presenter guides.

## Suggested next prompt

“Open the four December PDFs and rehearse the core routes with me. Start with the USP qualification, preserve the submitted manuscript's uncertainty, and revise only the presentation passages where my spoken explanation or the committee's expected timing needs adjustment. Regenerate the affected PDF/notes and update its verification record.”
