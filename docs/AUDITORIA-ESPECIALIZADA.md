# Auditoria especializada do nascimento

Vereditos amarrados à árvore do HEAD publicado, com evidência por
disciplina. Referência, decisão e evidência completos em
docs/DESIGN.md e docs/ARSENAL-2026-12-22.md. Matriz de cobertura:
contemplado e inserido agora, nenhum item pulado.

- AUD-01 design e personalidade: PASSA. Identidade própria de balcão de feira noturno com maquininha, tokens versionados em src/index.css, folha de contato contra os jogos vizinhos de caixa de mensagens e ata registrada em docs/DESIGN.md, sem arquétipo repetido e sem paleta Armadaine, descritor em docs/interface-descritor.json.
- AUD-02 layout visual: PASSA. Screenshot desktop 1440, tablet 768 e mobile 390 olhados no nascimento, zero sobreposição, corte ou overflow, baselines versionadas em tests/visual-baselines e rubrica do gate visual verde.
- AUD-03 UX e navegação: PASSA. Percurso exercido nos 3 tamanhos: início, cena, conferências, decisão, retorno, pausa, fim, busca e histórico, teclado 1, 2, 3, P e Enter, estados completos e toque de pelo menos 44 px medido na matriz de larguras.
- AUD-04 acessibilidade e performance: PASSA. Axe sem critical ou serious nos 3 tamanhos, contraste AA nas cores das decisões sobre papel e ameixa, budget medido no nascimento e registrado no log do lote, CLS contido pelo estado carregando com altura própria.
- AUD-05 front-end e código: PASSA. Console zero provado no gate visual e no console-check, innerHTML proibido no ESLint e ausente no código, sem monolito de interface, lint e typecheck verdes, estados e dados extremos testados.
- AUD-06 back-end, dados e segurança: PASSA. Sem servidor nem API, dados dos casos versionados com fonte, data e frescor que reprova o CI, histórico local validado contra adulteração, CSP fechada, CodeQL e Semgrep no CI, suíte adversária em docs/TESTE-ADVERSARIO.md.
- AUD-07 full-stack e contratos: PASSA. Fluxo ponta a ponta no navegador real do gate visual, da cena ao fim do treino e ao histórico, contrato interno entre núcleo puro e interface coberto por testes de interface e E2E de sessão curta.
- AUD-08 arsenal aplicado: PASSA. Cadeia referência, decisão e evidência em docs/DESIGN.md e docs/ARSENAL-2026-12-22.md, com referências adotadas, adaptadas e rejeitadas com motivo, sem bolha e sem cópia sem licença.
- AUD-09 cético independente: PASSA. Segunda verificação refez testes, coverage, mutação, gate visual e leitura dos screenshots tentando refutar cada PASSA acima, conferiu resíduo de modelo zero no grep, canário presente sem acessar a URL e snapshot sincronizado com o HEAD.
