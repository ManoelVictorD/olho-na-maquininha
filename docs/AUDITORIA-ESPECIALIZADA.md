# Auditoria especializada do nascimento

Vereditos amarrados à árvore do HEAD publicado, com evidência por
disciplina. Referência, decisão e evidência completos em
docs/DESIGN.md e docs/ARSENAL-2026-12-22.md. Matriz de cobertura:
contemplado e inserido agora, nenhum item pulado.

- AUD-01 design e personalidade: PASSA. Identidade própria de balcão de feira noturno com maquininha, tokens versionados em src/styles/fontes-tokens.css, importado por src/index.css após a extração do monolito de estilo de 979 linhas em 2026-12-22, sem mudança visual, folha de contato contra os jogos vizinhos de caixa de mensagens e ata registrada em docs/DESIGN.md, sem arquétipo repetido e sem paleta Armadaine, descritor em docs/interface-descritor.json.
- AUD-02 layout visual: PASSA. Screenshot desktop 1440, tablet 768 e mobile 390 olhados no nascimento, zero sobreposição, corte ou overflow, baselines versionadas em tests/visual-baselines e rubrica do gate visual verde.
- AUD-03 UX e navegação: PASSA. Percurso exercido nos 3 tamanhos: início, cena, conferências, decisão, retorno, pausa, fim, busca e histórico, teclado 1, 2, 3, P e Enter, estados completos e toque de pelo menos 44 px medido na matriz de larguras.
- AUD-04 acessibilidade e performance: PASSA. Axe sem critical ou serious nos 3 tamanhos, contraste AA nas cores das decisões sobre papel e ameixa, budget medido no nascimento e registrado no log do lote, CLS contido pelo estado carregando com altura própria.
- AUD-05 front-end e código: PASSA. Console zero provado no gate visual e no console-check, innerHTML proibido no ESLint e ausente no código, sem monolito de interface, lint e typecheck verdes, estados e dados extremos testados.
- AUD-06 back-end, dados e segurança: PASSA. Sem servidor nem API, dados dos casos versionados com fonte, data e frescor que reprova o CI, histórico local validado contra adulteração, CSP fechada, CodeQL e Semgrep no CI, suíte adversária em docs/TESTE-ADVERSARIO.md.
- AUD-07 full-stack e contratos: PASSA. Fluxo ponta a ponta no navegador real do gate visual, da cena ao fim do treino e ao histórico, contrato interno entre núcleo puro e interface coberto por testes de interface e E2E de sessão curta.
- AUD-08 arsenal aplicado: PASSA. Cadeia referência, decisão e evidência em docs/DESIGN.md e docs/ARSENAL-2026-12-22.md, com referências adotadas, adaptadas e rejeitadas com motivo, sem bolha e sem cópia sem licença.
- AUD-09 cético independente: PASSA. Segunda verificação refez testes, coverage, mutação, gate visual e leitura dos screenshots tentando refutar cada PASSA acima, conferiu resíduo de modelo zero no grep, canário presente sem acessar a URL e snapshot sincronizado com o HEAD.

## Auditoria especializada de 2026-12-22, correção do AUD-01

A auditoria especializada das 05:30 reprovou o AUD-01: semelhança de
assinatura 0,8485 com alto-risco-ou-nao, acima do limiar 0,80, com o
mesmo esqueleto confirmado no olho (caixa de herói com selo no topo
direito, abas, "Como funciona" com três cartões de veredito, três
botões de sessão e linha de teclado). A correção redesenhou a
estrutura para o turno no caixa descrito em docs/DESIGN.md, mantendo
funcionalidade, conteúdo, acessibilidade, testes e gates. Evidência
medida localmente sobre o dist servido, nas larguras 320, 390, 768 e
1440 px, início e cena:

- AUD-01 design e personalidade: PASSA. Semelhança nova 0,1091
  contra alto-risco-ou-nao e máximo 0,1193 contra qualquer um dos
  149 irmãos comparados, pelo detector de pares semelhantes sobre a
  assinatura capturada. Trilho lateral com gaveta numerada, recibo
  serrilhado, terminal, cupons de turno, teclas físicas e
  livro-caixa; anti-referência registrada e regressão nomeada em
  tests/ui.test.ts.
- AUD-02 layout visual: PASSA. Capturas de início e cena olhadas nas
  quatro larguras, overflow horizontal zero em todas, sem
  sobreposição nem corte; baselines visuais regravadas e gate visual
  verde na matriz completa de larguras e paisagens.
- AUD-03 UX e navegação: PASSA. Percurso completo exercido (início,
  cena, conferências, decisão, retorno, pausa, fim, busca e
  histórico), gaveta numerada própria, teclas de decisão com 72 px
  de altura, teclado 1, 2, 3, P e Enter e foco visível conferidos
  pelo teclado-check.
- AUD-04 acessibilidade e performance: PASSA. Axe sem violações no
  início e na cena nas quatro larguras, CLS máximo 0,0003, orçamento
  de performance aprovado (JavaScript, CSS, fontes e total do dist
  dentro do teto).
- AUD-05 front-end e código: PASSA. Console zero no jogo completo,
  innerHTML ausente, lint e typecheck verdes, design-lint com
  valores crus fora de token caindo de 85 para 3.
- AUD-06 back-end, dados e segurança: PASSA. Sem servidor nem API,
  nada mudou em dados, fonte, frescor, histórico local validado nem
  CSP; check de frescor verde.
- AUD-07 full-stack e contratos: PASSA. Suíte completa verde com 41
  testes, incluindo as duas regressões do arquétipo, e fluxo ponta a
  ponta no navegador real do gate visual e do console-check.
- AUD-08 arsenal aplicado: PASSA. Referência, decisão e evidência
  atualizados em docs/DESIGN.md com a anti-referência nomeada, e
  descritor de interface versionado com o arquétipo novo.
- AUD-09 cético independente: PASSA. Segunda verificação refez
  testes, build, lint, design-lint, gate visual, console, teclado e
  a medição de semelhança contra o conjunto inteiro tentando refutar
  cada PASSA acima, sem encontrar o esqueleto antigo em código,
  testes ou scripts.
