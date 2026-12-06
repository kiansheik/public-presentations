# Português 1300 · roteiro do apresentador

Revisão de 6 de dezembro de 2026, com a trajetória que Kian contou nesta sessão. A apresentação mantém as três turmas de 50 minutos em português: **7 de dezembro, 9h25 e 10h30 com Kevin; 14h35 com Adriana**. As instruções mais recentes do autor substituem o formato anterior de atividades em duplas e respostas programadas.

São **31 slides**, com frases curtas para acompanhar a fala. O relato completo e as fontes ficam nos comentários de apresentador. Os únicos momentos de participação preparados são a leitura livre das páginas de Anchieta e o aviso antes de abrir a paçoca; o restante da conversa acontece a critério de Kian.

## Ordem e ritmo

| Bloco | Slides | Tempo de fala/leitura modelado |
|---|---|---:|
| Abertura e palavras em inglês | 1–2 | 2:45 |
| Minha trajetória até a pesquisa | 3–17 | 13:05 |
| História, documentos e Anchieta | 18–22 | 8:00 |
| Socar, pocar, pipoca, paçoca e pamonha | 23–28 | 8:10 |
| Usos atuais, pesquisa e fechamento | 29–31 | 2:30 |
| **Total** | **31 slides** | **34:30** |

Com 2:30 para transições, ficam **13 minutos livres dentro da aula de 50 minutos**. Essa margem acomoda a leitura em voz alta, comentários espontâneos, o alimento e perguntas. Não precisa ser preenchida por mais exposição. Os tempos são estimativas de preparação, não uma gravação de ensaio.

Uma rota de 45 minutos omite os slides **4, 7 e 19**, incorporando a informação desses momentos à fala vizinha. Modela 31:50 de fala, 2:15 de transições e 10:55 de margem. Mantém a história principal, as páginas de Anchieta, todas as palavras pedidas e o aviso de alergia. O manifesto em `shared/december-2026/rehearsal-routes.json` registra as duas rotas.

A história tem vários slides, mas cada um contém um momento de menos de um minuto em média. Não ler todas as notas literalmente. A estrutura serve para mudar de imagem ou frase enquanto conta a trajetória.

## História pessoal

O relato de 6 de dezembro agora sustenta a sequência: interesse por línguas; mudança para o Brasil e vídeos de português; palavras cuja história não conseguia explicar; Tupinizando; CPB Tupi; livros e vídeos de tupi; convite de uma aluna da FFLCH para a visita ao Jaraguá; autógrafo e aulas como ouvinte; dicionário pesquisável; conjugador; convite de Finbow; seleção e mudança de formação.

Preservar as distinções na fala:

- A visita foi a uma comunidade **Mbya Guarani**. Isso não a torna falante de tupi antigo.
- Navarro escreveu o dicionário e o método; Kian construiu a interface e as ferramentas.
- O convite para a USP antecedeu o processo seletivo. Kian tinha graduação em Ciência de Dados, embora não em Letras/Linguística. Não dizer que o mestrado dispensava uma graduação.
- Os números de candidatos e aprovados foram lembrados como aproximados e não estão projetados. Não transformá-los em estatística confirmada ou regra geral de todas as universidades.
- O tradutor português–tupi foi uma motivação inicial. Não anunciar um sistema completo e validado como resultado já entregue.
- A confiança de Kian no conjugador é seu relato de experiência e das correções acumuladas, não uma porcentagem de acerto produzida nesta revisão.

A capa do *Método moderno de tupi antigo* vem do catálogo da editora; não é fotografia do exemplar autografado. Não há captura de mensagem privada nem fotografia inventada da visita.

## Palavras e fontes

O slide 2 abre com **cashew, maraca, tapir, jaguar, piranha e toucan**. As correspondências em português ajudam a reconhecer o referente; os caminhos de empréstimo ficam nas notas. *Cashew*, quando significa a parte que se come como castanha, corresponde a **castanha de caju**. As palavras chegaram ao inglês por outras línguas, não necessariamente diretamente do tupi.

Os slides 23–28 usam o dicionário de Navarro na interface Nhe'ẽnga. As formas normalizadas aparecem na explicação, e as imagens preservam a grafia da fonte. As páginas de Figueira, VLB e Castilho atestam formas históricas; as análises dos nomes portugueses dos alimentos vêm das notas do dicionário. Não afirmar que a página de VLB imprime a palavra moderna *paçoca*.

- [Verificação das palavras inglesas](portuguese-english-loans-20261206.md).
- [Definições, registros lexicais, imagens e páginas](portuguese-lexical-audit-20261206.md).
- [História e leitura de Anchieta](portuguese-history-reading-20261206.md).
- [Folha de consulta, sem exercícios](portuguese-activity-handout.md).

## Leitura de Anchieta

Slides 20–22 usam uma reprodução claramente identificada: **Anchieta (1595), fac-símile de 1876**. O primeiro mostra a abertura inteira; o seguinte amplia *Das letras*; o terceiro lê o trecho sobre pronúncia e uso. O apoio em português de hoje está separado da imagem antiga.

Deixar a turma tentar ler e comentar conforme o momento. Mostrar `lingoa/língua`, `ha/há`, `ſ/s`, `zeura/cedilha`, `algũa/alguma`, `&/e`, `vſo/uso`. A frase modernizada é um apoio, não uma transcrição diplomática. Não reduzir a observação sobre letras a uma afirmação simples de ausência do som /s/: o texto logo descreve o emprego de ç.

As imagens estão locais. O link `page_number=1` do leitor tem um problema de normalização identificado nesta revisão; não depender dele durante a aula. Não foi alterado o repositório do dicionário.

## Paçoca

Manter a embalagem fechada até o slide **27, “Contém amendoim / Peanuts”**. Conferir com o docente se é seguro abrir e distribuir, além dos ingredientes e avisos reais da embalagem. Ninguém precisa comer nem declarar uma condição publicamente. Se houver impedimento, mostrar apenas a palavra e continuar; o alimento não é necessário para entender a etimologia.

## Revisar localmente

[Apresentação](http://localhost:3040/) · [Notas do apresentador](http://localhost:3040/presenter/) · [Visão geral](http://localhost:3040/overview/).

Se o processo não estiver ativo:

```sh
npm run dev:yale-portuguese-2026 -- --port 3040
```

Os PDFs rastreados de 1 de dezembro continuam antigos. As exportações de revisão ficam em `/tmp/portuguese-review-20261206/`. As outras três apresentações não fazem parte desta revisão.
