# Changelog

## Nao lancado (2026-12-23)
- passada ESP-08 a ESP-14 de 2026-12-23: matriz zerada em docs/ESPECIALISTAS.md, postmortem sem culpa, plano de comunicacao de incidente com dado pessoal e confirmacao com regressao apos correcao registrados, com correcao executavel onde a superficie existe.

- passada ESP-01 a ESP-07: OST, Kano hipotese, CD3, contextos, ADR 0001, jornada, percurso cognitivo, camadas CSS por import, dados e mobile decididos.

## Não lançado

- Gate visual determinístico após reprovação na auditoria quíntupla
  de 22/12/2026: captura com movimento reduzido, fontes prontas e
  dois quadros de assentamento, e artefato com as capturas atuais
  quando o gate reprova. A cascata CSS extraída foi provada igual à
  anterior e o diff se repetiu idêntico em duas execuções do CI
  (desktop 2,812%, tablet 5,324%, mobile 8,101%): a baseline tinha
  sido gerada fora do ambiente do CI e foi regenerada nele, sem
  baixar o teto de diff nem afrouxar o gate.

- Extração do monolito de estilo de 979 linhas reprovado em
  higiene-codigo-limpo na auditoria quíntupla de 22/12/2026: regras
  em src/styles/ por responsabilidade, importadas por src/index.css
  na ordem exata da cascata, com regressão nomeada em
  tests/estilos-extraidos.test.ts e CSS do build idêntico byte a
  byte. Baseline do design-lint corrigida para o theme-color atual,
  igual ao token --ameixa-escura.

- Redesenho da interface após reprovação do AUD-01 na auditoria
  especializada de 22/12/2026: turno no caixa com trilho lateral,
  recibo serrilhado, terminal, cupons de turno e teclas físicas,
  sem o esqueleto compartilhado com alto-risco-ou-nao. Semelhança de
  assinatura de 0,8485 para 0,1091.

## 1.0.0 · 22/12/2026

- Nascimento no lote de 22/12/2026 do programa diário de projetos.
- Jogo de cenas presenciais de golpe de Natal com 18 cenas de treino,
  6 por decisão: pode pagar, pare e confira, recuse e saia.
- Conferências marcáveis de valor, visor e cartão valendo pontos,
  placar com patente de progressão, sequência, revisão cena a cena,
  pausa e teclado.
- Busca e filtro de cenas, histórico local validado e apagável.
- Fonte Febraban via Agência Brasil, 17/12/2026, com frescor válido
  até 17/06/2027.
- Gate visual com screenshot nos 3 tamanhos, axe, console silencioso
  e matriz de larguras; mutação dirigida com break de 100%.
