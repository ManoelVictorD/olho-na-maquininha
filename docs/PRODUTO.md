# Produto: Olho na Maquininha

Jogo de cenas presenciais de golpe de Natal em linguagem simples, com
fonte Febraban via Agência Brasil de 17/12/2026: cinco golpes das
compras de Natal, incluindo troca do cartão após a senha, maquininha
com visor quebrado cobrando valor maior e golpe do presente na
entrega. O jogo treina conferir visor e valor, acompanhar o cartão e
decidir aceitar, parar para conferir ou recusar a maquininha.

## Persona

Qualquer pessoa que paga com cartão em loja, feira, restaurante e
entrega, e empresa que treina equipe de caixa. A dor: o golpe acontece
em segundos, na frente da vítima, e ela só percebe quando o cartão
devolvido não é o dela ou quando a cobrança maior aparece na fatura.

## Produto, persona e métricas (ESP-01)

Jobs-to-be-done (JTBD): Quando vou pagar com cartão na correria do
Natal, quero ter treinado as cenas reais de golpe no balcão, para
conferir valor, visor e cartão por reflexo e recusar sem hesitar
quando o sinal for de golpe.

Métrica North Star: Sessões concluídas com revisão cena a cena lida
até o fim, medida só no histórico local do navegador, sem telemetria
de terceiros.

Métrica de guarda: Nenhuma cena pede senha de verdade, nenhum dado
sai do aparelho e toda cena explica o sinal em linguagem simples.

## Critérios de aceite

- Sessão curta de 6, completa de 12 e treino livre de 18 cenas
  funcionam de ponta a ponta, com placar, pontos por conferência,
  patente, revisão e pausa.
- Cada cena mostra valor combinado, visor, onde está o cartão, o
  sinal explicado, o que fazer e a pergunta-chave, com fonte e data.
- Acessível por teclado (1, 2 e 3 decidem, P pausa, Enter avança),
  toque de pelo menos 44 px, foco visível e movimento reduzido.
- Histórico local validado e apagável, sem conta e sem coleta.
- Regressão coberta por teste automatizado no CI.

## Fora de escopo

Atendimento bancário, bloqueio real de cartão e qualquer pedido de
senha. Na dúvida real, a orientação do jogo é parar, não digitar a
senha e falar com o banco pelos canais oficiais.

## Passada ESP-01 a ESP-07 de 2026-12-23, produto (ESP-01)

Arvore de oportunidade e solucao (OST, Teresa Torres): resultado ligado a North Star, sessao concluida com revisao cena a cena lida ate o fim. Oportunidades derivadas da dor: o golpe acontece em segundos no balcao; regra generica nao vira reflexo; a vitima so percebe na fatura. Solucoes comparadas: cenas presenciais jogaveis com decisao em tres teclas e revisao (adotada); cartilha em texto com os cinco golpes (descartada, nao treina reflexo); video unico de alerta (descartada, nao deixa errar sem custo). Teste de suposicao: jogar a sessao curta e reler a revisao; hipotese de aceite: quem erra uma cena reconhece o sinal na revisao sem ajuda, a medir com pessoas antes de afirmar.

Classificacao de Kano (Kano e outros, 1984), hipotese sem amostra coletada e sem coeficiente inventado, a validar com quem usa. Obrigatoria incompleta reprova o lancamento; indiferente e reversa nao entram sem justificativa registrada.

| Funcionalidade | Classe de Kano |
|---|---|
| Cena com valor, visor, cartao e sinal explicado | Obrigatória |
| Nunca pedir senha de verdade | Obrigatória |
| Fonte e data em cada cena | Obrigatória |
| Sessoes de 6, 12 e treino de 18 cenas | Desempenho |
| Teclado 1, 2 e 3 com pausa | Desempenho |
| Patente e placar de conferencias | Atrativa |
| Revisao cena a cena ao fim | Atrativa |
| Ranking publico com nome de quem joga | Indiferente |
| Coletar dado de quem joga para telemetria | Reversa |

Priorizacao por custo de atraso dividido pela duracao (CD3, Reinertsen): fila ordenada pela razao entre custo de atrasar e duracao ate resultado utilizavel. Sem medicao de custo por semana neste repositorio, nenhum numero e inventado; a ordem abaixo declara o motivo do custo e a classe de duracao, e vira numero quando houver base medida.

