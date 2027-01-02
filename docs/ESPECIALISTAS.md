# Especialistas por disciplina: olho-na-maquininha

Vereditos conferidos na passada ESP-01 a ESP-07 de 22/12/2026, com a
numeração do ROSTER oficial (ESP-01 produto, ESP-02 arquitetura,
ESP-03 UX/UI, ESP-04 front-end, ESP-05 back-end/API, ESP-06
dados/BI, ESP-07 mobile, e assim por diante até ESP-21). A versão de
nascimento trazia os códigos fora do ROSTER; a evidência foi
preservada e redistribuída para o departamento certo nesta passada.
Amarração: árvore resultante desta passada, marcada pela tag v1.0.0
e pela release com SBOM; push novo invalida o veredito afetado.
N/A só por superfície inexistente, com o motivo na linha.

- ESP-01 Produto/requisitos: PASSA. Dor, persona, JTBD, North Star,
  métrica de guarda e critérios de aceite em `docs/PRODUTO.md`, com
  fonte nomeada e datada e aviso de que nenhuma cena pede senha de verdade.
- ESP-02 Arquitetura de software: PASSA. Núcleo puro em `src/core`
  e interface fina em `src/ui`, decisão em `docs/architecture.md`.
- ESP-03 UX/UI/design system: PASSA. Identidade de balcão de feira noturno com maquininha com tokens versionados em `docs/DESIGN.md`, estados
  completos e QA visual com baselines nos 3 tamanhos.
- ESP-04 Front-end: PASSA. TypeScript tipado, CSP fechada, sem
  innerHTML, console silencioso e axe sem critical ou serious.
- ESP-05 Back-end/API: N/A. Sem servidor, API ou banco: jogo
  estático 100% local, superfície inexistente.
- ESP-06 Dados/BI: PASSA. Cenas com fonte, data e validade que
  reprova o CI ao vencer, dicionário em
  `docs/DICIONARIO-DE-DADOS.md` e histórico local validado.
- ESP-07 Mobile/PWA: PASSA. Responsivo na matriz de 320 a 1920 px e
  paisagens, manifest instalável com ícones PNG, maskable distinto,
  shortcut para âncora real, screenshots do diálogo de instalação e
  service worker network-first; share_target N/A justificado em
  `docs/MOBILE.md`.
- ESP-08 Desktop: N/A. Sem aplicativo desktop; a web responsiva
  cobre computador, tablet e celular.
- ESP-09 IoT/embarcado: N/A. Sem firmware nem hardware.
- ESP-10 Cloud/DevOps/SRE: PASSA. GitHub Pages com uptime horário,
  security.txt, workflows pinados por SHA com actions.lock, SLO com
  alvo numérico e orçamento de erro em `docs/SLO.md` e retorno de
  versão em `docs/ROLLBACK.md` (passada ESP-08 a ESP-14 de
  22/12/2026, 13:30). Drill de rollback exercitado em 21/12/2026
  23:40 (horário do log da execução, conferido na passada
  ESP-08 a ESP-14 de 22/12/2026, 13:30): falha injetada no artefato do Pages, detecção pelo
  health-check, retorno ao artefato anterior e RTO medido de 0,012
  segundos, dentro do alvo de 60 segundos do SLO; script
  `scripts/drill-rollback.mjs` rodando no CI (job `drill-rollback`)
  e saída real registrada em `docs/DRILL-ROLLBACK.md`.
- ESP-11 Segurança ofensiva: PASSA. Teste adversário documentado e
  DAST ZAP com `fail_action: true`, gate de alerta alto e regras
  justificadas em `.zap/rules.tsv` (22/12/2026, 13:30).
- ESP-12 Segurança defensiva/AppSec: PASSA. CSP restritiva,
  Dependabot com cooldown e auditoria bloqueante, secret scanning
  com push protection ligados no repositório.
- ESP-13 Privacidade/LGPD/governança de IA: PASSA. Sem coleta, sem
  conta, histórico local apagável, `PRIVACY.md`; o produto ensina
  governança de IA sem usar modelo algum.
- ESP-14 QA/testes: PASSA. Unidade, interface, fuzz, mutação com
  break de 100%, regressão visual com teto de diff declarado.
- ESP-15 Performance: PASSA. Orçamento de celular declarado e
  medido no CI, fontes só latinas, Lighthouse com teto.
