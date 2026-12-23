# ADR 0001: jogo estatico sem servidor

Data: 2026-12-23, registrada na passada ESP-01 a ESP-07 sobre o desenho
existente desde o nascimento em 2026-12-22.

## Contexto

O jogo treina cenas de golpe presencial e nao precisa de conta, placar
publico nem dado de quem joga. Servidor criaria superficie de coleta sem
ganho para a tarefa principal.

## Decisao

Pagina unica estatica, motor de partida puro sem DOM em src/core,
historico somente no armazenamento local validado e apagavel, cenas
versionadas com fonte e validade. Sem API, sem banco e sem telemetria.

## Consequencias

ESP-05 e N/A por superficie inexistente. Cena nova entra por versao do
site com fonte conferida. Placar entre pessoas fica fora do escopo ate
haver justificativa registrada que pague a superficie nova.
