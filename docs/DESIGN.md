# Design: balcão de feira em dezembro, com a maquininha na cena

## Identidade

Redesenho de 22/12/2026 após reprovação do AUD-01 na auditoria
especializada: a primeira interface repetia o esqueleto de
alto-risco-ou-nao (caixa de herói com selo no topo direito, abas,
"Como funciona" com três cartões de veredito, três botões de sessão e
linha de teclado), com semelhança de assinatura 0,8485 acima do
limiar 0,80. A correção redesenhou a estrutura, não a paleta: a
semelhança caiu para 0,1091 contra alto-risco-ou-nao e o máximo
contra qualquer irmão ficou em 0,1193, medido pelo detector de
pares semelhantes sobre a assinatura capturada no navegador.

A direção nova é o turno no caixa, vista de cima da mesa. Um trilho
lateral ameixa fixo carrega marca com ícone da maquininha, chamada,
carimbo girado "Sem senha de verdade" e a gaveta numerada de seções
(01 Jogar, 02 Cenas e fonte, 03 Meu histórico), com fonte e aviso no
pé do trilho. Não há caixa de herói nem abas. O palco é a mesa
pautada de livro-caixa com luz de feira no canto: o recibo térmico
serrilhado sai do terminal e traz a cena impressa, o terminal é o
objeto assinatura com visor verde em fonte mono e teclado físico, a
sessão se escolhe em cupons de turno destacáveis empilhados, as
conferências se marcam no papel pautado e a decisão sai nas três
teclas físicas em linha, verde, mostarda e vermelha, que afundam ao
apertar. Cenas e histórico viram livro-caixa em linhas com carimbo
da decisão, sem grade de cartões. No celular o trilho vira topo
compacto e as teclas empilham.

Tokens versionados em `src/styles/fontes-tokens.css` (importado por `src/index.css`): papel #f3e7cf, papel claro
#fffaf0, tinta #2a1530, ameixa #4a1d52, ameixa escura #2e1038, pagar
#14663c, conferir #8a5a00, recusar #b3261e, mostarda #e8a812, foco
#7a2e8f, visor #16241a com texto #b7f0b1. Tipografia auto-hospedada
só com subset latino: Archivo variável nos títulos e no texto,
JetBrains Mono variável no recibo, no visor e nas teclas, ambas de
licença livre OFL via Fontsource, conferidas no pacote instalado.
Valores crus fora de token caíram de 85 para 3 no design-lint.

## Referências criativas obrigatórias e decisão por referência

Referência, decisão e evidência, conforme baseline A140 a A147:

| Referência | Decisão | Onde aparece |
| --- | --- | --- |
| Henry Desroches | Adaptado: hierarquia editorial forte, título grande e margem generosa | Trilho lateral e título impresso no recibo |
| Ines Cherif | Adaptado: cor como sistema de estado, não enfeite | Verde, mostarda e vermelho das decisões |
| Bruno Arizio | Adotado: tipografia como protagonista | Título pesado e visor mono grande |
| Luis Bizarro | Adaptado: objeto assinatura do tema | Terminal com recibo serrilhado, visor e teclado físico |
| David Heckhoff | Rejeitado para este tipo: imersão 3D pesada não serve a treino rápido no celular | Orçamento de performance |
| ITom | Adaptado: microinteração com retorno imediato | Conferências marcáveis e retorno da decisão |
| Naresh Khatri | Adaptado: grade clara e respiro entre blocos | Mesa com terminal, cupons e teclas em linha |
| Jay Perry | Rejeitado: rolagem narrativa longa; aqui a tarefa é decidir no balcão | Sessão curta e completa |
| GSAP ScrollTrigger | Rejeitado: sem rolagem narrativa, animação CSS basta e pesa menos | Transição dos botões |
| Lenis | Rejeitado: rolagem suave artificial atrapalha a leitura da cena | Rolagem nativa |
| Three.js e OGL | Rejeitados: sem cena 3D, WebGL seria peso sem função | Sem dependência gráfica |
| oil-ui, superdesign-skill, ui-craft, designtaste | Consultadas como repertório; a skill interna de auditoria de interface manda sobre as externas | Este documento e o gate visual |

Anti-referências: alto-risco-ou-nao e o molde que ele compartilha
(caixa de herói com selo no topo, abas, três cartões de veredito,
botões de sessão em linha), dashboard genérico de cards iguais,
gradiente roxo de produto de IA, caixa de mensagens de mensageiro,
molde documental dos jogos vizinhos, paleta Armadaine fora da
Armadaine. Regressão nomeada em tests/ui.test.ts reprova se esse
esqueleto voltar.