- ESP-16 Acessibilidade: PASSA. Skip link com âncora real, teclado
  completo, foco visível, movimento reduzido e axe no gate.
- ESP-17 Código limpo/higiene: PASSA. Lint, typecheck e formato
  reais que reprovam, sem travessão em material.
- ESP-18 Documentação/DX: PASSA. README com fonte e honestidade
  sobre o limite, matriz de testes, ameaça, design e produto.
- ESP-19 Release/supply chain: PASSA. Actions por SHA com
  actions.lock, SBOM na release da tag v1.0.0, Scorecard e retorno
  de versão em `docs/ROLLBACK.md` (republicação do commit bom ou
  commit de reversão, sem reescrever a main), exercitado pelo drill
  `scripts/drill-rollback.mjs` no CI com registro em
  `docs/DRILL-ROLLBACK.md`.
- ESP-20 Observabilidade/incidente: PASSA. Uptime de Pages,
  security.txt, `INCIDENT-RESPONSE.md` na raiz e SLO numérico em
  `docs/SLO.md`: disponibilidade de 99,5% das verificações horárias
  do mês (orçamento de erro de no máximo 3 verificações), peso no
  celular dentro do teto gzip e RTO de rollback de até 60 segundos.
- ESP-21 Dados/ML/IA: N/A. Nenhum modelo, inferência ou dado de
  treino neste produto; inteligência artificial é o tema do jogo,
  não um componente dele.

## Revalidacao ESP-15 a ESP-21 (22/12/2026, passada das 16:30)

Conferencia ao vivo sobre o HEAD 31b1956852 (arvore remota, workflows e
check-runs verdes), frente E do lote de 22/12. Correcao aplicada nesta
passada onde faltava, um commit por repo. Veredito sem prova nao conta:
cada linha cita o arquivo ou job conferido.

- ESP-15 Performance: PASSA. `scripts/perf-budget.mjs` via npm run perf-budget no CI e job Elevacao ESP verde no HEAD.
- ESP-16 Acessibilidade: PASSA. axe no job Elevacao ESP e teclado em `scripts/teclado-check.mjs`.
- ESP-17 Codigo limpo e higiene: PASSA. job lint + testes + build verde, npm run lint e typecheck.
- ESP-18 Documentacao e DX: PASSA. README com exemplo executavel em
  bloco de codigo, SECURITY.md, CHANGELOG.md e CONTRIBUTING.md na raiz
  e `llms.txt` criado nesta passada na raiz do repositorio, com links
  para as paginas em Markdown (baseline A159).
- ESP-19 Release e supply chain: PASSA. `.github/workflows/release.yml` com SBOM SPDX e attestations write, job SBOM (CycloneDX) verde e drill de rollback com RTO medido.
- ESP-20 Observabilidade e incidente: PASSA. `.github/workflows/uptime.yml`, `docs/SLO.md`, `INCIDENT-RESPONSE.md`, security.txt publicado e `docs/RUNBOOK.md` criado nesta passada.
- ESP-21 Dados, ML e IA Aplicada: N/A justificado: nenhum modelo, inferencia ou dado de treinamento.

## Passada ESP-01 a ESP-07 de 2026-12-23

Base conferida ao vivo no HEAD remoto `0e61ea335f94f7e15b723c2cc582c796927c27de` antes desta passada, snapshot local identico ao remoto pelo dry-run do api_push.py. Vereditos abaixo valem para a arvore resultante desta passada; o SHA final esta no relatorio da passada no goal do programa.

| Codigo | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | JTBD, North Star, guarda, OST com tres solucoes e teste de suposicao, Kano como hipotese sem amostra e CD3 sem numero inventado em docs/PRODUTO.md |
| ESP-02 | Arquitetura de software | PASSA | mapa de contextos, topologia de times e N/A justificados de CQRS, toggles e saga em docs/architecture.md, ADR existente conferido onde ha |
| ESP-03 | UX/UI/design system | PASSA | identidade propria e referencias em docs/DESIGN.md, mapa de jornada, percurso cognitivo com quatro perguntas e divulgacao progressiva registrados |
| ESP-04 | Front-end | PASSA | schema.org, Open Graph, sitemap e robots conferidos na pagina servida, console sem log no HTML, camadas de cascata CSS aplicadas na folha de entrada |
| ESP-05 | Back-end/API | N/A | N/A por superficie inexistente: jogo estatico sem servidor, sem API e sem conta. If-Match e OpenAPI nao tem recurso onde atuar. |
| ESP-06 | Dados/BI | PASSA | dicionario com grao, camada semantica de definicao unica e decisao de variacao lenta tipo 2 em docs/DICIONARIO-DE-DADOS.md |
| ESP-07 | Mobile/PWA | PASSA | manifest completo ou N/A explicito de instalavel e share_target, armazenamento persistente e sincronizacao periodica decididos em docs/MOBILE.md |

