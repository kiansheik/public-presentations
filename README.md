# Public Presentations

## December 2026 Yale and USP presentations

The four complete December decks, PDFs, shared examples, presenter notes, classroom handouts, and qualification preparation guide are indexed in [DECEMBER_2026.md](DECEMBER_2026.md). See [SOURCE_MAP.md](SOURCE_MAP.md) for provenance and [REVIEW.md](REVIEW.md) for the remaining author decisions.

Repositório de apresentações públicas em Slidev. A ideia é manter cada apresentação como um deck editável, com textos em Markdown/HTML, estilos versionados e imagens locais em `public/assets/`.

O deck principal atual é [decks/oficina-unb.md](./decks/oficina-unb.md), uma recriação editável da oficina UnB a partir dos arquivos exportados do Google Slides. O texto continua em Markdown/HTML editável, e as imagens são assets locais extraídos do PPTX.

Também há um deck curto para ENAPOL 2026 em [decks/enapol-2026-executable-grammar.md](./decks/enapol-2026-executable-grammar.md), com assets em [public/assets/enapol-2026-executable-grammar/](./public/assets/enapol-2026-executable-grammar/). A entrada pública aparece no índice gerado como `ENAPOL 2026 — Corpus Computacional e Gramática Executável do Tupi Antigo`.

## Comandos

```bash
npm install
npm run dev:oficina-unb
npm run dev:enapol-2026
npm run build
npm run export:oficina-unb:pdf
npm run export:enapol-2026:pdf
npm run export:enapol-2026:pdf:clicks
```

`npm run dev` também abre `decks/oficina-unb.md`.

Também há atalhos no Makefile:

```bash
make help
make build
make deploy-gh-pages
```

O build usa [scripts/build-all.mjs](./scripts/build-all.mjs) e gera:

- `dist/index.html`
- `dist/oficina-unb/`
- `dist/enapol-2026-executable-grammar/`

Em GitHub Actions, o base path de cada deck usa o nome do repositório vindo de `GITHUB_REPOSITORY`, por exemplo `/public-presentations/oficina-unb/`. Para testar outro base path localmente:

```bash
SLIDEV_BASE=/nome-do-repo/ npm run build
```

## Deploy via branch `gh-pages`

O workflow de GitHub Actions roda apenas o build. A publicação fica no Makefile, que envia o conteúdo de `dist/` para uma branch `gh-pages`. No GitHub, configure Pages para publicar a partir da branch `gh-pages`, pasta `/`.

Para publicar:

```bash
make deploy-gh-pages
```

`make deploy-gh-pages` roda `npm run build`, cria ou reutiliza um worktree local em `.gh-pages`, substitui o conteúdo publicado pelo conteúdo de `dist/`, adiciona `.nojekyll`, faz commit na branch `gh-pages` com uma mensagem automática e envia a branch para `origin`. Ele preserva um arquivo `CNAME`, caso exista.

Para preparar o commit sem enviar ao remoto:

```bash
make prepare-gh-pages
make push-gh-pages
```

Variáveis úteis:

```bash
PAGES_BRANCH=gh-pages
PAGES_WORKTREE=.gh-pages
PAGES_REMOTE=origin
PAGES_MESSAGE="Deploy public presentations"
```

Exports disponíveis:

```bash
npm run export:oficina-unb:pdf
npm run export:enapol-2026:pdf
npm run export:enapol-2026:pdf:clicks
npm run export:oficina:pdf
npm run export:oficina:pptx
npm run export:oficina:png
npm run export:lingua-geral:pdf
npm run export:anchieta:pdf
```

## Estrutura

- `decks/oficina-unb.md` — deck editável da oficina UnB
- `decks/enapol-2026-executable-grammar.md` — deck ENAPOL 2026 focado em como uma linha histórica vira teste da gramática executável
- `decks/components/` — componentes Vue disponíveis para decks dentro de `decks/`
- `decks/styles/index.css` — entrada global de CSS para decks dentro de `decks/`
- `scripts/build-all.mjs` — build multi-deck para GitHub Pages
- `.github/workflows/deploy.yml` — verificação de build; publicação pela branch `gh-pages`
- `components/` — componentes Vue dos decks antigos na raiz
- `styles/oficina-unb.css` — estilo fiel ao visual do Google Slides original
- `styles/custom.css` — estilo dos decks iniciais de rascunho
- `public/assets/oficina-unb/` — imagens extraídas do PPTX da oficina
- `public/assets/enapol-2026-executable-grammar/` — placeholders e futuros screenshots do deck ENAPOL 2026
- `public/assets/shared/` — assets reutilizáveis entre apresentações

## Decks e estilos

Decks novos devem ficar em `decks/<slug>.md`. Use um `slug` curto, sem espaços, porque ele também vira a pasta de build em `dist/<slug>/` e a rota pública em `/public-presentations/<slug>/`.

Um deck com visual próprio deve ter:

- `decks/<slug>.md` com `class: <slug>` no frontmatter.
- `styles/<slug>.css` com as regras específicas do deck.
- Uma importação em `decks/styles/index.css`.
- Assets em `public/assets/<slug>/`.
- Entrada em `scripts/build-all.mjs`.
- Scripts úteis em `package.json`, por exemplo `dev:<slug>` e `export:<slug>:pdf`.

Importante: em Slidev, `<style>` dentro do Markdown é escopado por padrão. Para CSS compartilhado por vários slides do deck, use `decks/styles/index.css`; não dependa de `<style src="...">` dentro do próprio `.md`.

## Imagens

