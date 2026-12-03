# Portuguese class review · 3 December 2026

This is an editorial assessment and a set of planning simulations, not a classroom trial or approval by Kevin Ennis or Adriana Bezerra da Silva. The newer Kevin correspondence was not available to this subtask. The class schedule, Portuguese 1300 label, proficiency range and assigned works remain those recorded on 1 December.

## Assessment and changes

The first draft already had a usable 50-minute structure and appropriately bounded historical claims. Its weaker points were the generic opening, the small number of objects to inspect, and activities whose projected instructions did less work than their presenter notes. Simply adding more historical exposition would make the class harder to follow.

| Before | Revision | Purpose |
|---|---|---|
| Text-only opening with three abstract promises | Anchieta opening page beside the personal introduction; the same object returns for close reading on slide 7 | Give students something to recognize before specialist context |
| Historical context as short disconnected assertions | Separate where/when from the kinds of documents and the choices of their authors | Explain what historical language study actually reads |
| Lexical answer slide repeated definitions | Reveal A/B/C answers through complete Portuguese sentences | Let the answer support further speaking practice |
| Paçoca presented as a list of facts | Compare sweet/savory ingredients and offer familiar sentence starts | Make semantic variation discussable without requiring a food tasting |
| Research process followed by an underspecified dictionary demo | Bridge from checking a word's origin to checking an analysis; ask students to locate word, meaning and example | Give a purpose to opening the tool |
| Grammatical contrast asked only what changed | Display the two situations alongside the unchanged canonical forms | Ground the final-a observation in use |
| Contemporary teaching described without an object | Show the UnB Toré page with explicit Potiguara attribution, beside a separately attributed Aracruz example | Restore the concrete source-led strength of the UnB deck |
| Open-ended questions about the assigned works | Ask for one actual image, word or scene, then supply sentence frames | Make discussion possible with limited Portuguese |

There are still **21 slides: 18 core, two optional, one reference slide**. All 21 retain speaker notes. No lexical forms in the shared example file were changed. The handout's two central activities and answer keys remain compatible.

## What was reused from UnB

Inspected the archival title treatment, the lexical block, the contemporary-community sequence, and the actual `anchieta-arte-grammatica.png`, `tore-rorypaba.jpg` and `tore-nada-sem-nos.jpg` images. The revision uses the first two; the third was inspected but not added. The dictionary image was already reused and remains an explicitly earlier interface record.

Newly added visual evidence: `public/assets/oficina-unb/tore-rorypaba.jpg`, attributed in UnB to José Romildo Araújo da Silva (Guyraakanga Potiguara), *A Língua Tupinambá nas músicas do Ritual do Toré*, “Toré Rorypaba”. The file displays the song text and Portuguese translation. It is used intact to identify a contemporary authored learning resource, not to establish a new linguistic analysis. It is **not** a photograph or artifact of the Aracruz project. The slide, note and presenter guide make the two attributions separate.

The classroom deck retains the December source audit's caution about disputed etymological decompositions instead of copying the older workshop's `paçoca` decomposition. More reuse does not mean every older claim transfers unchanged.

## Planning simulations

The following are desk-based walkthroughs using the slide instructions, explicit timing allocations and plausible questions. Times are budgets, not measured delivery speeds. No students or instructors were simulated as having endorsed the result.

### 1. Novice audience

Assumptions: students recognize some food/animal vocabulary, need “fonte”, “litoral” and “retomada” explained, and answer in short phrases. Allow four minutes beyond the 44 minutes of planned content/participation/questions for instruction and comprehension; retain two for screen changes and ending: **44 + 4 + 2 = 50 minutes**.

At slide 7, ask students to point to a familiar word before “Who wrote this?”. At slide 8, accept the letter and a word before a full sentence. At slides 13–14, point to the two uses and let students explain in Portuguese; do not require Tupi pronunciation. At slide 16, begin with “Quem fala?” or “Que lugar aparece?” and build from one scene they remember.

Conclusion: the original long interpretation prompts needed scaffolding more than additional content. The revised sentence frames and object-first order address that. If vocabulary explanations consume the whole margin before slide 15, apply the shortened reporting portions below.

### 2. Quiet room

Assumptions: no volunteers after the first open question and two pairs finish early. Keep the same 50-minute ceiling; do not treat silence as evidence that students understand or need more lecture.

Give 20–30 seconds for individual thought, then pair work. If a plenary question stalls, offer two choices and ask for a gesture. Model one sentence and let pairs adapt it. Use the written exit phrase on slide 17 to obtain a response without requiring a public contribution. The optional paçoca question does not open another round.

Conclusion: the planned interaction time can remain useful without a chain of volunteers. The presenter now has specific fallback prompts. This is a facilitation plan, not proof that every group will use the full allocation.

### 3. Five-minute late start

Assumption: room turnover delays the start, while the original ending time remains fixed. Cut one minute each from biography (3), food discussion (10), live dictionary navigation (12), grammar reporting (14), and reading reporting (16).

| Route | Exposition/demo | Participation | Questions | Margin | Total |
|---|---:|---:|---:|---:|---:|
| Full | 25 | 14 | 5 | 6 | 50 |
| Late start | 22 | 12 | 5 | 6 | 45 |

Full-route block lengths are **8 / 16 / 14 / 6 / 5 / 1** minutes. Late-start lengths are **7 / 15 / 12 / 5 / 5 / 1**. The blocks are slides 1–4, 5–10, 11–15, 16–17, slide 18 questions, then the final hand-back. The five-minute Q&A is preserved in both routes.

Conclusion: the lesson can absorb the delay without cutting the two main activities or rushing source distinctions. Optional video is excluded from the late-start route. A real rehearsal should test whether Kian's personal story fits its allocation.

## Verification

- `@slidev/parser`: 21 slides, 21 nonempty notes; slide order preserved.
- `node scripts/december-2026.mjs build yale-portuguese-2026`: passed. Build output is ignored `dist/`; log is `/tmp/portuguese-build-20261203.log`.
- Selected DOM check adapted from `scripts/check-december-layout.mjs`, on local port 3167: 21 slides, zero geometry flags, zero broken-image/raw-markup failures. Report `/tmp/portuguese-layout-20261203.json`.
- Chromium initially failed inside the macOS sandbox with a Mach-port permission error. The approved external-sandbox rerun passed. No screenshots were taken.
- `git diff --check` for these edits: passed.

No generated deliverable was edited in this subtask. These checks establish compilation and measured DOM fit, not subjective design quality, classroom effectiveness or renewed verification of external sites. The root agent owns the final shared-theme checks and stale-export labeling.

## Remaining work for the agent with conversation context

1. Read the actual latest Kevin exchanges and record only the scheduling/pedagogical decisions needed by this public repository. Reconcile proficiency, expected participation, assigned works and duration.
2. Add one real brief memory of learning Portuguese in Kian's own voice. Do not manufacture an anecdote or CELPE-Bras result.
3. Rehearse once aloud to the full-route checkpoints, then once with the five late-start cuts. Record measured durations instead of replacing estimates with unexplained confidence.
4. Review the deck at the classroom/projector size. The Toré page is for recognizing the type and authorship of material; it is not intended for reading its entire text aloud at half-slide width.
5. Follow existing decisions for optional video and food; neither is needed for the core lesson. If the assigned works were not studied, use slide 20 in place of slide 16 and spend the recovered two minutes on students' own examples.
