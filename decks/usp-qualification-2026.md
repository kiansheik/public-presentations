---
theme: default
title: "Auto-gloss · Qualificação de doutorado"
info: "Representações linguísticas executáveis e uma implementação do tupi antigo. USP, 16 de dezembro de 2026."
layout: default
class: dec26
defaults:
  class: dec26
aspectRatio: 16/9
canvasWidth: 1200
colorSchema: light
fonts:
  sans: Charis
  serif: Charis
  provider: none
drawings:
  persist: false
transition: none
---

<div class="editorial-cover">
<div class="cover-copy">
<p class="kicker">USP · Qualificação de doutorado · 16 dezembro 2026</p>

# Auto-gloss

<p class="subtitle">Representações linguísticas executáveis</p>

Uma implementação do tupi antigo e um programa de análise do corpus histórico

**Kian Arad Sheik**\
Orientador · Prof. Dr. Thomas Daniel Finbow
</div>
<figure class="cover-art">
<SharedImage image="facsimile-1686-title.png" alt="Folha de rosto do Catecismo brasilico de Araújo, segunda impressão, Lisboa, 1686" />
<figcaption>Araújo, 1686 · Biblioteca Nacional de Portugal</figcaption>
</figure>
</div>

<!--
Q01 · 0:30 · Essencial.
Apresento uma pesquisa de descrição gramatical do tupi antigo. A representação executável torna as decisões de análise explícitas e permite examinar suas consequências em outras passagens.
Esta apresentação acompanha o relatório de 14 de novembro de 2026, confirmado pelo autor em 1º de dezembro como a versão submetida.
-->

---

<p class="kicker">Problema e objetivo</p>

# O que uma análise precisa explicar?

<div class="cols">
<div>

### Uma relação de posse

<p class="large">oré ruba</p>

“nosso pai”

</div>
<div>

### A invocação na oração

<p class="large">oré rub</p>

“Pai nosso!”

</div>
</div>

<p class="takeaway">Relacionar a leitura da fonte, a construção gramatical e a forma que ela produz.</p>

<p class="source">Comparação nominal construída e invocação normalizada. Araújo (1686), p. 1; relatório, caps. 1 e 3.</p>

<!--
Q02 · 1:00 · Essencial.
Começar pronunciando e traduzindo as duas expressões. Ambas mantêm a relação de posse; a diferença final precisa ser explicada pelo padrão morfológico e pelo uso. A comparação nominal à esquerda é construída. A invocação à direita remete à oração que veremos na página. Não pedir à banca que aprenda as glosas antes de reconhecer o problema.
Uma transcrição ou tradução não registra, por si só, como a expressão foi analisada. Quero ligar a leitura da fonte a uma proposta gramatical suficientemente explícita para calcular uma forma, anotações e estrutura. Quando duas propostas dão a mesma forma, o problema passa a ser encontrar evidência que as diferencie.
O objetivo principal é desenvolver uma gramática executável por meio da análise de um corpus histórico com fontes localizáveis. A descrição linguística, o modelo de representação e o procedimento de revisão são contribuições relacionadas, mas precisam de evidências próprias.
-->

---

<p class="kicker">Delimitação histórica</p>

# O tupi antigo como objeto documental

<div class="archive-layout">
<div>

Variedades próximas da família tupi-guarani, documentadas principalmente nos séculos XVI e XVII.

**Gramáticas e vocabulários** descrevem e organizam a língua.

**Catecismos, cartas e outros textos** permitem examinar construções em contexto.

O nome de trabalho reúne documentos; sua análise deve conservar variação, gênero e autoria.

</div>
<figure class="archive-figure">
<DeckImage image="anchieta-arte-grammatica.png" alt="Folha de rosto da Arte de grammatica da lingva mais usada na costa do Brasil, Anchieta, 1595" />
<figcaption>“lingva mais vsada na costa do Brasil”<br>Anchieta, 1595 · <em>Arte de grammatica</em></figcaption>
</figure>
</div>

<p class="source">Relatório, cap. 2; Anchieta (1595), abertura.</p>

<!--
Q03 · 0:55 · Abreviável.
Tupi antigo é a designação histórica de trabalho para variedades relacionadas. Não estou tratando todos os povos indígenas nem todas as línguas tupi-guarani como uma só língua. Também não identifico diretamente o tupi antigo com o nheengatu atual.
A documentação foi produzida em relações coloniais desiguais. Isso afeta gênero, seleção lexical, tradução e os contextos que podemos recuperar. A existência de fontes missionárias não elimina a agência indígena nem autoriza apresentar esses documentos como transcrições neutras da fala.
Apontar o nome que aparece na folha de rosto de Anchieta, retomando a abertura documental da oficina UnB. A expressão é uma designação histórica situada, não uma afirmação moderna de uniformidade de toda a costa. O nheengatu tem uma história posterior própria; os projetos atuais Potĩguara, Tupinambá e Tupinakyîa têm decisões comunitárias específicas.
Fonte de base: capítulo 2 do relatório; referências ali reunidas. Não apresentar esta frase de localização como mapa de territórios contemporâneos.
-->

---

<p class="kicker">Corpus do doutorado</p>

# O corpus das duas edições de Araújo