| Ordem | Item | Custo de atrasar | Duracao |
|---|---|---|---|
| 1 | Frescor das cenas e da fonte | cena velha treina golpe que mudou | curta |
| 2 | Novas cenas de golpe presencial | cada cena cobre um golpe a mais no balcao | media |
| 3 | Modo de treino para equipe de caixa | amplia quem treina sem mudar o jogo | media |

## ESP-01 Produto: práticas vigentes (passada de 26/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros afirmada.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| sessão curta de 6, completa de 12 e treino livre de 18 cenas | liberação | mantenedor | remover um formato se ele deixar de treinar decisão distinta | os três formatos decidem e revisam igual |
| histórico local apagável no navegador | ops | mantenedor | sem remoção, é a prova local sem coleta revisada a cada formato novo | histórico apagado some e sessão nova registra do zero |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): sessões de treino concluídas com revisão cena a cena lida até o fim, medida só no histórico local do navegador. Definição registrada sem telemetria coletada hoje; medição local, sem inventar dado.

Oportunidades a partir da dor real:
- golpe presencial acontece em segundos, na frente da vítima
- regra genérica de conferir não vira reflexo no balcão
- vítima só percebe na fatura ou no cartão trocado
- cena velha treina golpe que já mudou

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| cenas jogáveis com decisão em três teclas e revisão cena a cena | adotada | treina errar sem custo e reconhecer o sinal |
| cartilha em texto com os cinco golpes | descartada | não treina reflexo sob pressão |
| vídeo único de alerta | descartada | não deixa decidir nem errar sem custo |

Hipótese e teste de suposição com limiar antes de construir: errar a cena e ler a revisão faz reconhecer o sinal na próxima cena sem ajuda. Teste: sessão curta de 6 cenas com revisão; limiar hipotético de explicar o sinal com as próprias palavras. Sem amostra coletada. Esta seção completa o Kano para 10 itens e o CD3 para 5 candidatos, preservando a passada de 23/12/2026 acima.

### Kano (hipótese, sem amostra)

Classificação hipotética com 2 itens por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| cena com valor, visor, cartão e sinal explicado | obrigatória | sem os três conferíveis não há treino |
| nunca pedir senha de verdade | obrigatória | pedir senha ensinaria o golpe |
| decisão em três caminhos com consequência explicada | desempenho | quanto mais clara a decisão, maior o reflexo |
| fonte e data em cada cena, com frescor que reprova no CI | desempenho | cena velha treina golpe mudado |
| revisão cena a cena ao fim da sessão | atrativa | é onde o erro vira aprendizado |
| patente e placar de conferências | atrativa | recompensa conferir, não só acertar |
| ranking público com nome de quem joga | indiferente | não treina reflexo; justificativa registrada |
| tema visual sazonal fora da cena | indiferente | não decide o golpe; mantido só com custo baixo |
| coletar dado de quem joga para telemetria | reversa | anula o 100% local; recusada |
| simular pedido de senha como parte do jogo | reversa | normalizaria digitar senha; recusado |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa de 1 a 10, sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| frescor das cenas e da fonte antes do vencimento declarado | 10 | 1 | 10,00 |
| novas cenas de golpe presencial com fonte datada | 8 | 2 | 4,00 |
| modo de treino para equipe de caixa | 6 | 2 | 3,00 |
| revisão guiada só das cenas erradas | 5 | 2 | 2,50 |
| resumo imprimível dos sinais para a loja | 4 | 2 | 2,00 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono:

- Causa: fonte vence e o jogo ensina golpe velho como atual. Resposta: mitigação: validade declarada e CI que reprova no vencimento; dono: mantenedor.
- Causa: jogador decora a cena em vez de aprender o sinal. Resposta: sinal precoce: revisão pergunta o sinal, não a resposta; decisão: variar cena e valor; dono: mantenedor.
- Causa: empresa usa o jogo como garantia contra golpe. Resposta: mitigação: limite dito de treino didático e orientação do banco; dono: mantenedor.
- Causa: cena é lida como pedido de senha de verdade. Resposta: mitigação: nenhuma cena pede senha e o aviso é explícito; dono: mantenedor.
- Causa: histórico local é confundido com coleta. Resposta: mitigação: histórico só no navegador e apagável na tela; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro; opinião sem observação conta como ausência de evidência.

