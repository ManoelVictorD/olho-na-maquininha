# Operação do jogo das cenas da maquininha

Quem joga está diante de uma maquininha de cartão em 18 cenas de
treino: feira, loja, restaurante e entrega em casa. Em cada cena a
pessoa confere valor combinado, visor e posse do cartão, marca as
conferências feitas e escolhe entre pode pagar, pare e confira e
recuse e saia. São 6 cenas por decisão, sessões de 6, 12 ou 18 cenas,
placar com pontos por conferência, patente de progressão, revisão
cena a cena e pausa. Não existe servidor, conta nem coleta: o
histórico de partidas fica no armazenamento local do navegador, na
chave `olho-na-maquininha:historico:v1`, limitado a 20 registros e
apagável na seção Meu histórico. O risco operacional central não é
queda de página, é cena ensinando a decisão errada na hora da senha.

## Como uma cena nova sobe para o jogo

As cenas vivem em `src/core/casos.ts`, montadas pela função `cena`
com local, título, cenário, valor combinado, visor, situação do
cartão, decisão correta, sinal, o que fazer e pergunta-chave. A
fonte do contexto é a lista de cinco golpes das compras de Natal da
Febraban de 17/12/2026, registrada no objeto `FONTE` do mesmo
arquivo, com validade declarada até 17/06/2027. Cena nova só entra
se o golpe estiver na fonte ou em fonte nova citada, com valores
fictícios de exercício e nenhuma cena pedindo senha de verdade.
Antes de publicar, rode `npm run test:coverage` e
`npm run check:frescor`: a suíte confere o equilíbrio de 6 cenas por
decisão e o gate de frescor reprova fonte vencida. A subida é pelo
workflow `.github/workflows/pages.yml`, que compila com
`npm run build` e publica o `dist` no GitHub Pages. Depois da
publicação, jogue uma sessão curta de 6 cenas na página no ar,
incluindo uma cena de cada decisão, pelo teclado: 1 pode pagar, 2
pare e confira, 3 recuse e saia, P pausa, Enter avança.

## Sinais de saúde deste jogo

- `.github/workflows/uptime.yml` confere de hora em hora se a página
  responde com o título esperado e se `public/.well-known/security.txt`
  responde. O alvo em `docs/SLO.md` é 99,5% das verificações do mês,
  no máximo 3 reprovações.
- `scripts/perf-budget.mjs` mede o `dist` em gzip: JavaScript até
  200 KB, CSS até 50 KB, fontes até 100 KB e total até 600 KB. Jogo
  pesado no celular da feira é falha de produto, não de estética.
- `npm run visual-check` gera as telas de computador, tablet e
  celular e confere a matriz de larguras de 320 a 1920 px, com axe
  sem violações críticas ou sérias e console silencioso.
- `npm run mutation` exercita a mutação dirigida das regras em
  `src/core/jogo.ts` e `src/core/historico.ts`: placar, sequência,
  patente e validação do histórico precisam matar os mutantes.

## Diagnóstico quando algo quebra

- Cena aceita pagar com visor divergente do combinado: defeito grave
  de conteúdo. Confira o campo `decisao` da cena em
  `src/core/casos.ts` contra o sinal descrito e reproduza em teste
  em `tests/` antes de corrigir. Cena que ensina a entregar a senha
  sai do ar primeiro e volta corrigida depois.
- Histórico some ou a tela quebra ao abrir Meu histórico: a leitura
  em `src/core/historico.ts` valida registro a registro e transforma
  dado ilegível em lista vazia com aviso. Se a tela quebra, a
  validação foi contornada; teste com JSON adulterado na chave
  `olho-na-maquininha:historico:v1`.
- Placar não soma pontos de conferência ou a patente não sobe: as
  regras ficam em `src/core/jogo.ts`, separadas da interface em
  `src/ui/app.ts`. Corrija na regra e deixe a interface só exibir.
- Tecla de decisão não responde ou o foco some após avançar: confira
  os atalhos e o foco visível em `src/ui/app.ts` e rode
  `npm run teclado-check`. Quem joga só no teclado precisa terminar
  a sessão inteira sem mouse.
- Gate de frescor reprovando: a validade da fonte da Febraban
  venceu. Não prorrogue `validoAte` no escuro; revise os golpes
  citados, atualize as cenas afetadas e só então declare nova
  validade em `src/core/casos.ts`.

## Rollback e republicação

Versão com cena errada ou tela quebrada volta pela republicação do
artefato anterior: reverta o commit na branch principal e aguarde o
`.github/workflows/pages.yml` publicar de novo, conferindo na página
a cena corrigida e uma sessão curta completa. O drill exercitado em
`scripts/drill-rollback.mjs` mede esse retorno no CI, com registro
em `docs/DRILL-ROLLBACK.md` e meta de página saudável em até 60
segundos da detecção. O histórico local de quem joga não é tocado
pelo rollback, porque vive no navegador da pessoa; se uma versão
nova mudar o formato do registro, a validação antiga precisa
continuar aceitando ou descartando com aviso, nunca quebrando.
Release publicada com defeito sai em versão nova pela tag SemVer do
`.github/workflows/release.yml`, sem reescrever tag já publicada.

## Escalação: quando chamar uma pessoa

Mantenedor: Manoel Victor Duarte. Chame fora de hora apenas com o
jogo publicado inacessível ou ensinando a decisão errada em alguma
cena, existindo correção imediata possível e gente jogando naquele
período de compras, como registrado em `docs/SLO.md`. Falha
passageira de sonda vira tarefa priorizada, não chamado. Relato de
cena confusa ou de golpe novo entra como issue citando a fonte, com
data, para a cena ser refeita a partir de fato e não de impressão.
Suspeita de coleta de dado, que não deveria existir neste jogo,
escala direto ao mantenedor pelo canal privado de `SECURITY.md`.
