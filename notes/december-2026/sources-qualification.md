# Proveniência da apresentação de qualificação

Preparação em 1º de dezembro de 2026. Este arquivo distingue o relatório acadêmico, as fontes que ele analisa, o código executado e as verificações desta apresentação. O manuscrito não foi modificado.

## Arquivo acadêmico utilizado

- Fonte: `../latex/doctoral-qualification/qualification.tex`, que inclui os capítulos na ordem problema, contexto histórico, oração, fontes, modelo, desenvolvimento, casos, comparação teórica, Studio, avaliação e programa.
- PDF: `../latex/build/qualification/qualification.pdf`, 609 páginas, SHA-256 `407ca82693ef0172da0adb45405e2c8697656afab45c4c5bfb76336a16013598`.
- Data na capa: 14 de novembro de 2026. A identidade coincide com o registro local da entrega e da revisão consultiva final. **O autor confirmou em 1º de dezembro que este é o arquivo submetido para a qualificação.** Não se afirma verificação administrativa independente.
- Base de voz: `../latex/AUTHOR_STYLE.md`. Aplica-se principalmente a definição imediata de termos, exemplos completos antes do formalismo, atribuição próxima e preservação de limites específicos.
- Revisão consultada: `../latex/docs/qualification/revision2/author-review-20261114/final-finbow-review/REVIEW.md`, com nove observações. É uma leitura informada pelos comentários de Finbow, feita por agente; não é parecer do orientador.
- Questões abertas: `../latex/docs/agent/open-questions.md`. Os oito itens parciais foram mantidos no documento de preparação.

## Mapa de reutilização por slide

| Slides | Base imediata | Reutilização e limite |
|---|---|---|
| 1–2 | `chapters/abstracts.tex`, `01-problem.tex` | Problema e objetivos atuais; não recuperados da qualificação de mestrado |
| 3 | `12-background.tex` | Distinções históricas e autoridade contemporânea; sem mapa territorial novo |
| 4 | `02-sources.tex`, §§4.1–4.3; `08-programme.tex`, §11.1 | Mesmo compromisso de análise para 1618 e 1686; censo independente ainda por fazer |
| 5–8 | `11-prayer.tex`, §§3.1–3.6; `04-framework.tex` | Fonte, normalização, contraste vocativo, código e invocação completa |
| 9 | `11-prayer.tex`, §§3.4 e 3.11; `01-problem.tex` | Composição interna e significado lexical de *moeté*; categoria e restrições não generalizadas |
| 10 | `11-prayer.tex`, §3.11; `04-framework.tex` | Consulta da nominalização de paciente em `imoetepyramo` e `serekomemûãmbyramo`; recuperação de análises atribuídas, não descoberta ou validação automática |
| 11 | `06-workflow.tex`; imagens `studio-source.png`, `studio-tree-detail.png` | Capturas reais já presentes no relatório; não nova avaliação da interface |
| 12 | `10-development.tex`, §6.4; `assets/publication/araujo-meme-virtues.png` | Comparação controlada de uma regra; sem resolver categoria ou semântica de *memẽ* |
| 13, 17, 24 | `05-cases.tex`, §§7.4–7.10 | Dois domínios de participantes; proposta verbal executada e alternativa nominal mantida |
| 14, 29 | `03-related.tex` | Comparações de literatura selecionadas; não genealogia inventada de influências |
| 15–16, 26 | `07-evaluation.tex` | Denominador de 160 pares e limites separados de execução, fonte e julgamento |
| 18 | `12-background.tex`, `07-evaluation.tex`, `08-programme.tex` | Recursos, materiais e relações documentadas, sem ganho educacional medido |
| 19–21, 27 | `08-programme.tex` | Cronograma, risco de capacidade e formação acadêmica preservados |
| 22–23 | `01-problem.tex`, `10-development.tex`, `03-related.tex`, `08-programme.tex` | Síntese e perguntas decorrentes dos casos, sem prometer conclusão das lacunas |
| 25 | `03-related.tex`, §8.3.1 | Alternativa nominal para *toréangaturam* explicitamente não implementada |
| 28 | `references.bib` | Identidade das fontes; inclusão direta de Araújo 1618 nos slides |

