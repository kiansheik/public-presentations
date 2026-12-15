# Handoff · historical talk publication · 8 December 2026

## Goal

Publish the approved historical talk on the author's existing site and verify its actual live behavior. This authorization supersedes earlier instructions to keep this deck unpublished. Do not merge or message organizers.

## Release

- Public talk: https://kiansheik.io/public-presentations/yale-historical-linguistics-2026/
- Direct slide: https://kiansheik.io/public-presentations/yale-historical-linguistics-2026/#/23
- PDF: https://kiansheik.io/public-presentations/yale-historical-linguistics-2026/auto-gloss-yale-2026.pdf
- Content source:4144abb; PDF fallback/build checks:2c34b70; Pages commit:ab9e0a570dedb097b5119e34cb2b57a2771f81e9.
- PDF SHA-256:8100f8931011dbee3dc4157106cc965b13e3fa425e0f20098b981596be1a13fe. 42 pages, checked fonts/error text/date/credentials; final rendered review from the preceding revision retained.

## Files inspected

AGENTS and required wiki; build-all/December scripts, Makefile, Pages workflow, Vite config, existing publication handoff and README; source/runtime checks; actual .gh-pages tree and preserved published hashes.

## Files changed

Generalized the existing PDF fallback config to support SLIDEV_HISTORICAL_PDF, preserving Portuguese fallback strings. Added optional no-JavaScript/PDF-hash checks to the historical browser matrix. Updated README, required wiki, and this handoff. No slide content change.

Pages received only the new historical directory and one new landing entry. All451 previously published files remain byte-identical, verified by SHA-256. The landing has four authorized decks; Chorus and USP qualification remain excluded. Avoid the whole-tree Makefile deployment for additive releases: a one-deck build would otherwise replace existing published decks.

## Commands run

```sh
git fetch origin
git -C .gh-pages pull --ff-only origin gh-pages
SLIDEV_DECKS=yale-historical-linguistics-2026 SLIDEV_HISTORICAL_PDF=/tmp/yale-historical-review-20261208/yale-historical-linguistics-2026.pdf npm run build
PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks HISTORICAL_PDF_SHA256=8100f8931011dbee3dc4157106cc965b13e3fa425e0f20098b981596be1a13fe BROWSER_PROFILES=chrome-desktop BROWSER_REPORT=/tmp/historical-pages-local-20261208.json node scripts/check-historical-browser.mjs
git -C .gh-pages add index.html yale-historical-linguistics-2026
git -C .gh-pages commit -m "Publish Yale historical linguistics talk from 4144abb with PDF fallback"
git -C .gh-pages push origin HEAD:gh-pages
HISTORICAL_DECK_URL=https://kiansheik.io/public-presentations/yale-historical-linguistics-2026/ PLAYWRIGHT_BROWSERS_PATH=/tmp/presentations-browser-checks HISTORICAL_PDF_SHA256=8100f8931011dbee3dc4157106cc965b13e3fa425e0f20098b981596be1a13fe node scripts/check-historical-browser.mjs
curl --fail --silent --show-error https://kiansheik.io/public-presentations/yale-historical-linguistics-2026/auto-gloss-yale-2026.pdf -o /tmp/historical-published-20261208.pdf
swift -module-cache-path /tmp/presentations-swift-cache scripts/check-historical-pdf.swift /tmp/historical-published-20261208.pdf
gh api repos/kiansheik/public-presentations/pages/builds/latest
```

A Python copytree copied only dist/yale-historical-linguistics-2026 into the absent matching Pages directory, then inserted its generated li into the existing landing ul. SHA manifests checked all existing files. No deletion, force-push, or source merge.

## What worked

Local release:42 slides, zero layout/visibility/image/script/HTTP flags; reveals/reload/map/annotations/glosses/report expansion/cycle checks pass. No-JavaScript fallback displays the English PDF link, and downloaded bytes match the validated PDF hash.

## What failed

The initial Python urllib probe could not use the local CA certificate chain; the system curl/browser trust stores were used instead, without disabling certificate verification. Before publication the new URL returned404, as expected. The first live matrix completed all42 Chrome slides without display/asset errors, then the computer lost connectivity during the PDF download; Firefox timed out and WebKit/Chrome reported Internet disconnected. The first report is preserved at `/tmp/historical-pages-live-20261208.json`. A later curl recheck succeeded; fresh profile reports distinguish the completed rerun. An optional process diagnostic hit an automatic-approval timeout and was abandoned; it did not block deployment or verification.

The supplemental check found37 **pre-existing UnB image-preload404s**; all37 corresponding hashed image assets exist, the cover displays correctly, and its subtree is unchanged (`1ad82f41172b2528553abb350afdc79b72369367`). This is not a historical-release regression. The supplemental report retains these failures rather than claiming the whole site has no errors.

Firefox’s first fallback assertion ran before initial layout: the200-response DOM already contained the correct link, but immediate `isVisible()` was false. A focused probe observed the same timing and then successfully waited for visibility. Corrected the checker to assert HTTP success and wait up to15seconds for visible layout, without changing the deployed page. The earlier report is retained.

## Live deployment evidence

Pages reports **built** for `ab9e0a570dedb097b5119e34cb2b57a2771f81e9`, updated2026-12-08T13:16:49Z. Canonical live HTML hash `ce62cd678461533af6cfb2e2c19d8ae51ad5995b8a593e0334250ed61695a78c` matches the prepared release. All11 initial JS/CSS assets match; four correct deck links and both PDF links are present. The three retained covers have visible text and loaded images. No-JavaScript and deliberately aborted entry-script cases both show the usable English PDF link.

Downloaded public PDF `/tmp/historical-published-20261208.pdf`: exact expected hash,42 readable pages, correct date/credentials, embedded fonts,14 links, no export-error pages. Supplement: `/tmp/historical-live-supplement-20261208.json`.

## Final live browser results

**All42 slides pass in all four profiles**: Chrome158.0.8127.108 desktop, Firefox150.0.2 desktop, WebKit26.4 desktop, and Chrome with fonts blocked at1024×768. Zero invisible/low-contrast/overflow/broken-image flags, zero script errors, zero failed historical HTTP responses. Exact map, formal/operator order, glosses, annotation tags, three spellings, report enlargement/focus/Escape, cycle, keyboard reveals, and direct reloads pass. The no-JavaScript fallback and exact PDF download hash pass in all four profiles.

Confirmed report: `/tmp/historical-pages-live-confirmed-20261208.json`, assembled from the completed chrome/webkit/firefox-confirmed runs. Initial connection failures and the corrected early Firefox assertion remain in their separate original reports. No browser screenshots taken. No source-branch merge or organizer messages.

## Remaining questions

 No claim of every browser/OS/hardware combination; current four engine/font profiles and PDF backup are the tested scope. Signed-in Studio and external corpus interaction remain separate from slide hosting.

## Suggested next prompt

> Read AGENTS.md and docs/agent/session-handoffs/2026-12-08-historical-publication.md. Apply my feedback to the historical deck, preserving the existing public decks. Rebuild a fresh PDF if slides change, check the local release, publish only the authorized change, and rerun the live browser/PDF checks. Do not merge or message organizers.