## Passada ESP-08 a ESP-14 de 2026-12-23 (13:30, frente lote)

Conferencia sobre o HEAD remoto `98be5fde84e60d1810b7a47892ec12ac1c04e58f` lido ao vivo antes de
editar, com snapshot local identico e diff vazio. Catalogo de boas
praticas, secoes ESP-08 a ESP-14, cruzado pratica a pratica contra a
superficie real: jogo estatico no navegador, sem servidor, sem conta e sem coleta. Veredito sem prova nao conta; N/A so
por superficie inexistente, com o motivo na linha.

| Codigo | Catalogo para decisao | Veredito e evidencia |
|---|---|---|
| ESP-08 Desktop | Electron endurecido e particao de sessao por contexto (inserido em 2026-12-22, documentacao do Electron, session e clearStorageData) | N/A justificado: sem aplicativo desktop empacotado, superficie inexistente |
| ESP-09 IoT/embarcados | Validacao de todo dado de entrada do dispositivo por tamanho, estrutura e conteudo (inserido em 2026-12-22, ETSI EN 303 645, provisao 5.13) | N/A justificado: sem firmware, sensor ou hardware proprio, superficie inexistente |
| ESP-10 Cloud/DevOps/SRE | SLO com orcamento de erro, rollback exercitado e postmortem sem culpa (inserido em 2026-12-22, Google SRE Book, capitulo 15) | PASSA: `docs/SLO.md`, `docs/ROLLBACK.md` e `docs/RUNBOOK.md` conferidos, com postmortem sem culpa registrado onde faltava nesta passada |
| ESP-11 Seguranca ofensiva | Engano de cache web e confusao de caminho pelo caminho real (inserido em 2026-12-22, OWASP Cheat Sheet Series, Web Cache Security) | N/A justificado para engano de cache: sem rota autenticada, sem sessao e sem resposta privada para cache compartilhado guardar; pagina estatica publica |
| ESP-12 Seguranca defensiva/AppSec | DAST ZAP com fail_action e instalacao Python com verificacao de hash onde houver requirements (inserido em 2026-12-22, documentacao oficial do pip, Secure installs) | PASSA: ZAP com fail_action true conferido em `.github/workflows/zap.yml`; sem requirements Python, hash de pip e N/A por superficie inexistente |
| ESP-13 Privacidade/LGPD/governanca de IA Aplicada | Plano de comunicacao de incidente com dado pessoal (inserido em 2026-12-22, LGPD artigo 48 e Resolucao CD/ANPD 15/2024) | PASSA aplicado nesta passada em `INCIDENT-RESPONSE.md`: avaliacao de risco, comunicacao em ate tres dias uteis quando o criterio legal se aplicar e registro de todo incidente por no minimo cinco anos; `PRIVACY.md` conferido |
| ESP-14 QA todas as camadas | Teste de confirmacao e de regressao apos correcao de defeito (inserido em 2026-12-22, ISTQB CTFL v4.0, secao 2.2.3) | PASSA aplicado nesta passada em `docs/MATRIZ-TESTES.md`, com conferencia de zero GAP aberto real na matriz |

## ESP-01 Produto: passada de 26/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `36a795221d6cc5970641502f623b4d494dc901a7` e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 26/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão, pré-mortem com 5 causas com mitigação, sinal ou decisão e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com importância, evidência, teste do quadrante importante sem evidência e decisão registrada, e mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição testável. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto, passada de 29/12/2026

