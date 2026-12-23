# Arquitetura

Jogo estático de página única, sem servidor e sem rede em tempo de uso.

- `src/core/casos.ts`: as 18 cenas, a fonte com data e validade, a
  validação das cenas e o frescor. Regra de negócio pura.
- `src/core/jogo.ts`: motor da partida, embaralhar determinístico,
  responder, avançar, placar, pontos, patente, veredito e busca. Sem DOM.
- `src/core/historico.ts`: histórico local validado, com limite e
  serialização segura.
- `src/ui/dom.ts`: ajudantes de DOM sem innerHTML.
- `src/ui/app.ts`: interface do turno no caixa, gaveta de seções, fases e teclado. Abaixo de 820
  linhas, sem monolito.
- `src/index.css`: folha de entrada que importa `src/styles/*.css` (fontes e tokens, casca, mesa e recibo, terminal e cupons, placar e decisões, bilhete e livro, responsivo) na ordem da cascata.
- `tests/visual-regression.mjs`: gate visual conjunto.
- `scripts/`: console, performance, frescor, mutação, teclado, formato
  e links.

Fluxo: o HTML nasce no estado carregando com aria-busy, o módulo monta
a interface, a partida vive em memória e só o placar final de sessão
curta ou completa vai para o armazenamento local validado.

## Passada ESP-01 a ESP-07 de 2026-12-23, arquitetura (ESP-02)

Mapa de contextos delimitados (Fowler e Evans): Contextos delimitados: Cenas (casos com fonte, validade e sinal; linguagem: cena, sinal, pergunta-chave), Partida (motor, placar e patente sem DOM; linguagem: turno, decisao, revisao), Historico (sessoes locais validadas; linguagem: sessao, patente). Cenas nao conhece a interface, Partida consome Cenas sem reescrever caso, Historico so recebe o placar final. Termo que muda de sentido: conferencia, que na cena e o ato de olhar visor e cartao e no placar e o ponto marcado.

Topologia de times (Skelton e Pais): um unico time alinhado ao fluxo do produto, dono de todos os contextos, sem time de plataforma nem de subsistema complicado nesta escala; interacao por colaboracao dentro do time e servico apenas onde ha contrato testado. Carga cognitiva avaliada: contextos nomeados acima sao o limite do que o time precisa segurar.

CQRS: N/A justificado sem assimetria de leitura e escrita que pague modelo separado; leitura e escrita usam o mesmo nucleo e a mesma definicao. Feature toggles: N/A sem lancamento gradual de funcionalidade para publico; mudanca entra versionada com teste. Saga e inbox: N/A sem transacao distribuida entre servicos.