| Araújo 1618 | Araújo 1686 |
|---|---|
| Primeira edição, Lisboa | Segunda impressão, revista por Bertholameu de Leam |
| Inventário e transcrição independentes | Edição inicial de trabalho, pela legibilidade do exemplar |
| Cotejo e análise de cada unidade | Auto-gloss de cada unidade textual em tupi |

Uma análise transferida entre edições deve ser **conferida, revista ou substituída**. Unidades sem correspondência exigem análise própria.

<p class="source">Araújo (1618), BNP, purl.pt/22940; Araújo (1686), BNP RES-246-P, purl.pt/14250; relatório, §§4.1–4.3 e 11.1.</p>

<!--
Q04 · 1:10 · Essencial.
O corpus mínimo do doutorado é o material em tupi das duas edições. Não é apenas o Pai-Nosso, nem apenas as primeiras páginas, nem uma edição completa acompanhada de uma amostra da outra.
Comecei por 1686 porque o exemplar digital era mais fácil de ler. Esse é um motivo prático, não uma superioridade linguística da edição posterior. O aviso Aos Religiosos relata mudanças de palavras, grafia e frases; é preciso examinar o efeito de cada diferença.
Uma unidade pode ser enunciado, entrada de lista ou parte gramaticalmente coerente de uma passagem, sempre conservando contexto e localização. O censo de unidades ainda não está completo. O corpus histórico mais amplo constitui o programa de longo prazo.
-->

---

<p class="kicker">Fonte, leitura e análise</p>

# O que se conserva em cada passagem

<SharedImage image="araujo-invocation-crop.png" alt="Abertura do Pai-Nosso em Araújo 1686, página impressa 1" style="max-height:135px; width:100%; object-fit:contain" />

| Camada | Exemplo |
|---|---|
| Transcrição da fonte | **Oré rúb** |
| Forma normalizada | **oré rub** |
| Segmentação proposta | **oré=r-ub** · 1PL.EXCL.NA=R-pai [VOC] |
| Interpretação no contexto | **Pai nosso!** |

<p class="source">Araújo (1686), p. impressa 1, PDF físico 37 no exemplar de trabalho; relatório, §4.4.</p>

<!--
Q05 · 1:20 · Essencial.
Ler primeiro a pequena expressão e sua interpretação. A imagem preserva a impressão; a normalização reduz a inicial maiúscula e segue outra convenção para o acento. Retirar o acento de rúb não retira uma sílaba. A distinção morfológica entre ruba e rub é outra questão.
Na glosa, 1PL.EXCL indica a primeira pessoa do plural que exclui o interlocutor; NA é a série não ativa, aqui usada para o possuidor; R identifica a análise do prefixo relacional; VOC registra a função vocativa sem postular um segmento adicional. O sinal de igual é a fronteira clítica provisória; o hífen marca fronteiras morfológicas propostas.
A tradução convencional ajuda a reconhecer o contexto, mas não determina sozinha a estrutura. Fonte, normalização e análise podem ser revistas separadamente.
-->

---

<p class="kicker">Primeiro caso · posse e vocativo</p>

# A relação de posse permanece; a realização muda

<EvidenceExample example="father" lang="pt" />

**-a** marca a forma referencial neste padrão. A leitura vocativa depende do contexto da oração.

Anchieta distingue classes. A regra não é apagar a última vogal de qualquer nome.

<!--
Q06 · 1:15 · Essencial.
O primeiro exemplo é uma comparação nominal construída; não é a sequência impressa na oração. O segundo corresponde à leitura normalizada da invocação. O contraste singular documentado por Anchieta é xérúba/xérúb, com alternativa xérúp; abá, com acento final, permanece igual no vocativo. O programa calcula a comparação plural mostrada aqui.
REF, na apresentação completa, significa referencial. A ausência de -a no vocativo deste padrão não exige postular um sufixo zero. Uma cadeia como oré rub também admite leitura predicativa fora do contexto da oração. Por isso, começo com uma relação e um uso especificados, em vez de inferir uma análise única da grafia resultante.
-->

---

<p class="kicker">Auto-gloss</p>

# A proposta gramatical pode ser executada

```python
we_ex = Pronoun("1ppe", "we (exclusive)")
father = Noun("uba", definition="(t); father")

(we_ex * father).eval()        # oré ruba
(we_ex * father).voc().eval()  # oré rub
```

`*` combina as unidades. Neste caso, estabelece posse.\
`.voc()` seleciona o uso vocativo.

Uma **auto-gloss** calcula a forma e suas anotações a partir das decisões do analista.

<p class="source">Pydicate, exemplo do relatório, §3.2. As saídas são resultados da análise especificada.</p>

<!--
Q07 · 1:05 · Abreviável se Q06 for explicado integralmente.
As duas primeiras linhas declaram unidades; as duas últimas constroem expressões. Antes dessas declarações, o exemplo completo importa from pydicate.lang.tupilang import * e from pydicate.lang.tupilang.pos import *. Não se trata de multiplicação aritmética. O sentido da composição depende das unidades e da construção.
O nome father é uma variável; uba é a forma aceita pelo construtor, não uma afirmação de que toda a cadeia seja raiz invariável. A análise distingue a raiz -ub, a realização inicial e a terminação referencial.
Auto-gloss denomina a repetibilidade da operação. A análise é formulada por uma pessoa e precisa de justificação linguística. A implementação não descobre automaticamente a interpretação histórica correta.
Os dois resultados também constam da execução local de 1º de dezembro em shared/december-2026/runtime-replay.json, casos father-nominal e father-address. Isso verifica a reprodução computacional delimitada, não a validação histórica do corpus.
-->

