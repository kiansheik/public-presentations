import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const fallbackRepo = "public-presentations";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] || fallbackRepo;
const baseRoot = normalizeBase(process.env.SLIDEV_BASE || `/${repository}/`);
const slidevBin = fileURLToPath(
  new URL(`../node_modules/.bin/slidev${process.platform === "win32" ? ".cmd" : ""}`, import.meta.url)
);

const allDecks = [
  ...JSON.parse(readFileSync("shared/december-2026/decks.json", "utf8")),
  {
    file: "decks/oficina-unb.md",
    slug: "oficina-unb",
    title: "Tupi Antigo: uma língua de contato no Brasil colonial",
  },
  {
    file: "decks/enapol-2026-executable-grammar.md",
    slug: "enapol-2026-executable-grammar",
    title: "ENAPOL 2026 — Corpus Computacional e Gramática Executável do Tupi Antigo",
    context: "29º ENAPOL, USP, 2026",
  },
];

// Publish selected decks without accidentally exposing unreviewed new talks.
const selected = process.env.SLIDEV_DECKS?.split(',').map(slug => slug.trim()).filter(Boolean);
if (selected?.some(slug => !allDecks.some(deck => deck.slug === slug))) throw new Error('Unknown SLIDEV_DECKS slug');
const decks = allDecks.filter(deck => !selected || selected.includes(deck.slug));

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

for (const deck of decks) {
  const outDir = resolve("dist", deck.slug);
  const base = `${baseRoot}${deck.slug}/`;
  const result = spawnSync(
    slidevBin,
    ["build", deck.file, "--out", outDir, "--base", base, "--router-mode", "hash"],
    { stdio: "inherit" }
  );

  if (result.error) {
    console.error(`Failed to run Slidev for ${deck.file}: ${result.error.message}`);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

const pdfBackups = {
  'yale-portuguese-2026': {
    source: process.env.SLIDEV_PORTUGUESE_PDF,
    filename: 'oficina-tupi-antigo.pdf',
    title: 'Oficina de tupi antigo',
    loading: 'Abrindo a apresentação. Se ela não abrir, use o PDF.',
    link: 'Abrir PDF para apresentar sem internet',
    indexLink: 'PDF para baixar e apresentar sem internet',
  },
  'yale-historical-linguistics-2026': {
    source: process.env.SLIDEV_HISTORICAL_PDF,
    filename: 'auto-gloss-yale-2026.pdf',
    title: 'Auto-gloss: Executable Linguistic Representations',
    loading: 'Opening the presentation. If it does not load, use the PDF.',
    link: 'Open PDF for offline presentation',
    indexLink: 'Download PDF for offline presentation',
  },
};

for (const deck of decks) {
  const backup = pdfBackups[deck.slug];
  if (!backup?.source) continue;
  copyFileSync(backup.source, `dist/${deck.slug}/${backup.filename}`);
  // This stays readable without JS, fonts, or a supported browser. Vue replaces
  // it when the presentation starts successfully.
  for (const name of ['index.html', '404.html']) {
    const file = `dist/${deck.slug}/${name}`;
    const fallback = `<div id="app"><main style="font:22px/1.5 Arial,sans-serif;color:#263238;background:#fff;padding:3rem;min-height:100vh"><h1>${backup.title}</h1><p>${backup.loading}</p><a style="color:#165899;text-decoration:underline" href="./${backup.filename}">${backup.link}</a></main></div>`;
    const html = readFileSync(file, 'utf8');
    if (!html.includes('<div id="app"></div>')) throw new Error(`Missing app root in ${file}`);
    writeFileSync(file, html.replace('<div id="app"></div>', fallback));
  }
}

const links = decks
  .map((deck) => {
    const context = deck.context ? `<span>${deck.context}</span>` : "";
    const pdf = pdfBackups[deck.slug];
    const backup = pdf?.source
      ? `<span><a href="./${deck.slug}/${pdf.filename}">${pdf.indexLink}</a></span>` : '';
    return `      <li><a href="./${deck.slug}/">${deck.title}</a>${context}${backup}</li>`;
  })
  .join("\n");

writeFileSync(
  "dist/index.html",
  `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Oficinas e apresentações</title>
  <style>
    :root {
      color-scheme: light;
      --red: #7a1f1f;
      --cream: #f7efe2;
      --ink: #231f20;
      --gold: #b78b3b;
    }

    body {
      font-family: system-ui, sans-serif;
      max-width: 760px;
      margin: 5rem auto;
      padding: 0 1.5rem;
      line-height: 1.5;
      background: var(--cream);
      color: var(--ink);
    }

    h1 {
      font-size: clamp(2rem, 6vw, 2.75rem);
      line-height: 1.05;
    }

    a {
      color: var(--red);
      font-weight: 750;
      text-decoration-thickness: 0.08em;
      text-underline-offset: 0.2em;
    }

    ul {
      padding-left: 1.25rem;
    }

    li {
      margin: 0.8rem 0;
      font-size: 1.15rem;
    }

    li span {
      display: block;
      color: #5f5850;
      font-size: 0.92rem;
      font-weight: 650;
    }

    .note {
      border-top: 3px solid var(--gold);
      margin-top: 2.5rem;
      padding-top: 1rem;
    }
  </style>
</head>
<body>
  <main>
    <h1>Oficinas e apresentações</h1>
    <ul>
${links}
    </ul>
    <p class="note">Apresentações HTML interativas construídas com Slidev.</p>
  </main>
</body>
</html>
`
);

function normalizeBase(value) {
  const withLeadingSlash = value.startsWith("/") ? value : `/${value}`;
  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}
