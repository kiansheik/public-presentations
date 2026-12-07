# Handoff · Toré QR audio · 6 December 2026

## Goal

Resolve the Toré material's QR code and embed its actual audio on the Portuguese slide.

## Files inspected

AGENTS and required wiki; Portuguese slide 28 and CSS; UnB asset README/source slide; original seven-page PDF/PPTX in Downloads; the matching chapter in both local editions of *Tupi Potiguara Kuapa*; existing build/layout checks and Slidev navigation context.

## Files changed

- `decks/yale-portuguese-2026.md`: player on 28 and source/timing notes.
- `decks/components/ToreAudio.vue`, scoped Portuguese CSS and local `portuguese/audio/tore-rorypaba.mp3`.
- `scripts/check-portuguese-audio.mjs`: real local media decoding, playback, seek, layout and navigation checks.
- [Audio provenance](../../../notes/december-2026/portuguese-tore-audio-20261206.md), presenter guide, verification, current-state, repo-map, log and this handoff.

## Commands run

```sh
swift -module-cache-path /tmp/portuguese-swift-cache /tmp/decode-tore-qr.swift /tmp/tore-book-pages/35.png
curl -L --fail --silent --show-error 'https://drive.google.com/uc?export=download&id=1AfKz5dTQfCEUiDTwtxppmhOt1PwWy88V' -o /tmp/tore-qr-audio
ffprobe -v error -show_entries format=duration,size:stream=codec_name,sample_rate,channels -of json /tmp/tore-qr-audio
node scripts/december-2026.mjs build yale-portuguese-2026
node scripts/check-december-rehearsal.mjs
node scripts/check-portuguese-audio.mjs
DECEMBER_PREVIEW_URL=http://localhost:3040 node scripts/check-december-layout.mjs /tmp/portuguese-tore-layout.json yale-portuguese-2026
git diff --check
```

Targeted filename/text searches, PDFKit page renders/text/link inspection, ZIP inspection of the original PPTX and SHA-256 checks established provenance. No screenshots of presentation slides.

## What worked

The QR is on **book PDF page 35, chapter 4**, not in the shorter presentation excerpt used in the deck. Vision decoded its exact Drive link; the public download returned `Capítulo 4.mp3`. The unchanged 1.4 MB file is now served locally. Browser and `ffprobe` agree on **113.19 seconds**.

Build and all 12 modeled routes pass. All 33 slides pass the actual-preview DOM/assets check with zero flags; the built MP3 is byte-identical to the source copy. The audio test blocks external requests and confirms metadata, real keyboard-initiated playback, seeking, pause on leaving and no automatic resume. The player fits the slide. Preview: **http://localhost:3040/28**. The full 1:53 recording is available; notes suggest a short excerpt within the current 0:50 slide allocation. No route or slide-count change.

## What failed / limits

Sandboxed Vision could not load its inference model; approved execution succeeded. Core Image returned no QR detections. The web reader could not extract the Drive page, but the direct public download returned a valid MP3. The initial seven-page PDF/PPTX had no QR, so the matching book page was used instead. Browser playback progression is verified; classroom speakers/room volume were not tested. This is the source's chapter audio, without a new claim about performers or a particular live ritual event.

## Remaining questions

Only classroom playback volume and how much of the recording to use. Preserve the local-only treatment of the unrelated personal video on slide 33. No other deck, tracked generated deliverable, merge, deployment or organizer communication was included.

## Suggested next prompt

Review the Portuguese workshop at localhost:3040, especially the Toré audio on slide 28. Read AGENTS, the required wiki and this handoff. Apply my next feedback, preserve audio provenance and the private bonus-video configuration, run the narrow checks, update documentation, commit and push this branch without merging or deploying.