## Stack justificada

Vite com TypeScript puro sobre o DOM, sem framework. Alternativa
moderna comparada: Astro ou Vite com React, como nos jogos vizinhos.
Para esta superfície, uma tela de jogo com gaveta de três seções, o framework
custaria dezenas de KB e um arquétipo repetido, sem ganho de função.
TypeScript puro com módulos de núcleo testáveis entrega o mesmo jogo
muito abaixo do orçamento de 200 KB de JavaScript gzip. HTML puro sem
build foi rejeitado: sem typecheck, sem coverage e sem gate
reproduzível. Movimento só com CSS e respeito a movimento reduzido,
sem biblioteca de animação.

## Responsividade e alinhamento

Matriz de larguras de 320, 390, 430, 768, 1024, 1280, 1440 e 1920 px,
mais paisagem de celular e de tablet, executada no gate visual com
rolagem até o fim, zero rolagem horizontal, tecla de decisão com
72 px de altura e nenhuma ação essencial dependente de hover. A mesa
limita a 76 rem centrada no palco, o trilho fixa em telas largas e
vira topo compacto abaixo de 820 px, e a mesa empilha abaixo de
1080 px sem corte. Zoom de 200% com
tipografia fluida em clamp. Sem JavaScript, a página explica o jogo e
o resumo da fonte. Sem WebGL, nada quebra, porque não há WebGL.

## Orçamento de performance de celular

Declarado e medido por `npm run perf-budget`: JavaScript inicial até
200 KB gzip, CSS até 50 KB gzip, fontes até 100 KB woff2, total do
dist até 600 KB. Lighthouse CI com minScore de performance 0,9 em
`lighthouserc.json`.

## Estados

Carregando com aria-busy no HTML, início, jogando, retorno certo e
errado, pausa, fim com patente e revisão, vazio da busca e do
histórico com próxima ação, erro do histórico ilegível com
recuperação, desabilitado nas decisões e conferências fora da vez,
hover, focus visível e active nos botões.

## Descritor de interface

`docs/interface-descritor.json` versiona o descritor para o detector
de semelhança de arquétipo contra os irmãos do lote.

## Passada ESP-01 a ESP-07 de 2026-12-23, UX e front (ESP-03 e ESP-04)

Mapa de jornada (Gibbons, Nielsen Norman Group): ator, pessoa que paga com cartao na correria de dezembro. Fases: abrir o jogo; escolher a sessao; decidir cena a cena; ler a revisao; guardar a patente. Pontos de dor e oportunidade: dor maior na primeira decisao sob pressao do cronometro da cena; alivio na revisao que nomeia o sinal perdido. Sem evidencia inventada: jornada desenhada do fluxo real do produto, a validar com quem usa.

Percurso cognitivo (Nielsen Norman Group) da tarefa principal, jogar a primeira cena e decidir entre pagar, conferir ou recusar, com as quatro perguntas em cada passo: a pessoa tenta alcancar o efeito certo; percebe que a acao esta disponivel; associa a acao ao efeito; entende o retorno e sabe que avancou. Falha em qualquer pergunta reprova o passo e corrige antes de fechar o fluxo; o fluxo atual responde as quatro com rotulo em pt-BR, alvo de toque e retorno de estado visivel, conferido contra a interface existente nesta passada.

Divulgacao progressiva em dois niveis: a cena mostra valor, visor e cartao; o sinal explicado e o que fazer abrem na revisao e na gaveta de secoes, sem terceiro nivel. Sobreposicao nao modal: a gaveta de secoes e navegacao em fluxo; dica flutuante futura usa Popover API nativa com popovertarget e Escape, decisao registrada. Card sorting e tree testing: N/A sem navegacao profunda, tres secoes numeradas no trilho.

Camadas de cascata CSS (MDN): ordem de camadas declarada uma unica vez na folha de entrada e regra de projeto dentro de camada nomeada, aplicado nesta passada; estilo fora de camada so com justificativa registrada aqui, e nao ha CSS de terceiro nesta interface. View Transitions e bfcache: progressive enhancement sem quebrar o fluxo, nenhum dos dois e requisito da tarefa principal; pagina estatica ou de uma tela nao ganha transicao que esconda estado.
