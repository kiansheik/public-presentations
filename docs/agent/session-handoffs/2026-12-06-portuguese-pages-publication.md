# Portuguese workshop: Pages publication and browser reliability

## Goal

Publish the Portuguese workshop on GitHub Pages and reduce the risk of invisible text on a classroom computer. The author explicitly authorized deployment and confirmed **8 December 2026** for the cover. No merge or organizer messages. Publish Portuguese plus the already-public UnB/ENAPOL decks; preserve other December drafts outside the release.

## Files inspected / changed

Read AGENTS.md and the required wiki, previous Portuguese handoffs, build scripts, Makefile/workflow, deck manifest, presenter guide, shared styles and media/source components. Added the macOS PDF validator and corrected asynchronous production-check waits. Changed Portuguese frontmatter/date; shared font declarations; `decks/vite.config.ts`; build helpers; private-video setup and print guards; scoped setup styling; production/video check scripts; README and current wiki/guide. No other deck content changed.

## What worked

- All four bundled Charis faces now use `font-display: swap`, with explicit weight/style and existing Georgia/serif fallback. This addresses a real invisible-text loading risk, without claiming to reproduce the school's unknown browser configuration.
- Production uses hash routing, so numbered slide reloads work on a strict static server. Invalid auto-preloads of logical component image names are disabled for Portuguese; actual local images are unchanged.
- Build targets Chrome/Edge 109, Firefox 115, Safari 16 syntax/CSS. These are compilation targets, **not** minimum versions tested or promised.
- Final release PDF: 33 readable pages, cover 8 December, 33 link annotations, no personal video identifier. The committed Swift checker inspects every page for export errors, checks embedded font programs (including Type 3 glyphs), and validates private text/annotations. Rendered cover and media pages 28/33 also passed visual review. The landing page and pre-JavaScript cover link to this backup. No-JS Chrome verified the fallback and PDF signature; source enlargement/Escape also passed.
- Public bonus slide accepts the author's video link through **Preparar vídeo**, holds it in sessionStorage and loads YouTube only on deliberate play. Fresh sessions, print, public bundles and PDF expose no personal address. Stubbed lifecycle test passes; actual YouTube streaming remains unconfirmed.
- All 12 modeled rehearsal routes pass. Portuguese remains 39:00 content + 2:00 transitions + 9:00 discussion; not a timed human rehearsal.

## Browser checks before publication

Every profile visited all 33 slides at final reveal state, decoded images, checked visible text/contrast/geometry, and exercised keyboard buildup and direct reloads. External requests were blocked; there were **zero text/layout/image flags and zero failed local HTTP responses** in all nine profiles.

| Profiles | Browser | Playback result |
|---|---|---|
| Desktop, dark/reduced motion, blocked fonts at 1024×768, forced high contrast | Chrome 158.0.8127.108 | Passed |
| Older installed Chromium desktop | Chromium 140.0.7339.16 | Passed |
| Desktop | Playwright Firefox 150.0.2 | Time remained at zero; unconfirmed |
| Desktop, blocked fonts, phone dimensions | Playwright WebKit 26.4 | Initial keyboard check timed out; corrected live playback check passed |

One WebKit run reported `NotAllowedError: Permission was denied`; slides still rendered. Slidev requests a screen wake lock; the exact source of this particular permission error was not established. Do not silently count that run as error-free. Headless media tests are not speaker/hearing tests or Windows/iOS hardware tests. All-browser/all-environment success cannot be guaranteed.

Raw local reports: `/tmp/portuguese-final-{chrome,firefox,webkit}.json`. No Playwright screenshots were taken.

## Commands run

```sh
git fetch origin
DECEMBER_OUTPUT_DIR=/tmp/portuguese-release-20261207 node scripts/december-2026.mjs pdf yale-portuguese-2026
SLIDEV_DECKS=yale-portuguese-2026,oficina-unb,enapol-2026-executable-grammar SLIDEV_PORTUGUESE_PDF=/tmp/portuguese-release-20261207/yale-portuguese-2026.pdf npm run build
PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks node node_modules/playwright-core/cli.js install firefox webkit
PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks node scripts/check-published-portuguese.mjs
PUBLISHED_DECK_URL=http://127.0.0.1:4177/public-presentations/yale-portuguese-2026/ node scripts/check-portuguese-video.mjs
swift -module-cache-path /tmp/presentations-swift-cache scripts/check-portuguese-pdf.swift /tmp/portuguese-release-20261207/yale-portuguese-2026.pdf
node scripts/check-december-rehearsal.mjs
git diff --check
```