## Formas, traduções e glosas

As formas normalizadas provêm do relatório e dos seus exemplos executáveis. As glosas legíveis representam a análise defendida/discutida no relatório, não cópias diplomáticas. O componente compartilhado `EvidenceExample` conserva o contraste plural em `shared/december-2026/examples.json`.

- **Oré rúb** é a leitura diplomática curta de Araújo 1686, p. 1. O recorte da impressão foi aberto e inspecionado nesta preparação; o grande O inicial e a sequência seguinte estão visíveis.
- **oré ruba** é comparação nominal gerada; **oré rub** é a invocação normalizada. Não se atribui a primeira como leitura da mesma passagem.
- **oré rub ybakype tekoar imoetepyramo nde rera toîkó** segue a ordem da fonte adotada no relatório. *tecoár* em Araújo e *tocoár* em Bettendorff não são tratados como variantes ortográficas equivalentes; o relatório propõe erro de impressão na segunda leitura.
- A tradução convencional do Pai-Nosso é distinguida das paráfrases analíticas de cada parte. *Residente no céu* não afirma uma estrutura relativa igual à portuguesa.
- A Ave Maria no slide 13 contém omissões marcadas. O slide 24 fornece a sequência normalizada completa a partir de *Santa Maria*, não a oração desde seu início. A tradução portuguesa é explicativa desta apresentação, não tradução histórica atribuída a Araújo.
- **mba'e'u memẽ ka'u** é o fragmento normalizado do experimento registrado; o recorte da virtude, Araújo p. 7, foi aberto e inspecionado nesta preparação. As ocorrências de *memẽ* ainda exigem comparação semântica e categorial.
- **toréangaturam** tem interpretação contextual “que sejamos dignos” no relatório. A alternativa nominal do suplemento é uma especificação a implementar.

O registro `shared/december-2026/runtime-replay.json`, produzido pela orquestração em 1º de dezembro, reproduz 42 exemplos delimitados. Seus casos `father-nominal` e `father-address` correspondem à demonstração do slide 7. A repetição do cálculo não é nova colação histórica nem validação de todos os registros do corpus.

## Fontes primárias e descrições citadas