| Suposição | Tipo | Importância | Evidência | Teste do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| treinar cena jogável cria reflexo melhor que ler regra | desejabilidade | alta | baixa | sessão curta seguida de cena nova do mesmo sinal | perseverar se reconhecer o sinal; pivotar a cena se decorar |
| revisão cena a cena é lida até o fim | desejabilidade | alta | baixa | observar a revisão no histórico local de exemplo | perseverar; encurtar a revisão se abandonar |
| três decisões bastam para o balcão real | viabilidade | média | baixa | classificar cenas de exemplo nos três caminhos | perseverar; ajustar caminho se houver cena órfã |
| fonte datada mantém as cenas atuais com revisão curta | factibilidade | alta | média | revisar uma cena contra a fonte e medir o esforço | perseverar se o ciclo for curto |
| equipe de caixa treina no mesmo jogo do cliente | desejabilidade | média | baixa | sessão completa observada como treino de equipe | perseverar; criar modo próprio se faltar |
| jogo local sem conta é aceito sem cadastro | viabilidade | média | média | jogar do início ao fim sem conta | perseverar local; não criar conta sem necessidade |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: sessões de treino concluídas com revisão cena a cena lida até o fim, medida só no histórico local do navegador.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| quem paga com cartão | confere valor, visor e cartão antes da senha | cenas com revisão cena a cena | o treino vira reflexo no balcão |
| equipe de caixa | reconhece o sinal e para a operação a tempo | modo de treino para equipe | a mesma cena serve aos dois lados |
| empresa que treina equipe | aplica sessão curta sem coletar dado de ninguém | histórico local apagável | treino sem coleta é aceito |
| mantenedor | renova cena e fonte antes do vencimento | frescor que reprova no CI | a validade dispara a revisão |

## Teste de porta falsa e sensibilidade de preço, 29/12/2026

### Teste de porta falsa

Funcionalidade candidata, ainda sem demanda provada: modo treino para equipe de caixa, com cenas novas fora do Natal e placar por turma sem identificar quem errou. Ponto de entrada real, no lugar onde a necessidade aparece: tela final do jogo público, depois das cinco cenas de golpe das compras de Natal, sugerindo disponibilidade sem afirmar que já existe. Hipótese declarada antes de qualquer exposição: dono de loja quer treinar a equipe inteira no golpe presencial, e não somente jogar sozinho. Limiar de decisão definido antes da exposição: construir somente se, numa janela de 21 dias, os pedidos de aviso forem pelo menos 20 e superarem metade dos cliques registrados, com expostos, cliques e pedidos de aviso contados na janela e anotados nesta seção antes de decidir. O clique leva a aviso honesto de que ainda não existe, com pedido de aviso opcional, sem cobrar por algo inexistente e sem coletar dado além do pedido. Registro do resultado: não executado até 29/12/2026, nenhum número de expostos, cliques ou pedidos aparece afirmado; quando a janela rodar, hipótese, limiar, contagens e decisão tomada entram nesta seção. Retirada: a porta sai do lugar de exposição ao fim da janela, construída ou não a funcionalidade, e não fica no ar como promessa.

### Sensibilidade de preço de Van Westendorp

Decisão de preço ainda sem faixa provada. Conceito precificado, declarado antes da coleta: pacote de treinamento para loja, com cenas por época do ano, roteiro para o responsável aplicar e resumo da turma. Unidade de cobrança: reais por loja, por ciclo de treinamento da equipe de caixa. Perfil de quem responde: dono de loja, gerente e responsável por treinar equipe que recebe pagamento com cartão. Tamanho da amostra planejado: estimativa de planejamento: 25 respostas válidas antes de ler qualquer faixa. As quatro perguntas abertas, nesta ordem de leitura: a que preço isso seria barato demais, a ponto de duvidar da qualidade; a que preço seria barato; a que preço seria caro; a que preço seria caro demais para considerar. Resposta fora da ordem crescente entre as quatro conta como inválida, registrada com o motivo e fora das curvas, pelo critério declarado aqui antes da coleta. Com as respostas válidas, as curvas acumuladas das quatro respostas definem a faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal; o ponto de indiferença e o ponto ótimo entram somente como referência de percepção, nunca como demanda provada. A decisão final cruza a faixa com custo, margem e teste real de compra antes de qualquer preço publicado. Registro: coleta não executada até 29/12/2026; conceito, unidade, perfil e amostra planejada ficam registrados aqui, e respostas inválidas, curvas, os quatro pontos e a decisão tomada entram nesta seção quando a coleta rodar. Nenhum preço, demanda ou resultado fica afirmado sem essa prova.
