# Dicionário de dados (ESP-06)

## Cenas de treino (`src/core/casos.ts`)

18 cenas, 6 por decisão, treino didático montado a partir dos golpes
citados pela fonte (Febraban via Agência Brasil, 17/12/2026), com
valores fictícios de exercício.

| Campo | Tipo | Significado |
|---|---|---|
| `id` | texto kebab-case | Identificador estável da cena |
| `local` | texto | Onde a cena acontece, como feira ou entrega |
| `titulo` | texto | Nome curto da cena |
| `cenario` | texto | Descrição da cena em linguagem simples |
| `combinado` | texto | Valor combinado antes do pagamento |
| `visor` | texto | O que o visor da maquininha mostra |
| `cartao` | texto | Onde está o cartão do jogador |
| `decisao` | `pagar`, `conferir` ou `recusar` | Gabarito da decisão |
| `sinal` | texto | Explicação do sinal, sem juridiquês |
| `oQueFazer` | texto | Conduta recomendada na cena |
| `perguntaChave` | texto | Pergunta para decidir a próxima cena sozinho |

Fonte com nome, data, atualização e validade em `FONTE` no mesmo
arquivo; o frescor reprova o CI quando a validade vence
(17/06/2027), para o jogo nunca ensinar golpe velho em silêncio.

## Histórico local (`src/core/historico.ts`)

Só no navegador, chave `olho-na-maquininha:historico:v1`, no máximo 20
registros, apagável pela interface. Nenhum dado sai do aparelho.

| Campo | Tipo | Significado |
|---|---|---|
| `data` | texto ISO | Quando a sessão terminou |
| `nivel` | texto até 40 caracteres | Sessão curta, completa ou treino livre |
| `acertos` | inteiro | Decisões certas da sessão |
| `total` | inteiro de 1 a 100 | Cenas jogadas na sessão |
| `percentual` | inteiro de 0 a 100 | Acerto percentual da sessão |

Leitura valida campo a campo: registro adulterado ou antigo é
descartado com aviso, nunca quebra a tela nem entra no placar.

## Passada ESP-01 a ESP-07 de 2026-12-23, dados (ESP-06)

Grao declarado: uma linha por cena no catalogo e uma linha por sessao concluida no historico local. Camada semantica: acerto, conferencia e patente tem definicao unica neste dicionario; placar, revisao e historico leem a mesma definicao. Dimensao de variacao lenta tipo 2: N/A por superficie inexistente, sem armazem analitico nem dimensao historica; cena corrigida entra com fonte e validade novas no catalogo versionado.

Contrato de dados: campo novo ou renomeado atualiza este dicionario e o teste de contrato na mesma passada; divergencia entre dado e definicao reprova no CI onde ha suite de contrato.
