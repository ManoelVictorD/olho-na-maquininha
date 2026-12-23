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