---

<p class="kicker">Uma expressão completa</p>

# A invocação preserva relações diferentes

<p class="large">oré rub ybakype tekoar imoetepyramo nde rera toîkó</p>

| Parte da análise | Interpretação |
|---|---|
| oré=r-ub | Pai nosso! |
| ybak-y-pe t-eko-ar | residente no céu! |
| i-mo-ete-pyr-amo | como algo honrado / santificado |
| nde=r-er-a t-o-îkó | que o teu nome seja |

“Pai nosso, que estás nos céus, santificado seja o teu nome.”

<p class="source">Leitura normalizada e análise do relatório, §3.6. Araújo (1686), p. 1; comparação com Bettendorff (1800), p. 2.</p>

<!--
Q08 · 1:35 · Essencial.
Ler a linha inteira antes da tabela. A tradução final é a tradução convencional da invocação; as interpretações da tabela explicitam a proposta gramatical e não substituem uma tradução independente de cada documento.
Os dois vocativos são separados dos argumentos da predicação final. O nome é o sujeito de toîkó; a expressão translativa atribui o estado de ser honrado. O locativo modifica a expressão do residente. O inglês who art e o português que estás não provam uma oração relativa idêntica à dessas línguas.
O exemplo segue Araújo tecoár, normalizado tekoar. Bettendorff 1800 traz tocoár, tratado no relatório como provável erro de impressão, não como simples mudança ortográfica. Ambas as passagens colocam o nome antes do verbo.
Glosas completas no suplemento de preparação: 1PL.EXCL.NA=R-pai [VOC]; céu-LINK-LOC ABS-viver-AG.NMLZ [VOC]; R2-CAUS-verdadeiro-PAT.NMLZ-TRSL; 2SG.NA=R-nome-REF HORT-3.A-ser. Não confundir a glosa analítica legível com os rótulos exportados pelo programa.
-->

---

<p class="kicker">Segundo caso · composição e significado</p>

# A estrutura interna não esgota o sentido lexical

<p class="large">moeté → imoetepyra → imoetepyramo</p>

**mo-eté** conserva a composição proposta de causativo e base “verdadeiro”.\
**moeté** tem o significado lexical “honrar”.

**i-mo-ete-pyr-amo** acrescenta nominalização de paciente e relação translativa.

Uma consulta pode procurar o item lexical, sua estrutura interna ou a nominalização mais ampla.

<p class="source">Araújo (1686), p. 1; Navarro (2013), s.v. moeté; relatório, §§3.4 e 3.11.</p>

<!--
Q09 · 1:10 · Abreviável.
A decomposição proposta não autoriza traduzir o item apenas como fazer verdadeiro. O significado lexicalizado honrar deve permanecer associado ao todo. A representação permite conservar esse todo e seus componentes, quando a análise morfológica é sustentada.
O resultado científico é separar significado lexical, derivação e função da expressão maior. A reprodução de imoetepyramo não decide sozinha a análise de i nem todas as restrições de nominalização. A distribuição das bases e as combinações possíveis continuam sendo trabalho empírico.
Não apresentar toda nominalização de paciente como passiva nem o rótulo nominalizador como prova de categoria. O contraste com outras análises consta do relatório.
-->

---

<p class="kicker">Modelo de representação</p>

# Procurar uma construção além da grafia

**Nominalização de paciente** na análise armazenada

| Forma recuperada | Interpretação na passagem |
|---|---|
| **imoetepyramo** | como honrado |
| **serekomemûãmbyramo** | como maltratado |

Buscar apenas as letras **pyr** deixaria de recuperar a segunda forma.

<p class="takeaway">A consulta recupera a relação gramatical proposta e devolve a passagem para conferência.</p>

<p class="source">Relatório, §3.11, consulta sobre os 160 registros preservados no apêndice. Araújo, unidade 0031 para <em>serekomemûãmbyramo</em>.</p>

<!--
Q10 · 1:05 · Essencial.
Retomar imoetepyramo da invocação antes de ler a segunda forma. A consulta do relatório procura o rótulo implementado da nominalização de paciente; por isso recupera realizações com pyr e mbyr, inclusive dentro de expressões maiores. As paráfrases traduzem a interpretação discutida no relatório e não são citações de uma tradução histórica.
A operação é útil para a descrição porque permite voltar às passagens que foram reunidas por uma hipótese gramatical. A consulta reúne as análises armazenadas; não descobre nem confirma sozinha a categoria dos itens. Uma revisão da análise pode mudar tanto os resultados quanto as contagens.
O relatório registra 22 ocorrências do rótulo em 16 passagens, dentro do recorte de 160 registros. Não confundir ocorrências, passagens e formas distintas. Esses números pertencem ao recorte publicado no relatório; não houve uma nova consulta integral nesta preparação.
Se perguntarem pelo modelo, explicar que ele conserva identidade lexical, composição, construção e realização contextual. Uma árvore é uma projeção dessas relações, não prova sintática. O capítulo 5 trata da especificação; a comparação com Mel’čuk (2009), pp. 10–15 e 58–59, distingue dependências que não devem ser fundidas em uma árvore única.
-->