- **Anchieta, José de. 1595.** *Arte de grammatica da lingoa mais usada na costa do Brasil*. Coimbra, Antonio de Mariz. Cap. IV, ff. 8r–8v; o recto é identificado no relatório como numerado 9. [Exemplar digital BBM-USP](https://digital.bbm.usp.br/handle/bbm/4674). As localizações e leituras foram recuperadas do capítulo 3 e da comparação filológica já registrada no manuscrito; esta preparação não recolacionou o volume inteiro.
- **Araújo, António de. 1618.** *Catecismo na lingoa brasilica, no qual se contem a summa da doctrina christã*. Lisboa, Pedro Crasbeeck. [BNP](https://purl.pt/22940). Edição distinta da revisão de 1686. A entrada já existe no `.bib`; sua ausência nas referências impressas do relatório é observação FF01, mantida como questão do manuscrito.
- **Araújo, António de. 1686.** *Catecismo brasilico da doutrina Christãa. Com o Ceremonial dos Sacramentos, & mais actos Parochiaes*. 2.ª impressão, revista por Bertholameu de Leam. Lisboa, Miguel Deslandes. [BNP RES-246-P](https://purl.pt/14250). Passagens usadas: pp. 1, 2, 3 e 7. P. impressa 1 = página física 37 no exemplar do relatório.
- **Bettendorff, João Felipe. 1800.** *Compendio da Doutrina Christãa na lingua portugueza, e brasilica*. Reimpressão, edição de José Mariano da Conceição Vellozo. Lisboa, Officina de Simão Thaddeo Ferreira. P. 2 para a invocação. [Registro BBM-USP da impressão](https://digital.bbm.usp.br/handle/bbm/4892). O arquivo de trabalho do relatório vem da Biblioteca Digital Curt Nimuendajú; não se afirma identidade binária entre os exemplares.
- **Navarro, Eduardo de Almeida. 2013.** *Dicionário de tupi antigo. A língua indígena clássica do Brasil*. São Paulo, Global. Entradas *uba*, *moeté*, *memẽ* e *angaturama*, conforme transcrição e análise local do projeto. A consulta à transcrição não constitui colação independente de todas as citações históricas do dicionário.
- **Gerardi, Fabrício Ferraz. 2023.** *A Role and Reference Grammar Description of Tupinambá*. Tübingen Library Publishing. [DOI](https://doi.org/10.15496/publikation-83610). Referências de apoio no manuscrito: pp. 104–106 para a análise possessiva e p. 112 para classes relacionais. Não se afirma que o formalismo do projeto implemente integralmente RRG.
- **Finbow, Thomas. 2025.** “A Sociophilological Account of the Formation and Evolution of the Term Língua Geral, with Emphasis on Amazonia.” *Cadernos de Linguística* 6(1), e806. [Artigo](https://cadernos.abralin.org/index.php/cadernos/article/view/806). Pp. 7–9 e 12–17, conforme as leituras e citações já integradas ao capítulo 2 do relatório.

## Comparações teóricas

As sínteses da apresentação seguem o capítulo 8 do relatório e suas localizações. Não se apresentam como nova revisão exaustiva dessas obras.

- **Ranta, Aarne. 2004.** “Grammatical Framework.” *Journal of Functional Programming* 14(2), 145–189. [Texto do autor](https://www.cse.chalmers.se/~aarne/articles/gf-jfp.pdf), §§2.1–2.4, 5.1 e 5.6; a paginação desse manuscrito difere da publicação. [DOI](https://doi.org/10.1017/S0956796803004738).
- **Mel’čuk, Igor. 2009.** “Dependency in natural language.” Em Alain Polguère e Igor Mel’čuk (orgs.), *Dependency in Linguistic Description*, 1–110. John Benjamins. Pp. 10–15 e 58–59. [DOI](https://doi.org/10.1075/slcs.111.03mel).
- **Haspelmath, Martin. 2010.** “Comparative concepts and descriptive categories in cross-linguistic studies.” *Language* 86(3), 663–687. Pp. 663–667 e 674. [DOI](https://doi.org/10.1353/lan.2010.0021).
- **Bender, Emily M.; Sumukh Ghodke; Timothy Baldwin; Rebecca Dridan. 2012.** “From Database to Treebank: On Enhancing Hypertext Grammars with Grammar Engineering and Treebank Search.” Em Sebastian Nordhoff (org.), *Electronic Grammaticography*, 179–206. Pp. 181–185 e 201–202. [Texto](https://hdl.handle.net/10125/4535).
- **Maxwell, Mike. 2012.** “Electronic Grammars and Reproducible Research.” Em Sebastian Nordhoff (org.), *Electronic Grammaticography*, 207–234. Pp. 210–212, 219 e 228. [Texto](https://hdl.handle.net/10125/4536).

## Regras da qualificação

Foram abertas e lidas em 1º de dezembro de 2026 a [Resolução CoPGr 8404](https://leginf.usp.br/resolucoes/resolucao-copgr-no-8404-de-20-de-abril-de-2023/) e a [página de alunos regulares do Programa de Linguística](https://linguistica.fflch.usp.br/pos/aluno-regular). Os textos consultados não fixam o tempo da exposição oral. O deck usa 25–30 minutos como hipótese de ensaio e mantém um percurso de 20 minutos. A confirmação local permanece necessária, sem suspender a produção da apresentação.

## Arquivos lidos e verificações

Foram lidos `SOURCE_MAP.md`, a orientação do repositório, o estilo do autor, os capítulos citados acima, as entradas bibliográficas correspondentes, o relatório consultivo final e as questões abertas. Foram visualizados os dois recortes de Araújo reutilizados. A fonte Markdown contém 29 slides e notas de apresentação em todos eles; os 23 tempos do núcleo somam 24 minutos e 55 segundos. A compilação e a revisão visual final são registradas pela orquestração na entrega conjunta.

Não houve alteração do manuscrito, de fontes históricas ou de bibliografia LaTeX; não foram enviados pedidos aos organizadores ou à secretaria.
