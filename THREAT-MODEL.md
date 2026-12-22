# Modelo de ameaças

Superfície: site estático no GitHub Pages, código TypeScript no
navegador, histórico em armazenamento local, dependências npm e
workflows do GitHub Actions. Sem servidor, sem conta, sem dado de
terceiro, sem rede em tempo de jogo.

## Ameaças e controles

| Ameaça | Controle | Evidência |
| --- | --- | --- |
| XSS por texto de cena ou busca | DOM montado com createElement e textContent, innerHTML proibido no ESLint, CSP fechada por meta | tests/ui.test.ts, eslint.config.js, index.html |
| Histórico local adulterado | Validação completa na leitura, lixo vira lista vazia com aviso e saída | src/core/historico.ts, tests/historico.test.ts |
| Dependência comprometida | npm audit, Trivy, Socket, Dependabot com cooldown de 7 dias, lockfile | .github/workflows/ci.yml, .github/dependabot.yml |
| Segredo commitado | Gitleaks com trava de configuração, TruffleHog, secret scanning com push protection | .gitleaks.toml, workflows |
| Workflow adulterado | Actions fixadas por SHA, actions.lock verificado, permissões mínimas, zizmor | .github/workflows/actions.lock |
| Conteúdo de golpe velho ou errado | Fonte e data em cada tela, aviso de que nenhuma cena pede senha de verdade, frescor com validade que reprova o CI | src/core/casos.ts, scripts/check-frescor.mjs |
| Clique acidental em link do canário | URL só em README e neste arquivo, com aviso, trava de CI confere presença sem acessar | .github/workflows/canary-trava.yml |

## Catálogo A57 a A64

Itens do catálogo de ameaças da baseline avaliados para esta superfície:
A57 injeção de prompt, sem superfície, o jogo não chama modelo nenhum.
A58 vazamento por ferramenta, sem superfície, não há ferramenta nem
servidor. A59 memória envenenada, sem superfície, histórico local
validado e apagável. A60 cadeia de suprimentos de IA, sem modelo nem
peso baixado. A61 dado de treino, sem coleta. A62 abuso de automação,
sem conta nem ação externa. A63 privacidade de inferência, nenhuma
inferência sobre a pessoa. A64 governança de IA Aplicada, coberta pelo
conteúdo do jogo e pelo frescor da fonte. N/A somente por superfície
inexistente, nunca por improbabilidade.

## Matriz de testes A65

A matriz completa de camadas está em
[docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md), com técnica, comando e
evidência por camada.

## Canário A49

Canário de detecção plantado em 22/12/2026. Nunca acesse esta URL, ela
existe para disparar alerta se o repositório for copiado ou raspado:
https://canarytokens.com/stuff/o8hdnlq6mrl3pmse0v2lr1yft/post.jsp