---

<p class="kicker">Ambiente de análise</p>

# A fonte e a estrutura permanecem consultáveis

<div class="cols">
<SharedImage image="studio-source.png" alt="Captura do Pydicate Studio com acesso à fonte" style="max-height:335px; object-fit:contain" />
<SharedImage image="studio-tree-detail.png" alt="Detalhe de uma estrutura de análise no Pydicate Studio" style="max-height:335px; object-fit:contain" />
</div>

Localizar a passagem · inspecionar a proposta · comparar o resultado · registrar uma revisão

<p class="source">Pydicate Studio · capturas do relatório de 14 nov. 2026, cap. 9.</p>

<!--
Q11 · 0:55 · Abreviável.
Mostrar primeiro onde está a fonte e depois uma parte da estrutura. O sistema permite reunir operações que antes exigiam consultar arquivos separados. A captura basta para a exposição; não depender de uma demonstração online durante o exame.
Conservar a distinção entre existência de uma operação, facilidade de uso e ganho de tempo. O relatório documenta funções e exemplos. Não há estudo de produtividade dos colaboradores nem mensuração de concordância entre analistas.
-->

---

<p class="kicker">Uma revisão que afeta uma regra compartilhada</p>

# A posição de memẽ exige uma condição explícita

<SharedImage image="araujo-meme-virtues.png" alt="Passagem sobre a virtude correspondente à gula em Araújo 1686, página 7" style="max-height:125px; width:100%; object-fit:contain" />

| Condição anterior | Condição revista |
|---|---|
| mba'e'u ka'u **memẽ** | mba'e'u **memẽ** ka'u |

A mesma análise passa a produzir outra ordem. Os controles com **abé** e **bé** conservam seus resultados.

A interpretação conectiva de **memẽ** permanece em investigação.

<p class="source">Araújo (1686), p. 7; relatório, §6.4, unidade 0103. Experimento registrado com duas condições de implementação.</p>

<!--
Q12 · 1:25 · Essencial.
O fragmento normalizado envolve comer e beber cauim. Sob a análise armazenada de dois membros, a regra antiga colocava todo coordenador lexical no final. A regra revista coloca memẽ antes do último membro e conserva a ordem dos outros coordenadores.
Essa é uma comparação controlada registrada no relatório, não a alegação de que uma versão histórica inteira foi reproduzida hoje. O ponto é a consequência de alterar uma regra comum sem alterar a expressão.
Há duas ocorrências na mesma página, uma codificada como conjunção e outra como advérbio. Elas motivaram o desenvolvimento; não constituem teste independente. A glosa lexical registrada também não equivale automaticamente a e. A próxima análise deve comparar os contextos completos, a interpretação e o alcance antes de generalizar a coordenação para três membros.
-->

---

<p class="kicker">Terceiro caso · relações entre orações</p>

# Quais participantes devem ser comparados?

**Santa Maria … etupãmongetá … irã oré îekyî oré rúme béno**

“Santa Maria … rogai … também no futuro, quando estivermos morrendo.”

| Relação considerada | Participantes |
|---|---|
| Rogar × morrer | Maria × nós, excluindo a interlocutora |
| Morrer × estar deitado | O mesmo grupo em ambas as situações |

A repetição de **oré** não identifica, sozinha, o domínio da comparação.

<p class="source">Trechos e interpretação da Ave Maria, Araújo (1686), p. 2; relatório, §§7.4–7.7. Passagem completa no suplemento.</p>

<!--
Q13 · 1:35 · Essencial.
Os sinais de omissão estão explícitos; esta não é uma transcrição contínua. A tradução é a interpretação adotada para discutir as relações, e inclui no futuro por irã. A forma posicional mantém uma contribuição de estar deitado.
O resultado analítico central é distinguir duas relações. Maria é a participante de rogar; o grupo exclusivo participa de morrer. Dentro da expressão temporal, esse mesmo grupo participa das duas situações. Dizer apenas mesmo sujeito ou sujeito diferente seria insuficiente sem indicar os predicados comparados.
Isso não resolve a categoria de oré îekyî: podemos examinar nós morremos e nosso morrer. Também permanecem a análise de me, a contribuição posicional e o alcance de bé-no. A implementação escolhe uma candidata verbal, mas a escolha da classe no código não decide a análise histórica.
-->

---

<p class="kicker">Fundamentação e comparação</p>

# A representação tem antecedentes e compromissos

| Comparação | Questão para o projeto |
|---|---|
| GF · Ranta (2004) | Que estrutura e quais informações determinam a realização? |
| Haspelmath (2010) | Quais categorias são justificadas pelo tupi? |
| Bender et al. (2012); Maxwell (2012) | Como conservar decisões, alternativas e reprodução após revisões? |

O uso de objetos Python não estabelece, por si só, novidade teórica ou superioridade descritiva.

<p class="source">Relatório, cap. 8. Ranta, §§2.1–2.4; Haspelmath, pp. 663–667; Bender et al., pp. 181–185; Maxwell, pp. 210–212.</p>