Base relida no remoto antes da edição: `639579cc2dee` (`639579cc2dee05dbcca474c81e6b311429481e18`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: teste de porta falsa com funcionalidade candidata específica deste produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada da porta ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, perfil e amostra alvo como estimativa, as quatro perguntas abertas, critério para resposta inválida fora das curvas, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo somente como referência de percepção e decisão cruzada com custo, margem e teste real de compra. Nenhum número, demanda, amostra ou preço inventado como fato; estimativa declarada como estimativa e coleta não executada registrada como tal. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada ESP-08 a ESP-14 de 2026-12-30 (13:30, frente A, práticas A196)

Base relida no remoto antes da edição: `ae1dd55e57be24b03ca60f41b5736e0a07839dfc`. ESP-10 PASSA em `docs/SLO.md`: queima do orçamento de 0,5% em
janelas longa e curta, com a granularidade honesta da sonda
horária e tarefa priorizada já na segunda falha do mês. ESP-13
PASSA em `PRIVACY.md` sobre o histórico local de sessões, sem
cópia fora do navegador. ESP-14 PASSA em `tests/pares-a196.test.ts`
com pares de nível, semente, acerto e conferências. ESP-08 N/A:
jogo de navegador sem aplicativo desktop para macOS, buscado em
dependências e empacotamento. ESP-09 N/A: nenhum firmware ou
dispositivo próprio, a maquininha é cena do jogo, não hardware.
ESP-11 N/A: sem servidor nem rota que mude estado, nada para
adulterar método. ESP-12 N/A: nenhuma vulnerabilidade confirmada
própria no histórico nem no SECURITY.md até esta base.
Sem declaração de conformidade integral da frota.

## ESP-15 a ESP-21 (2026-12-31)

Aqui o prejuizo acontece em segundos, com a maquininha na mao e a
senha digitada: o jogo treina o olho antes desse instante. Matriz
conferida nesta passada:

| Pratica | Veredito | Evidencia |
| --- | --- | --- |
| ESP-15 imagem responsiva | N/A | busca por img, picture, fundo raster e new Image sem imagem de conteudo; cena desenhada na pagina e captura so no README |
| ESP-16 titulo por vista | PASSA | index.html intitula a conferencia antes da senha; cenas sao etapas da mesma tela |
| ESP-17 excecao nao ignorada | PASSA | registro do service worker justificado no lugar; arquivo ilegivel do check-links idem |
| ESP-18 ambiente documentado | PASSA | .env.example novo so com variaveis de ferramenta; .env ja protegido no .gitignore |
| ESP-19 revisao de dependencia | PASSA | dependency review so em pull_request, fail-on-severity high, action fixada por SHA |
| ESP-20 alerta acionavel | PASSA | criterio de chamado proprio em docs/SLO.md para o jogo publicado |
| ESP-21 esquema de dados de modelo | N/A | sem treino, inferencia ou biblioteca de modelo; cenas e vereditos sao regras escritas |

Nao ha conta, servidor nem segredo para documentar: o exemplo de
ambiente cobre apenas o navegador das conferencias e a regravacao
deliberada das baselines. As cenas do golpe sao composicao da
propria pagina, sem fotografia de conteudo, e nenhum veredito do
jogo nasce de modelo estatistico.

## ESP-01 Produto, passada de 02/01/2027

Base relida no remoto antes da edição: `44981f69e537` (`44981f69e5378a9d8d61a6b1cf72c396fc1b4335`). Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, com as cinco práticas que faltavam para fechar as 14 práticas ESP-01: análise conjunta de escolha com atributos e níveis do produto real, proibição declarada, hipótese registrada antes da coleta e leitura por utilidades parciais só depois dela, sem coleta afirmada; priorização MoSCoW por prazo fixo com data nomeada, repartição de esforço declarada como estimativa e exclusões registradas; pontuação RICE das iniciativas candidatas com alcance declarado como estimativa de planejamento, impacto na escala fixa, confiança por evidência, esforço em pessoas-mês, cenas de Pix presencial com QR trocado e comprovante falso na tela do golpista no topo e limiar de corte de 300 pontos; OKR do ciclo primeiro trimestre de 2027 com objetivo de comprador confere valor, visor e cartão antes da senha e recusa sem medo quando algo não bate, três resultados-chave com partida verificável no estado atual, meta e evidência; e mapeamento de histórias do usuário (story mapping, A206) da pessoa que vive o produto, de ouvir o valor combinado e ver a maquininha estendida até pagar só com tudo conferido, ou recusar e sair com o cartão na mão, com espinha dorsal de passos em verbo, detalhes pendurados por prioridade, cortes de entrega que atravessam a jornada e lacuna nomeada. Nenhum número de cliente, demanda ou uso afirmado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.
