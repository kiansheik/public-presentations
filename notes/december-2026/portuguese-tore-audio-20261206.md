# Toré audio · QR provenance · 6 December 2026

The existing `tore-rorypaba.jpg` came from the seven-page presentation *A Língua Tupinambá nas músicas do Ritual do Toré*. That presentation has no QR code. The corresponding full page in **Tupi Potiguara Kuapa**, chapter 4, **PDF page 35**, does have the QR at the top right. The page's text matches the excerpt already on slide 28.

- Local source: `/Users/kian/Downloads/TUPI_POTIGUARA_KUAPA_TPK_2024.pdf` (158 pages).
- PDF SHA-256: `ea4693722179ef5d2713376ed2019852cdf836c451249df740a851e13e438e9d`.
- Exact QR payload, decoded with macOS Vision: <https://drive.google.com/file/d/1AfKz5dTQfCEUiDTwtxppmhOt1PwWy88V/view?usp=sharing>.
- Public download resolved to **`Capítulo 4.mp3`**, `audio/mpeg`, 1,397,587 bytes. Download used `https://drive.google.com/uc?export=download&id=1AfKz5dTQfCEUiDTwtxppmhOt1PwWy88V`.
- Unmodified local copy: `public/assets/december-2026/portuguese/audio/tore-rorypaba.mp3`.
- Audio SHA-256: `966857069921034015978cc58e35dc243527ab5a262b9a055111406a8c13fb30`.
- `ffprobe` and browser agree: **113.19 seconds (1:53)**, MP3, 44.1 kHz, stereo.

The slide labels this as the chapter audio and retains the source material's Guyraakanga Potiguara attribution. The link establishes the book-to-recording relationship, not a separate identification of every speaker/performer or a field-recording event. No new license, authorship, or community endorsement is asserted. The file is included at the author's request for this classroom presentation, without editing or transcoding.

`ToreAudio.vue` imports the asset through Vite so dev and built paths both work. Native controls use manual playback, support seeking, and pause when leaving the slide. The original Drive link remains available and is retained in print mode; the audio control itself is omitted from print. There is no external playback dependency once the deck assets are loaded.

The existing 0:50 speaking allocation can include a 20–30-second excerpt. The complete recording is available; playing it all adds time that must come from discussion. No required route or slide count changed.