<!--
Q14 · 1:10 · Essencial.
As comparações delimitam a proposta, sem reescrever a história de influência do projeto. GF já distingue estrutura abstrata e realização concreta, inclusive formas e propriedades que dependem do contexto. Gramáticas executáveis e revisão ligada a corpus também têm uma história anterior.
O problema investigado aqui é desenvolver essa conexão através da leitura do tupi antigo, conservando grafias, escolhas lexicais e alternativas. Categorias de programação são uma interface: os critérios descritivos de uma língua precisam ser estabelecidos empiricamente.
Se perguntarem por que não adotar diretamente outro formalismo, responder com a comparação de uma análise concreta e suas operações, não com uma lista de vantagens genéricas. O relatório não demonstra superioridade global de Pydicate.
-->

---

<p class="kicker">Resultados existentes</p>

# O que o relatório apresenta

**160 pares expressão/referência** no recorte executável do relatório

| Fonte registrada | Pares |
|---|---:|
| Araújo 1686 | 119 |
| Bettendorff | 40 |
| Catecismo Brasílico 1618 | 1 |

Análises executáveis, formas anotadas, consultas estruturais e acesso às fontes.\
Esses pares não são uma contagem de frases nem de análises validadas independentemente.

<p class="source">Relatório, §§10.1 e 11.1; recorte preservado nos apêndices, não contagem atual do site.</p>

<!--
Q15 · 1:00 · Essencial.
O denominador é expressão/referência. Algumas unidades são fragmentos ou entradas. Os 119 registros de Araújo chegam à página impressa 8; não completam o Livro I, que termina na página 12. O registro de 1618 é um piloto, não o censo ou a análise integral dessa edição.
Os resultados específicos incluem a explicitação do contraste nominal/vocativo, a distinção dos domínios de participantes na Ave Maria e a comparação entre uma correção de expressão e uma regra compartilhada. Recursos e infraestrutura tornam essas análises consultáveis; não substituem os argumentos linguísticos.
Evitar porcentagem de cobertura: o inventário total de unidades ainda não existe. Dados atuais da internet podem diferir deste recorte.
-->

---

<p class="kicker">Avaliação</p>

# Três perguntas exigem evidências diferentes

| Pergunta | Evidência necessária |
|---|---|
| O cálculo segue a especificação? | Saída repetível, anotações coerentes e efeitos de revisão |
| A análise explica a passagem? | Fonte, contexto, distribuição e comparação de alternativas |
| O recurso ajuda seus usuários? | Tarefas realizadas, correções recebidas e avaliação de uso |

A igualdade entre alvo e saída testa uma consequência da análise.\
Não valida automaticamente a leitura, a tradução ou a estrutura.

<p class="source">Relatório, §§10.2–10.4.</p>

<!--
Q16 · 1:15 · Essencial.
No recorte, a comparação distingue o alvo salvo, a saída simples e a superfície recuperada das anotações. Essa igualdade é útil para detectar falhas computacionais, mas pode conservar uma normalização ou análise equivocada em todos os três lugares.
Para o segundo nível, é necessário separar leitura, normalização, segmentação, interpretação e relações de participantes. Duas edições da mesma oração não fornecem duas construções independentes. Ausência em um corpus limitado não prova agramaticalidade.
No terceiro nível, disponibilidade pública, uso individual, adoção comunitária e aprendizagem são resultados diferentes. Não há contagem estabelecida de análises independentemente julgadas, ganho de aprendizagem medido ou produtividade medida.
-->

---

<p class="kicker">Próxima comparação linguística</p>

# Delimitar o contexto antes de testar a regra

Para as sequências temporais com dois predicados:

1. Conservar o contexto completo e identificar a oração principal.
2. Anotar participantes independentemente das etiquetas do programa.
3. Comparar as análises verbal e nominal e suas previsões.
4. Registrar os casos em que a documentação não decide.

O caso só discrimina propostas se elas fizerem previsões diferentes.

<p class="source">Relatório, §§7.4–7.10 e 11.1. Sequência proposta para discussão com a banca.</p>

<!--
Q17 · 0:55 · Abreviável.
Esta é uma proposta de prioridade para o próximo estudo, coerente com o relatório, e não a declaração de que a comparação foi concluída. A primeira tarefa é controlar a matriz e os participantes, sem preencher um contexto ausente apenas para obter o resultado esperado.
Depois entram a contribuição do verbo posicional, o estatuto da primeira expressão e o alcance dos aditivos. O corpus das duas edições permite examinar transmissão e distribuição; comparações de outros gêneros podem testar hipóteses específicas quando o cronograma permitir.
-->

---

<p class="kicker">Documentação e uso</p>

# Recursos de consulta e materiais de ensino

<div class="archive-layout">
<div>

**Dicionário e paradigmas** permitem consultar itens e formas.

**Corpus e Studio** ligam as consultas a passagens e análises.

**Materiais de ensino** exigem escolhas de exemplos, grafia e público feitas com seus participantes.

</div>
<figure class="archive-figure">
<DeckImage image="qualification-dic.png" alt="Captura do dicionário digital de tupi antigo mostrando o verbete nhe'enga e a consulta de conjugações" />
<figcaption>Dicionário de Eduardo de Almeida Navarro (2013)<br>Interface digital de Kian Sheik · registro de versão anterior</figcaption>
</figure>
</div>

