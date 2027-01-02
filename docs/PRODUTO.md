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

## Escolha, prazo, pontuação, metas e jornada, 02/01/2027

### Análise conjunta de escolha

Decisão que esta análise sustenta: montar o treino de cenas presenciais mantido sem adivinhar o que educador e instituição valorizam entre cena nova, acessibilidade e uso em turma. Em vez de perguntar atributo por atributo, a pessoa escolhe entre perfis completos combinados, e a troca aceita em cada escolha revela o peso de cada atributo.
Quem escolhe: educador, associação e empresa que treinam comprador, idoso e funcionário contra o golpe presencial da maquininha, do cartão trocado e do presente na entrega. Só entra na amostra quem vive a situação descrita, com triagem registrada junto das respostas.
Atributos e níveis, tirados do produto real e das candidatas registradas neste documento:

- cenas do treino: as 18 atuais mais cenas novas a cada lista oficial de golpes; ou só as 18 mantidas; ou cena única de exemplo.
- forma de decidir: três decisões com conferências marcadas de valor, visor e cartão; ou só certo e errado; ou só leitura de dicas.
- acessibilidade: toque, teclado e leitor de tela, com foco visível e movimento reduzido; ou só toque; ou só mouse.
- uso em turma: modo projetor com sessão curta de 6 cenas e revisão cena a cena; ou só jogo individual; ou só placar final.
- preço do pacote de treino por ano: menor, intermediário ou maior dentro da faixa que a coleta de sensibilidade de preço indicar, sem valor fechado antes dela.

Proibição declarada antes de montar os perfis: nenhum perfil pede senha de verdade, imita aplicativo ou marca de banco, ou coleta resposta de quem joga, porque treinar o olho antes da senha não pode virar coleta de dado. Combinação proibida não entra em perfil nenhum, nem para testar limite.
Tarefa de escolha: em cada tarefa, dois ou três perfis completos lado a lado, mais a opção de não escolher nenhum. Estimativa de planejamento: 10 tarefas por pessoa, ordem dos perfis variando entre pessoas e perfil repetido de conferência no meio, sem aviso.
Hipótese declarada antes da coleta: cena presencial realista com a pergunta-chave para a próxima compra pesa mais que placar e patente, e decidir entre pagar, parar ou recusar é o coração do treino. Hipótese é aposta registrada, não resultado.
Amostra alvo: estimativa de planejamento de 20 pessoas válidas do perfil acima, antes de ler qualquer utilidade. Não é contagem de gente já ouvida.
Leitura, só depois da coleta: utilidades parciais por nível e importância relativa de cada atributo, com a incerteza declarada ao lado. Simulação de perfil novo só dentro dos níveis testados, nunca extrapolando nível que ninguém escolheu. A decisão final cruza utilidade e importância com o custo de construir e manter cada nível e com teste real de uso ou de compra, porque escolha declarada em tarefa não é compra.
Registro: análise não executada até 02/01/2027, sem coleta, sem respondente e sem utilidade calculada. Nenhum número de demanda, preferência ou preço é afirmado aqui. Quando a coleta rodar, amostra real, tarefas aplicadas, utilidades parciais, importância relativa, simulações dentro dos níveis testados e a decisão tomada entram nesta seção, e a hipótese acima é conferida contra o resultado.

### Priorização MoSCoW por prazo fixo

Prazo fechado nomeado: a versão do treino para o ano todo fechada em quatro semanas contadas da abertura do ciclo, saindo do recorte só de Natal. A data não se move quando o trabalho aperta; quem cede é o escopo, rebaixando ou cortando requisito pelas categorias abaixo. Nenhuma data de cliente, demanda, usuário, métrica ou preço é afirmada como fato: o marco é do próprio produto e a classificação vale para esse prazo.
Repartição do esforço do prazo, como estimativa de planejamento: Must Have com 55 por cento, no teto de sessenta por cento ou abaixo dele; Should Have com 25 por cento; Could Have com 20 por cento, em torno de vinte por cento como contingência que absorve atraso sem tocar no núcleo. Must Have só entra quando, sem o item, a entrega perde o sentido ou fica ilegal, insegura ou inviável.

#### Must Have, sem o qual a entrega não sai neste prazo

- cenas com valor combinado, visor da maquininha e lugar do cartão visíveis antes da decisão: sem os três sinais na tela, não há olho para treinar.
- três decisões, pode pagar, pare e confira e recuse e saia, com a explicação do sinal em linguagem simples: é a decisão real da feira, da loja, do restaurante e da entrega.
- fonte com validade declarada e CI reprovando quando ela vencer: jogo que ensina golpe velho como se fosse o de hoje perde a confiança.

