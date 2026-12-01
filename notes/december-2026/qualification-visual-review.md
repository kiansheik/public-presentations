# Qualification deck build and visual review

1 December 2026. Source at release to the orchestrator: `decks/usp-qualification-2026.md`, SHA-256 `c11fb318bdcf7b25c77116dca54f481171f8cba9d5f8f2fc8fd09306ee32831a`. There are 29 slides, with speaker notes on all of them. The first 23 notes total 24 minutes 55 seconds before pauses.

## Checks performed

- `slidev build decks/usp-qualification-2026.md --out /tmp/usp-qualification-deck-build --base /` passed.
- `@slidev/parser` returned 29 slides and no slide without notes. An initial inspection call omitted `await` and failed; the corrected call passed.
- `git diff --check` passed.
- The initial PDF export was blocked by sandbox restrictions on local ports. The same authorized export with sandbox escalation passed. A subsequent export during a shared-footer typo failed; the orchestrator corrected the footer and the export then passed.
- `pdftoppm -scale-to 1200 -png` rendered all 29 PDF pages. All were viewed in eight contact sheets, with each slide represented at approximately 790 × 440 pixels. The historical crops were also viewed separately before reuse.
- The first inspection identified faint/small translations inherited by `EvidenceExample`; the orchestrator corrected the shared CSS. The repeated render confirms visible translations. It also confirmed intact diacritics and source images, without clipped body text, tables, references, or slide numbers.

## Repairs and repeated inspection

- Slide 5: reduced the facsimile maximum height from 155 to 135 pixels to increase the lower margin.
- Slide 7: made the calls explicitly use `.eval()`, matching the actual demonstration.
- Slide 12: reduced the crop maximum height from 145 to 125 pixels to increase citation clearance.
- Slide 19: shortened the heading to avoid an unnecessary second line.
- Slides 18, 22 and 25: corrected manuscript section locators against the actual `.toc`.
- Notes: corrected the replay identifier to `father-address` and recorded the author's confirmation of the submitted manuscript.
- Slide 1: applied the common `cover` class. Disabled remote font provisioning with `fonts.provider: none` while retaining bundled Charis fonts.

The repeated complete PDF before the final cover-class adjustment is `/tmp/usp-qualification-review-final.pdf`, SHA-256 `f5e306dadf082f26ad02ccc027e7304086e76a3c716a22450bf17a0110dd0332`. All 29 pages of that PDF were rendered and viewed with the shared footer and translation repairs. Its PNGs and contact sheets are in `/tmp/usp-qualification-render-final/`.

The final cover was exported separately with `--range 1`, rendered at width 1200, and viewed at full image size. `/tmp/usp-qualification-cover.pdf` has SHA-256 `8c32e737a0b40af37006de1d1efc9215cf085be16657e622ec743206032cda45`. The only visual content change after the complete-PDF review is this inspected cover adjustment; the final joint export remains the orchestrator's delivery artifact.

## Remaining limitations

The paired Studio captures illustrate interface organization. Their fine UI text is not intended to be read from the back of a lecture room; the speaker points to source and analysis regions and can use a live view if prepared. The printed source crops are readable and separately cited. No new browser screenshots, live Studio acceptance test, or rehearsal with an audience is claimed.

The official programme texts consulted do not specify oral duration. The 25–30-minute route is a preparation choice, with a shorter route in the preparation document. The author confirmed the November 14 manuscript as the submitted version during this session.

## Final delivered artifact

The joint export `deliverables/december-2026/usp-qualification-2026.pdf` was checked after the final cover and local-font configuration. It has **29 pages**, SHA-256 **`71dc3ca07cc58d5844210e5307dd2ca817c122eab45e118908ef68b340c7ee01`**, and PDF metadata identifies the intended qualification presentation.

All 29 delivered pages were rendered again at width 1200 into `/tmp/usp-delivered-render/`. A decoded-RGB comparison with the previously reviewed complete export found **27 identical pages**. Only pages **1 and 7** changed: the cover treatment and code rendering after font configuration. Both were visually inspected in the delivered artifact. Pages **5, 6, 12 and 19** were additionally reinspected at full rendered width to confirm margins, visible canonical translations, citations, and table fit. No blank-page candidates were found in the render scan; the earlier full-slide visual coverage is retained for the identical pages. No additional source changes were needed.

The final staged-file check also prompted whitespace normalization: Markdown two-space hard breaks were replaced by equivalent backslash breaks. The qualification PDF was exported again, all 29 pages were rendered at width 1200, and decoded-RGB comparison found every page identical to the reviewed delivered export (`5d5f5e2fad0e723083b794a382933eb7f50695696dc004e442ad917821792ac7`). The hash above and the manifest identify the final export. All six builds and the 96-slide DOM check passed again.
