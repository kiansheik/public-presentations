# Visual review of the Portuguese and Chorus decks

1 December 2026. Independent review of the PDF exports produced at approximately 11:37 local host time. All 21 Portuguese pages and all 17 Chorus pages were rendered with Poppler at 1400 pixels on the long side and inspected individually with `view_image`, including references and optional slides. Temporary renderings are in `/tmp/december-review-ac/`. These are PDF page renders, not Playwright screenshots.

## Initial findings, resolved in the final export

| ID | Slide | Observation | Proposed repair |
|---|---|---|---|
| AV01 | A13 | The shared example's Portuguese translations remain pale beige and much smaller than the surrounding body text. “meu pai” and “meu pai!” are difficult to read against the cream background. Other text has appropriate contrast. | Apply sufficient selector specificity to the translation color and font size, e.g. `.slidev-layout.dec26 .example .translation` with dark ink and 27px text. Re-export and inspect the actual PDF. |
| CV01 | C8 | The two-page 1619 spread is too small for the audience to inspect the key `marangatu` reading. The typed comparison is readable, but the image does not yet support close reading at slide size. | Replace the core image with a close crop of the chorus on f. 10r, preserving its context and citation. Retain a full spread in optional source material if useful. |

## Minor editorial correction

A19's source caption says “Data e título descritivo conforme o relatório de doutorado.” The notes correctly state that the date is unverified. Change the projected caption to “Data não verificada; título descritivo” so the visible wording has the same precision. This is not a layout defect.

## Coverage and observations

- **A1–A12, A14–A21:** individually inspected. No clipped body text, accidental overlaps, broken diacritics, or missing images. Tables and activity prompts are comfortably legible. The A7 historical heading supports the word-recognition task. A12's screenshot is an interface illustration; its small verbete text is not suitable for collective reading, but the key headword/meaning is printed at full size beside it and the notes explicitly direct the presenter to the live enlarged entry or that fallback. Do not require the audience to read the whole screenshot.
- **A13:** source, Tupi forms, and discussion prompt fit; translation contrast is the outstanding defect above.
- **C1–C7, C9–C17:** individually inspected. No clipping, overlaps, broken combining marks, or missing assets. The 1620 parallel text on C4 is large enough to inspect its headings, repeated forms, and line arrangement. C5–C7 preserve large original-language examples with readable English support. C6 is full but remains within the canvas. C16 shows the continuation and new Latin heading at a useful size for observing page arrangement; close philological reading beyond those features belongs in the source scan. C17 references fit without reducing the main type to unreadable size.
- **C8:** typed forms and explanation fit; only the facsimile crop needs revision.
- The intended grouping remains clear: A ends its core at slide 18; C ends its core at slide 14. Later activities and comparisons are explicitly optional.
- The installed Slidev parser and extracted-notes files retain one speaker note per slide, including every optional/reference slide. No export has silently replaced notes with slide text.

## Commands and scope

`pdftoppm -scale-to 1400 -png deliverables/december-2026/yale-portuguese-2026.pdf /tmp/december-review-ac/a`

`pdftoppm -scale-to 1400 -png deliverables/december-2026/yale-chorus-2026.pdf /tmp/december-review-ac/c`

The complete Markdown decks, their notes, and extracted notes were also inspected. This report concerns rendering and presentation usability; the source-specific research findings remain in the separate source notes. It is not a claim of classroom testing, playback verification, institutional approval, or advisor approval.

## Final recheck

The revised PDFs were rendered again in full with the same Poppler settings. A13, A19, C8, both covers, and their page-number footers received fresh individual visual inspection. AV01 is resolved: the two Portuguese translations are dark, full-sized, and fit with the source and question. CV01 is resolved: the new f. 10r close crop makes the compared word inspectable while preserving the chorus heading, neighboring lines, and folio signature. A19 now explicitly says the date is unverified.

Decoded RGB comparison against the earlier inspected renderings found that 19 of 21 A page bodies and 14 of 17 C page bodies are exactly identical above y=740 in the 1400×787 renderings. The excluded bottom 47 pixels contain the new page numbers. All changed body pages received fresh inspection: A13 and A19; C6, C7, and C8. C6–C7's minor code-font rendering changes do not cause clipping or loss of legibility. A21 and C16 were also reopened to check the bottom content and footer spacing. PDF text extraction confirms the correct page number on every A and C page. The final numbered footers inspected do not collide with body content.

| Final file | Pages | SHA-256 |
|---|---|---|
| `deliverables/december-2026/yale-portuguese-2026.pdf` | 21 | `0db22a7f4555e7e309b4a80e30bf0a299e88063115bf870c1578e10149c0c4c7` |
| `deliverables/december-2026/yale-chorus-2026.pdf` | 17 | `f1625bce9402980a5f0ca25b04b8e03524905444dbdaeb9e4715d0d998e64065` |

No unresolved clipping, contrast, glyph, or core source-legibility defect was observed within this review's scope. The existing A12 and optional C16 image-use limits described above still apply; they are not intended as full-page collective reading exercises. Media playback, food policy, scholarly decisions, and exact source-identity questions remain separate from this visual result. No deck, shared component, stylesheet, or asset was edited by this reviewer during the visual-review pass.