#### Should Have, importante e cortável se o prazo apertar

- sessões de 6, 12 e 18 cenas com placar, pontos por conferência e revisão cena a cena: sessão curta cabe na aula e a revisão grava o sinal que escapou.
- teclado completo, 1, 2, 3, P e Enter, com leitor de tela e movimento reduzido: treino contra golpe precisa incluir quem não usa mouse.

#### Could Have, contingência em torno de vinte por cento do esforço

- patente de progressão e sequência de acertos: dá motivo para voltar e entra com folga no prazo.
- histórico de sessões só no navegador, apagável pela pessoa: mostra a evolução sem coletar nada de ninguém.

#### Won't Have this time, exclusão registrada para este prazo

- simulação de aplicativo de banco pedindo senha ou código: pedir credencial em treino ensina o comportamento errado e cria risco real.
- coleta de resposta, nome ou desempenho identificado de quem jogou: dado de quem treina não é necessário para treinar o olho.

Item novo que aparecer no meio do prazo entra na fila e não empurra a data: quem cede é o escopo, nunca o prazo nomeado acima. Mudança de categoria só com registro datado nesta seção e motivo escrito, para a exclusão registrada não voltar por conversa informal.

### Pontuação RICE das iniciativas candidatas

O golpe presencial acontece em segundos, com a vítima olhando para a maquininha. As candidatas foram ordenadas por gravar a conferência de valor, visor e cartão antes da senha.

Período nomeado: primeiro trimestre de 2027. Alcance em sessões de treino estimadas no cenário de planejamento: número declarado como estimativa de planejamento para comparar candidatas, nunca métrica de usuário, demanda ou receita afirmada como fato, porque não há medição de uso registrada neste documento. Impacto por pessoa na escala fixa de 3 maciço, 2 alto, 1 médio, 0,5 baixo e 0,25 mínimo. Confiança em 100, 80 ou 50 por cento conforme a evidência da estimativa. Esforço total de produto, design e engenharia em pessoas-mês, com mínimo de meio mês. Fórmula refeita em cada linha: pontuação igual a alcance vezes impacto vezes confiança, dividido pelo esforço.

| Iniciativa candidata | Alcance estimado | Impacto | Confiança | Esforço em pessoas-mês | Pontuação RICE |
|---|---|---|---|---|---|
| cenas de Pix presencial com QR trocado e comprovante falso na tela do golpista | 750 | 2 | 80 por cento | 1 | 1200 |
| modo turma para projetor, com a cena grande e a decisão votada em voz alta | 600 | 1 | 80 por cento | 1 | 480 |
| cenas novas de entrega e presente fora da época de Natal, com fonte atualizada | 550 | 1 | 80 por cento | 1 | 440 |
| narração em áudio de cada cena para quem lê com dificuldade | 650 | 2 | 50 por cento | 1,5 | 433,3 |
| revisão espaçada das cenas erradas, voltando dias depois no mesmo aparelho | 500 | 1 | 80 por cento | 1 | 400 |

Motivo de cada estimativa, na mesma ordem da tabela:

- cenas de Pix presencial com QR trocado e comprovante falso na tela do golpista: o pagamento mudou do cartão para o Pix e o olho precisa mudar junto.
- modo turma para projetor, com a cena grande e a decisão votada em voz alta: treino em grupo alcança quem não joga sozinho no celular.
- cenas novas de entrega e presente fora da época de Natal, com fonte atualizada: golpe de entrega não espera dezembro para acontecer.
- narração em áudio de cada cena para quem lê com dificuldade: idoso com baixa visão é alvo preferido do visor quebrado.
- revisão espaçada das cenas erradas, voltando dias depois no mesmo aparelho: sinal esquecido na semana seguinte não protege na compra seguinte.

Ordenação resultante: 1º cenas de Pix presencial com QR trocado e comprovante falso na tela do golpista (1200); 2º modo turma para projetor, com a cena grande e a decisão votada em voz alta (480); 3º cenas novas de entrega e presente fora da época de Natal, com fonte atualizada (440); 4º narração em áudio de cada cena para quem lê com dificuldade (433,3); 5º revisão espaçada das cenas erradas, voltando dias depois no mesmo aparelho (400). Limiar de corte deste ciclo: pontuação de 300 ou mais entra no próximo ciclo, o que seleciona 5 de 5 candidatas; abaixo do limiar, a iniciativa fica na fila e só sobe com estimativa nova registrada. A ordem não é regra rígida diante de dependência obrigatória ou item indispensável: item fora da ordem exige motivo escrito e datado nesta seção, e a tabela é reavaliada quando qualquer estimativa mudar.

