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
