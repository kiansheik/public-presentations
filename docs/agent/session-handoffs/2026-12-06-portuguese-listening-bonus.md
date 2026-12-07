# Handoff · optional Portuguese listening bonus · 6 December 2026

## Goal

Add a final bonus slide for the author's personal conversation with Cotinha near Cambuí: embedded portrait video and a few learning points. Preserve the workshop and the author's preference to keep the recording personal.

## Result

Slide **33**, after the existing closing, has a portrait player beside prompts about the R retroflexo, pronouns/verb forms, and documenting everyday speech. The contact with Língua Geral is explicitly a hypothesis. The main 50/45-minute routes still end at 32; use the bonus within remaining discussion time. All 33 slides have notes.

The unlisted video ID is configured only in ignored **`decks/.env.local`**, using **`VITE_WORKSHOP_VIDEO_ID`**. It must not be copied into Git, public notes, a screenshot, thumbnail or a public build. Print mode also omits the recording link. The local preview is already configured on this computer. On another computer, obtain the ID from the author's supplied message and configure it locally. The Vue component only reads this value in development; the checked production output contains no ID. It displays a neutral classroom-recording placeholder in production.

The player loads only after **Assistir à conversa** is clicked. The YouTube play control then starts playback. **Abrir no YouTube** offers a direct fallback. Leaving the slide removes the iframe; returning resets it. Public Git receives the generic component, slide and documentation only.

Personal notes retain the chance meeting, hospitality and continued friendship briefly. The notes describe variable agreement rather than lack of conjugation, do not infer identity from appearance, and do not treat one clip as proof of Tupi origin. References are in the slide comment: Oliveira et al. (2021), Brandão and Vieira (2012), SEAB-PR and NIST. Using the author's specified mineiro unit, **9 × 48,400 = 435,600 m² = 43.56 ha ≈ 107.64 acres**, rounded to 108 for speech.

## Files inspected

`AGENTS.md`, required wiki, current Portuguese slide/CSS and presenter guide, route manifest, build/layout/click scripts, local Slidev context/environment implementation, and the presentation skill's template/style guidance. Consulted the supplied video endpoint, primary linguistic articles, and official measurement references.

## Files changed

- Portuguese deck and scoped CSS; route expected count 33 (timed routes unchanged).
- New `decks/components/PrivateWorkshopVideo.vue` and `scripts/check-portuguese-video.mjs`; `.gitignore` excludes local environment files.
- `DECEMBER_2026.md`, Portuguese presenter guide, verification, current-state/repo-map/open-questions/log and this handoff.
- Ignored local `decks/.env.local` supplies the classroom-only ID; never stage it.

## Commands run

```sh
node scripts/december-2026.mjs build yale-portuguese-2026
node scripts/check-december-rehearsal.mjs
DECEMBER_PREVIEW_URL=http://localhost:3040 node scripts/check-december-layout.mjs /tmp/portuguese-bonus-layout.json yale-portuguese-2026
node scripts/check-portuguese-video.mjs
git check-ignore decks/.env.local
node_modules/.bin/slidev export decks/yale-portuguese-2026.md --range 33 --per-slide --format pdf --output /tmp/portuguese-bonus-33.pdf --timeout 60000 --wait 500
swift -module-cache-path /tmp/portuguese-swift-cache /tmp/render-portuguese-review.swift /tmp/portuguese-bonus-33.pdf /tmp/portuguese-bonus-review
git diff --check
```

An untracked `/tmp/check-cotinha-playback.mjs` attempted actual network playback without screenshots. Generic lifecycle checks stub YouTube deliberately and do not prove streaming.

## What worked

- Build, all 12 routes, 33-slide DOM/assets: zero geometry, broken-image, external-image or raw-markup failures.
- Local video button, correct iframe/fallback destination, portrait size, removal on leaving and reset on return pass.
- Production output scanned for the actual private ID: absent. Local configuration is Git-ignored; print mode omits the fallback link and player.
- The actual YouTube embed returned the supplied clip's title/author metadata. No download/rehosting was attempted.
- Temporary PDF exported and the bonus layout visually inspected. No tracked generated artifacts or other decks edited.

## What failed / remaining questions

The web reader could not extract the supplied Shorts page. The real embedded player loaded metadata on one attempt but did not reach confirmed playback; a retry timed out loading the iframe. **Streaming and room audio remain to be checked in the author's browser.** Internet is required; the direct YouTube fallback is available. No utterance-level transcription or phonetic analysis of this recording was completed; prompts follow the author's observations and invite listening.

No merge, deployment, organizer messages, or public personal-video address. Existing local preview: **http://localhost:3040/33**.

## Suggested next prompt

Read AGENTS.md, the required wiki and this handoff. Review Portuguese bonus slide 33 with my feedback and verify actual playback/audio in my browser. Keep the recording ID only in ignored local configuration and out of public Git/builds. Preserve the main workshop timing. Update the wiki/handoff, commit and push this branch; do not merge, deploy, message organizers or change other decks.