<p class="source">Relatório, §§2.2–2.3, 10.4 e 11.4. A captura documenta o recurso; não mede aprendizagem ou adoção.</p>

<!--
Q18 · 0:55 · Abreviável.
Apontar na captura o verbete e a opção de conjugações. Esse é um exemplo de acesso ao léxico e às formas, distinto da consulta estrutural apresentada no slide 10. A imagem é histórica, reutilizada da oficina UnB, não uma captura da versão atual do site. Não ler o pequeno texto do verbete projetado.
O relatório mostra materiais realmente usados e relata encontros com professores e estudantes. Isso sustenta uma relação concreta com o ensino, sem atribuir ao sistema resultados de aprendizagem não medidos.
Transformações ortográficas dependem de tabelas e escolhas explícitas; equivalência entre grafias não é automática. Também não se deve confundir diferentes expressões de agradecimento com variantes ortográficas de uma única expressão. Propostas destinadas a comunidades exigem participação acordada, crédito e possibilidade de revisão.
As ferramentas tornam a evidência acessível e podem apoiar a retomada linguística. Elas não autorizam representar comunidades ou definir suas políticas.
-->

---

<p class="kicker">Programa de trabalho</p>

# Corpus, descrição e estudos linguísticos

| Período | Prioridade |
|---|---|
| Dez. 2026–jun. 2027 | Ampliar a análise; transcrever e alinhar 1618; medir trabalho |
| Jul. 2027–jun. 2028 | Livros posteriores, novas construções e cotejo sistemático |
| Jul. 2028–mar. 2029 | Completar análises e comparação; consolidar descrição |
| Abr.–set. 2029 | Reprodução, revisão da tese, arquivamento e depósito |

Segunda língua e novas aplicações seguem como extensões. O compromisso central inclui **as duas edições e sua análise linguística**.

<p class="source">Relatório, §11.3; prazo de depósito registrado no relatório: 20 set. 2029.</p>

<!--
Q19 · 1:10 · Essencial.
O plano não consiste somente em ampliar um banco de dados. Precisa resultar em estudos das construções e da variação, descrição do modelo e exame independente de análises selecionadas.
Manter contagens separadas de inventário, transcrição, ligação à fonte, análise executável, alinhamento e revisão. A interface de adaptação a línguas deve ter especificação e testes próprios, mas implementar uma segunda língua não é requisito de conclusão estabelecido neste relatório.
O prazo de setembro de 2029 vem do registro acadêmico citado no relatório. Não apresentar as linhas do cronograma como marcos já alcançados em 1º de dezembro.
-->

---

<p class="kicker">Viabilidade e decisões</p>

# A viabilidade depende de trabalho ainda não medido

<p class="large">2.630 horas + trabalho adicional</p>

O subtotal do cenário central ainda exclui parcelas de análise de **1618** e dos **estudos linguísticos**.

Nas primeiras oito semanas, medir unidades de três tipos de material, suas correspondências entre edições e o tempo de revisão.

<p class="takeaway">A medição deve orientar uma decisão concreta sobre disponibilidade semanal e revisão independente.</p>

<p class="source">Relatório, §11.3.2. Valores são hipóteses de planejamento, não produtividade observada.</p>

<!--
Q20 · 1:15 · Essencial.
O subtotal central inclui contingência de 20%, mas não absorve automaticamente toda a análise de 1618 e os estudos. A fórmula completa é 1,2 × (2.185,25 + H1618 + Hestudos). Os termos adicionais são desconhecidos, não zero.
A hipótese de 20 horas semanais consumia praticamente o intervalo disponível já em 14 de novembro. Logo, não demonstrou viabilidade. A amostra proposta inclui dez unidades consecutivamente inventariadas de cada um de três tipos de material, as correspondências de 1618 e unidades não correspondentes separadamente. Casos inacabados também contam como trabalho.
Uma dedicação maior ou eventual licença do emprego são possibilidades condicionais que dependem de arranjos concretos. Não estão garantidas. Adiar aplicações opcionais ajuda, mas não cria por si só todas as horas que faltam.
-->

---

<p class="kicker">Formação e atividade acadêmica</p>

# O percurso acadêmico acompanha o desenvolvimento da pesquisa

**42 créditos concluídos** no registro de setembro de 2026, dos quais 40 presenciais.

- Sintaxe, morfologia, história linguística, escrita e ensino.
- Apresentações em Amazônicas X, UnB e ENAPOL.
- Estágio PAE e colaboração linguística no *Chorus Brasilicus*.

O próximo período concentra o trabalho em corpus, descrição e elaboração da tese.

<p class="source">Relatório, §11.2; registro Janus de 25 set. 2026; relatórios PAE citados no manuscrito.</p>

<!--
Q21 · 0:45 · Abreviável, mas conservar resposta para a arguição.
Os 42 créditos superam os 36 exigidos para o doutorado direto. As seis disciplinas concluídas receberam conceito A. O registro de setembro documenta esse estado; não são totais atualizados automaticamente.
A formação em sintaxe deslocou um projeto centrado em conjugações para relações entre expressões e orações. A formação histórica e de ensino também informa o tratamento das fontes e dos materiais atuais.
Yale está previsto para 7–8 de dezembro no momento em que este material foi preparado. Atualizar a fala oral após os eventos, sem antecipar resultados ou incorporar apresentações ainda futuras como já realizadas.
O convite de Claire confirma uma exposição de cerca de 45 minutos para uma audiência departamental interessada em corpus, documentação, computação e evidência. Registrar as perguntas recebidas depois do encontro e separar ajustes de explicação de mudanças de escopo a discutir com o orientador.
-->