### OKR do ciclo

O rumo do ciclo é a pessoa conferir valor, visor e cartão antes de digitar a senha, em qualquer compra presencial. Placar bonito com cena desatualizada reprova o objetivo.

Ciclo declarado: primeiro trimestre de 2027. Objetivo qualitativo: comprador confere valor, visor e cartão antes da senha e recusa sem medo quando algo não bate.
Resultados-chave mensuráveis, cada um com valor de partida verificável no estado atual do produto, meta do ciclo e evidência fácil de conferir. Nenhum cliente, demanda ou métrica de uso é inventado como fato: partida é o que o repositório mostra hoje e meta é compromisso de produto, não promessa a terceiro.

- Resultado-chave 1: cenas de treino equilibradas entre as três decisões. Partida: 18 cenas, 6 por decisão, em sessões de 6, 12 e 18. Meta: 24 cenas mantendo o equilíbrio entre pagar, parar e recusar. Evidência: contagem das cenas por decisão no repositório e na suíte.
- Resultado-chave 2: fontes dos golpes dentro da validade declarada. Partida: lista da Febraban de 17/12/2026 com validade até 17/06/2027 e CI reprovando no vencimento. Meta: 0 dias de fonte vencida sem revisão ao longo do ciclo. Evidência: registro de frescor e CI verde sem exceção de vencimento.
- Resultado-chave 3: dados de quem joga coletados ou enviados durante a sessão inteira. Partida: jogo 100 por cento local, histórico só no navegador e apagável. Meta: 0 envios e 0 campos de dado pessoal na versão entregue. Evidência: auditoria de rede e de formulário amarrada à versão publicada.

Conferência ao longo do ciclo registrada e datada nesta seção, sem transformar a lista em lista de tarefas: resultado-chave descreve resultado, não atividade. Ao fim do ciclo, nota de 0 a 1 por resultado a partir da evidência, com média em torno de 0,6 a 0,7 tratada como sinal de ambição saudável e nota cheia repetida tratada como meta pouco ambiciosa para o ciclo seguinte. A nota nunca avalia pessoa.

### Mapeamento de histórias do usuário (story mapping, A206)

Pessoa da história: compradora na feira e na entrega em casa, com o cartão na mão e pressa atrás dela na fila. Começo nomeado: ouvir o valor combinado e ver a maquininha estendida. Fim nomeado: pagar só com tudo conferido, ou recusar e sair com o cartão na mão. A espinha dorsal abaixo conta os passos na ordem em que a pessoa os vive, da esquerda para a direita, cada passo com frase curta de verbo e não nome de funcionalidade. Os detalhes pendurados em cada passo vão de cima para baixo, do indispensável ao refinamento, e os cortes horizontais formam fatias de entrega que atravessam a jornada inteira em vez de entregar uma parte perfeita com o resto faltando.

1. Olhar o valor e o visor:
   - comparar o combinado com o que a maquininha mostra.
   - desconfiar de visor quebrado ou apagado.
2. Proteger o cartão:
   - manter o cartão na própria mão e no próprio olho.
   - recusar troca de cartão depois da senha.
3. Decidir sem pressa:
   - escolher entre pode pagar, pare e confira e recuse e saia.
   - marcar as conferências feitas antes de decidir.
4. Entender o sinal:
   - ler a explicação em linguagem simples.
   - guardar a pergunta-chave para a próxima cena.
5. Repetir até virar reflexo:
   - revisar cena a cena o que escapou.
   - jogar a sessão seguinte com cenas novas.

Cortes de entrega, do esqueleto que anda ao refinamento:
- Esqueleto que anda: uma cena completa, da maquininha à decisão explicada, com valor, visor e cartão conferíveis.
- Fatia seguinte: sessões de 6, 12 e 18 cenas com placar, revisão e teclado completo.
- Fatia posterior: cenas de Pix presencial, modo turma para projetor e narração em áudio.

Lacuna nomeada no mapa: o Pix presencial ainda não tem cena própria; o olho treinado no cartão precisa aprender o QR trocado. Lacuna escrita é trabalho visível na fila, nunca passo escondido da jornada. Quando um passo mudar de lugar ou uma fatia for cortada, o mapa é atualizado nesta seção com data e motivo, e a fatia entregue continua atravessando a história do começo ao fim.