Para imagens usadas por decks em `decks/`, evite caminhos crus como `../public/assets/...` ou `/assets/...` dentro do Markdown. O Slidev/Vite pode reescrever esses caminhos de forma diferente em dev e build.

O padrão atual é usar um componente Vue que importa os assets. A oficina usa [decks/components/DeckImage.vue](./decks/components/DeckImage.vue):

```html
<DeckImage
  class="manuscript pos-doctrinas"
  image="recopilacion-1681-doctrinas.png"
  alt="Recopilación de leyes de los reynos de las Indias"
/>
```

Para um deck novo com outra pasta de imagens, crie um componente parecido ou generalize `DeckImage.vue` com cuidado. O ponto importante é que o componente deve importar os arquivos com `import.meta.glob`, não montar URLs manualmente.

## Layout da Oficina UnB

O deck `oficina-unb` segue um layout meio a meio, aproximando o PPTX original:

- texto e título na metade esquerda;
- manuscrito ou colagem na metade direita;
- variáveis `--oficina-left-*` e `--oficina-right-*` em [styles/oficina-unb.css](./styles/oficina-unb.css);
- classes de posição como `pos-doctrinas`, `pos-quechua-main` e `collage-tupi`.

Se ajustar esse deck, prefira mudar as classes/variáveis em `styles/oficina-unb.css` em vez de colocar estilos inline no Markdown.

## Adicionar decks futuros

1. Crie um novo Markdown em `decks/<slug>.md`.
2. Coloque imagens/documentos em `public/assets/<slug>/` ou `public/assets/shared/`.
3. Crie `styles/<slug>.css` se o deck tiver visual próprio.
4. Importe esse CSS em `decks/styles/index.css`.
5. Se usar imagens locais, crie ou adapte um componente em `decks/components/`.
6. Adicione o deck ao array `decks` em `scripts/build-all.mjs`.
7. Adicione scripts `dev:<slug>` e `export:<slug>:pdf` em `package.json` se forem úteis.
8. Rode `npm run build` antes de publicar.

## Publicação testada para sala de aula

O build usa rotas com `#` para abrir e recarregar slides diretamente no GitHub Pages. Para publicar apenas a oficina de português e as duas apresentações já públicas, sem incluir os outros rascunhos de dezembro:

```sh
DECEMBER_OUTPUT_DIR=/tmp/portuguese-release node scripts/december-2026.mjs pdf yale-portuguese-2026
SLIDEV_DECKS=yale-portuguese-2026,oficina-unb,enapol-2026-executable-grammar \
SLIDEV_PORTUGUESE_PDF=/tmp/portuguese-release/yale-portuguese-2026.pdf npm run build
```

No macOS, validar todas as páginas, fontes e privacidade antes do build: `swift -module-cache-path /tmp/presentations-swift-cache scripts/check-portuguese-pdf.swift /tmp/portuguese-release/yale-portuguese-2026.pdf`. O teste lê o identificador pessoal do arquivo local ignorado; nunca o copia para a saída.

O PDF é copiado para `yale-portuguese-2026/oficina-tupi-antigo.pdf`; a página inicial e a tela anterior à inicialização do aplicativo oferecem esse plano de reserva. Os exports antigos em `deliverables/` não são usados nessa publicação.

Servir `dist` sob `/public-presentations/` em um servidor estático, sem redirecionamento de SPA. Instalar Firefox e WebKit de teste com `node node_modules/playwright-core/cli.js install firefox webkit` (ou usar `PLAYWRIGHT_BROWSERS_PATH` para um diretório temporário). A matriz usa também o Chrome instalado:

```sh
PUBLISHED_DECK_URL=http://127.0.0.1:4177/public-presentations/yale-portuguese-2026/ node scripts/check-published-portuguese.mjs
PUBLISHED_DECK_URL=http://127.0.0.1:4177/public-presentations/yale-portuguese-2026/ node scripts/check-portuguese-video.mjs
```

A matriz verifica todos os slides em perfis de navegador, fontes bloqueadas, modo escuro, alto contraste e telas diferentes, além de revelações, recarga e áudio. Repetir os testes sobre o URL público após a publicação. Um alvo de compilação antigo não significa que todas as versões antigas foram executadas; registrar versões efetivamente testadas no handoff.

No slide 33, **Preparar vídeo** permite colar o link pessoal no computador da sala. Ele fica somente na aba (`sessionStorage`), não no endereço, no build público ou no PDF. O arquivo local ignorado continua disponível para desenvolvimento.

### Historical linguistics publication

The English Yale talk is published at `https://kiansheik.io/public-presentations/yale-historical-linguistics-2026/`. Its direct slide links use hashes, for example `#/23`. The landing page and initial loading screen offer `auto-gloss-yale-2026.pdf` as an offline fallback.

Build only this authorized deck using a current, checked PDF:

```sh
SLIDEV_DECKS=yale-historical-linguistics-2026 \
SLIDEV_HISTORICAL_PDF=/tmp/yale-historical-review-20261208/yale-historical-linguistics-2026.pdf npm run build
```

For an additive release, copy only the resulting historical directory and its landing-page entry into a clean, up-to-date Pages worktree. Preserve the published Portuguese, UnB, and ENAPOL files. Do not replace the entire Pages tree with this one-deck build or include the unpublished Chorus/qualification drafts.

Run `scripts/check-historical-browser.mjs` against the local release and then the public URL using `HISTORICAL_DECK_URL`. Set `HISTORICAL_PDF_SHA256` to the verified PDF hash to check the no-JavaScript fallback and downloaded bytes in each browser profile. See the December8 publication handoff for exact release identity and results.