The browser matrix was run in separate profile groups with `BROWSER_PROFILES`, `BROWSER_REPORT` and `OLDER_CHROMIUM_PATH`. Static server: `python3 -m http.server 4177 --bind 127.0.0.1 --directory /tmp/presentations-pages-preview`, with a `public-presentations` symlink to `dist`. Local review: **http://127.0.0.1:4177/public-presentations/yale-portuguese-2026/**; author dev preview remains **http://localhost:3040/**.

## What failed and was corrected

A first live pass hit one transient CDN 503 and inspected some lazy slide containers before their content/images arrived. The checker now explicitly waits for the heading and complete image decoding; the final full live run has no such failures. This does not hide/retry HTTP errors within a run.

The first PDF had the right page count/date but two export-error pages from the earlier extensionless import. Page-count/privacy checks alone missed them. Regenerated after the `.ts` fix and added `scripts/check-portuguese-pdf.swift` to reject error-page exports, inspect all font programs and check privacy. **Do not use the superseded PDF hash `65a23f…`**. The corrected pages were rendered and visually inspected; the public download was replaced.

Initial tests exposed invalid image preloads (56 failed requests); disabling Portuguese `preloadImages` removed them. Bulk PDF fixed navigation falsely reported non-print mode; use the global router's print state instead. The production import requires an explicit `.ts` extension. One test overlapped a rebuilding `dist` and got a transient 404; final rendering checks used an immutable completed build. A source-enlargement test initially used the visible button text instead of its accessible label; the corrected component selector passed. The WebKit test needed a media play call rather than assuming Chrome’s native-control keyboard behavior. Corrected live playback passed there. Firefox audio remains an explicit limit, not a passed check.

## Deployment / remaining questions

Published the web build from source **68febbc** to Pages commit **ee1481c**, then replaced the PDF in **5b9c0ed** after full-page validation. Pages uses `gh-pages` root; no source-branch merge. Deployment copies tested artifacts, preserving `.git`/CNAME, with ordinary pushes.

- [Public workshop](https://kiansheik.io/public-presentations/yale-portuguese-2026/)
- [PDF backup](https://kiansheik.io/public-presentations/yale-portuguese-2026/oficina-tupi-antigo.pdf)
- Example direct slide: `https://kiansheik.io/public-presentations/yale-portuguese-2026/#/28`.

The final **live** matrix (`/tmp/portuguese-live-final.json`) visited **33 slides in all nine profiles**: zero text/layout/image flags, zero script errors and zero failed HTTP responses. Keyboard buildup and deep-link reloads pass. Playback advances in all Chrome/Chromium and WebKit profiles; Firefox 150.0.2 reports metadata but playback stays at zero in this test environment. The matrix correctly exits nonzero for that unresolved check. This is not an all-platform pass.

The public private-video setup/print/session-isolation tests pass with YouTube stubbed; actual streaming is still unverified. Public source enlargement/Escape, no-JS PDF link and the two retained decks' opening slides pass. Live Toré bytes match the unchanged source SHA-256 `966857069921034015978cc58e35dc243527ab5a262b9a055111406a8c13fb30`.

Final PDF SHA-256: `9daff0839385d8bf1dfe7363105a417da415f187aa05c5c35398d6128319e70a`. GitHub Pages reports **built** for `5b9c0edad8ac905cffbdab9e060f9e545ca3d25a`; downloading the normal public PDF URL returns this exact hash. The downloaded final file also passes the committed all-page validator.

The school's original browser version, policies and output device are unknown. Confirm actual room audio and the optional YouTube clip on site. The author confirmed the cover date, not revised times for every class. Download the PDF ahead of class; it preserves final states but has no click animation or embedded playback.

Technical references consulted: [font-display behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40font-face/font-display), [Playwright browser/media differences](https://playwright.dev/docs/browsers), [Firefox media support](https://support.mozilla.org/en-US/kb/audio-and-video-firefox).

## Suggested next prompt

Work on `codex/yale-usp-presentations-20261201`. Read AGENTS.md, required wiki and this handoff. Preserve the 8 December cover, public hash routes, font fallback, 33-slide structure, private-video session setup and PDF privacy. Review the published Portuguese workshop with my feedback. If changing slides, regenerate and test a current PDF, run the production matrix, record any real media limitations and redeploy only the authorized three-deck selection. Do not merge or message organizers.
