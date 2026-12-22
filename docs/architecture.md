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