---

<p class="kicker">Contribuições</p>

# O que os casos permitem demonstrar

| Caso | Contribuição examinável |
|---|---|
| **oré ruba / oré rub** | Separar relação de posse, uso e realização |
| **Nominalizações** | Recuperar uma construção em formas distintas |
| **memẽ** | Localizar o efeito de rever uma regra compartilhada |
| **Ave Maria** | Distinguir os domínios de comparação de participantes |

<p class="takeaway">O doutorado amplia esses estudos, completa as duas edições e explicita as condições de revisão.</p>

<p class="source">Relatório, §§3.11, 6.5, 7.4–7.10, 8.7 e 11.6.</p>

<!--
Q22 · 0:55 · Essencial.
No vocativo, a representação separa uma relação lexical de seu uso e realização. Na Ave Maria, distingue os domínios de comparação de participantes. No exemplo de memẽ, explicita as consequências de uma alteração sob uma análise estipulada, deixando a questão semântica aberta.
Na consulta de nominalizações, as anotações tornam recuperáveis diferenças que uma busca literal não cobre. Essa capacidade depende das análises retidas e deve ser reexaminada quando elas mudarem. O quadro resume o que foi efetivamente mostrado; não atribui novidade histórica a todas as distinções ou à infraestrutura anterior.
O produto científico envolve o que essas análises explicam e o que ainda não explicam. A existência de um programa funcional sustenta a possibilidade de calcular consequências; não substitui a tese sobre as construções ou o argumento pela representação.
-->

---

<p class="kicker">Discussão com a banca</p>

# Questões para orientar a próxima etapa

1. Qual comparação deve ter prioridade para discriminar as análises temporais?
2. Quais restrições precisam estar explicitadas no modelo de composição?
3. Como selecionar revisão independente sem confundi-la com cobertura integral?
4. Que alocação de pesquisa torna viável o compromisso com as duas edições?

**Obrigado.**

<!--
Q23 · 0:35 · Encerramento do núcleo.
Não apresentar estas questões como pedido genérico de sugestões. Relacioná-las aos casos e às decisões do plano. Encerrar a exposição aqui e abrir os suplementos somente quando forem úteis para a arguição.
-->

---

<p class="kicker">Suplemento · contexto completo</p>

# O trecho final da Ave Maria

<p class="large">Santa Maria Tupã sy etupãmongetá oré iangaîpaba'e resé ko'yr irã oré îekyî oré rúme béno</p>

“Santa Maria, mãe de Deus, rogai por nós, pecadores, agora e no futuro, também quando estivermos morrendo.”

| Sequência analisada | Contribuição proposta |
|---|---|
| oré i-angaîpa-ba'e r-esé | por nós, os que são pecadores |
| oré îekyî · oré r-ú-me | morrer / morte · estar deitado em expressão temporal |

<p class="source">Araújo (1686), p. 2; forma normalizada do relatório, ex. 7.3. Tradução explicativa desta apresentação.</p>

<!--
Q24 · Opcional · 2:00.
A linha mostrada corresponde à parte iniciada por Santa Maria; não é toda a oração, que no impresso começa antes. É a forma normalizada usada no relatório e a tradução explicativa da exposição. Não atribuir essa tradução a Araújo.
Na análise do relatório, -ba'e forma a expressão interpretada como os que são pecadores; o rótulo REL.AG conserva uma etiqueta do programa e não prova que pecar seja uma ação com agente. Esta explicação incorpora a recomendação de clareza da leitura consultiva final, sem alterar o manuscrito.
O segundo trecho admite um contraste entre análise verbal e nominal de oré îekyî. O valor de me como terminação temporal ou elemento postposicional, a contribuição do verbo posicional e o alcance de bé-no devem ser examinados conjuntamente com o contexto.
-->

---

<p class="kicker">Suplemento · comparação linguística</p>

# Duas categorias podem prever a mesma cadeia

**toréangaturam** · “que sejamos dignos”\
Araújo 1686, *Salve Rainha*, p. 3

| Candidata atual | Comparação proposta |
|---|---|
| Conversão verbal de **angaturama** | Predicação que conserva a categoria nominal |
| Operação permissiva e sujeito | Construção de predicação e realização permissiva |
| Resultado registrado no corpus | Especificação ainda não implementada |

Comparar posse, posição argumental, negação e nominalização pode distinguir as propostas.

<p class="source">Relatório, §8.3.1, unidade Araújo 0025; Navarro (2013), s.v. angaturama.</p>

<!--
Q25 · Opcional · 2:00.
A candidata atual contém v(angaturama).perm() * +oré. A alternativa nominal no relatório é pseudocódigo, não resultado executado. Não demonstrar a segunda como função disponível.
Conservar a mesma leitura e o mesmo alvo permite perguntar o que muda na categoria, na relação da pessoa e nas condições que licenciam a construção. Uma função que devolvesse literalmente toréangaturam não realizaria a comparação.
A tarefa é encontrar distribuições que mudem as previsões. Nem uma tradução como ser digno nem a coincidência de saída decidem a categoria lexical.
-->

---

<p class="kicker">Suplemento · proveniência</p>

# Execução e localização são contagens separadas

| No recorte do relatório | Araújo | Bettendorff | 1618 |
|---|---:|---:|---:|
| Pares expressão/referência | 119 | 40 | 1 |
| Localização salva no registro | 73 | 0 | 0 |
| Recuperável das anotações da fonte | 119 | 0 | 0 |

As linhas de localização são caminhos sobrepostos, não totais somáveis.

O número de análises historicamente julgadas de modo independente ainda não foi estabelecido.

<p class="source">Relatório, tabela 10.1. Checagens históricas selecionadas não equivalem a metadados completos no registro atual.</p>

<!--
Q26 · Opcional · 1:30.
Os 46 registros de Araújo sem localização salva podem recuperar o local das anotações. Os 40 de Bettendorff e o piloto de 1618 não têm nenhum desses dois caminhos de metadados no manifesto. Isso não afirma que nunca tenha havido checagem de passagens: o relatório preserva checagens selecionadas como evidência separada.
Um campo approved no corpus não certifica revisão linguística independente. Explicar exatamente o que foi contado, sem esconder o problema nem converter metadados incompletos em uma conclusão sobre a correção de todas as formas.
-->

---

<p class="kicker">Suplemento · cálculo de esforço</p>

# O cenário central contém parcelas não medidas

**(4.500 − 119) × 15 minutos ≈ 1.095 horas** para novas análises de 1686

Inventário, cotejo, regras e escrita elevam a base a aproximadamente **2.185 horas**.

**Esforço completo = 1,2 × (2.185,25 + H₁₆₁₈ + Hₑₛₜᵤdₒₛ)**

As 4.500 unidades, os 15 minutos e a semana de 20 horas são hipóteses.\
**H₁₆₁₈** e **Hₑₛₜᵤdₒₛ** não foram medidos.

<p class="source">Relatório, §11.3.2. A multiplicação por 1,2 incorpora contingência de 20%.</p>

<!--
Q27 · Opcional · 2:00.
Não confundir a faixa de 3.000 a 6.000 unidades hipotéticas com o resultado de um censo. A conta desconta os 119 pares existentes apenas dentro do modelo de planejamento adotado pelo relatório; a política final de unidades pode exigir revisão desse denominador.
H1618 registra trabalho analítico adicional não coberto pela previsão de transcrição/cotejo ou por trabalho comum; Hestudos registra estudos e artigos além das tarefas já contadas. Evitar contagem dupla e registrar o que ficar inacabado.
Os cenários de 25 ou 30 horas semanais dependem de valores condicionais para essas parcelas, não de tempo já assegurado. A decisão concreta de disponibilidade deve acompanhar as medições.
-->

---

<p class="kicker">Referências selecionadas · fontes e descrição</p>

# Fontes da análise

- **Anchieta, José de. 1595.** *Arte de grammatica da lingoa mais usada na costa do Brasil*. Coimbra. Cap. IV, ff. 8r–8v.
- **Araújo, António de. 1618.** *Catecismo na lingoa brasilica*. Lisboa, Pedro Crasbeeck.
- **Araújo, António de. 1686.** *Catecismo brasilico da doutrina Christãa*. 2.ª impressão, revista por Bertholameu de Leam. Lisboa, Miguel Deslandes.
- **Bettendorff, João Felipe. 1800.** *Compendio da Doutrina Christãa na lingua portugueza, e brasilica*. Reimpressão. Lisboa.
- **Navarro, Eduardo de Almeida. 2013.** *Dicionário de tupi antigo*. São Paulo, Global.
- **Gerardi, Fabrício Ferraz. 2023.** *A Role and Reference Grammar Description of Tupinambá*. Tübingen.

<!--
Q28 · Referência opcional, sem tempo de exposição.
Identidades e acesso digital completos estão em notes/december-2026/sources-qualification.md. A edição de Bettendorff usada na invocação é a reimpressão de 1800, não uma publicação em vida do autor.
-->

---

<p class="kicker">Referências selecionadas · representação e método</p>

# Comparações metodológicas

- **Ranta, Aarne. 2004.** “Grammatical Framework.” *Journal of Functional Programming* 14(2), 145–189.
- **Mel’čuk, Igor. 2009.** “Dependency in natural language.” *Dependency in Linguistic Description*, 1–110.
- **Haspelmath, Martin. 2010.** “Comparative concepts and descriptive categories in cross-linguistic studies.” *Language* 86(3), 663–687.
- **Bender, Emily M. et al. 2012.** “From Database to Treebank.” *Electronic Grammaticography*, 179–206.
- **Maxwell, Mike. 2012.** “Electronic Grammars and Reproducible Research.” *Electronic Grammaticography*, 207–234.

<p class="source">O relatório completo e as notas desta apresentação fornecem o percurso bibliográfico e os localizadores utilizados.</p>

<!--
Q29 · Referência opcional, sem tempo de exposição.
As comparações são pontos de avaliação da proposta. Não atribuir retrospectivamente a cada leitura influência sobre a origem do projeto.
-->
