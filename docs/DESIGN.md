# Design: balcão de feira em dezembro, com a maquininha na cena

## Identidade

O jogo é um balcão de feira em noite de dezembro: cabeçalho ameixa
escuro como o céu da noite, mostarda das luzinhas, coral do alerta e
papel de recibo no fundo. A cena à esquerda traz a maquininha como
objeto assinatura: visor verde em fonte mono com o valor que ela
mostra, valor combinado e onde está o cartão em fichas de recibo, e o
teclado desenhado em grade. À direita, as três conferências marcáveis
(valor, visor, cartão) e três botões sólidos de decisão, verde para
pagar, mostarda para conferir e vermelho para recusar. Nada de card
genérico, nada de paleta Armadaine, nada de molde documental nem de
caixa de mensagens dos jogos vizinhos: aqui a estrutura é cena mais
maquininha mais decisão.

Tokens versionados em `src/index.css`: papel #f6ecd9, papel claro
#fff8ea, tinta #2a1530, ameixa #4a1d52, ameixa escura #33123c, pagar
#14663c, conferir #8a5a00, recusar #b3261e, mostarda #e8a812, foco
#7a2e8f, visor #1d2b1e com texto #b7f0b1. Tipografia auto-hospedada só
com subset latino: Archivo variável nos títulos e no texto, JetBrains
Mono variável no visor e no teclado, ambas de licença livre OFL via
Fontsource, conferidas no pacote instalado.

## Referências criativas obrigatórias e decisão por referência

Referência, decisão e evidência, conforme baseline A140 a A147:

| Referência | Decisão | Onde aparece |
| --- | --- | --- |
| Henry Desroches | Adaptado: hierarquia editorial forte, título grande e margem generosa | Cabeçalho noturno e título da cena |
| Ines Cherif | Adaptado: cor como sistema de estado, não enfeite | Verde, mostarda e vermelho das decisões |
| Bruno Arizio | Adotado: tipografia como protagonista | Título pesado e visor mono grande |
| Luis Bizarro | Adaptado: objeto assinatura do tema | Maquininha com visor, dados e teclado |
| David Heckhoff | Rejeitado para este tipo: imersão 3D pesada não serve a treino rápido no celular | Orçamento de performance |
| ITom | Adaptado: microinteração com retorno imediato | Conferências marcáveis e retorno da decisão |
| Naresh Khatri | Adaptado: grade clara e respiro entre blocos | Grade cena e decisões |
| Jay Perry | Rejeitado: rolagem narrativa longa; aqui a tarefa é decidir no balcão | Sessão curta e completa |
| GSAP ScrollTrigger | Rejeitado: sem rolagem narrativa, animação CSS basta e pesa menos | Transição dos botões |
| Lenis | Rejeitado: rolagem suave artificial atrapalha a leitura da cena | Rolagem nativa |
| Three.js e OGL | Rejeitados: sem cena 3D, WebGL seria peso sem função | Sem dependência gráfica |
| oil-ui, superdesign-skill, ui-craft, designtaste | Consultadas como repertório; a skill interna de auditoria de interface manda sobre as externas | Este documento e o gate visual |

Anti-referências: dashboard genérico de cards iguais, gradiente roxo de
produto de IA, caixa de mensagens de mensageiro, molde documental dos jogos vizinhos, paleta Armadaine fora da Armadaine.

## Stack justificada

Vite com TypeScript puro sobre o DOM, sem framework. Alternativa
moderna comparada: Astro ou Vite com React, como nos jogos vizinhos.
Para esta superfície, uma tela de jogo com três abas, o framework
custaria dezenas de KB e um arquétipo repetido, sem ganho de função.
TypeScript puro com módulos de núcleo testáveis entrega o mesmo jogo
muito abaixo do orçamento de 200 KB de JavaScript gzip. HTML puro sem
build foi rejeitado: sem typecheck, sem coverage e sem gate
reproduzível. Movimento só com CSS e respeito a movimento reduzido,
sem biblioteca de animação.

## Responsividade e alinhamento

Matriz de larguras de 320, 390, 430, 768, 1024, 1280, 1440 e 1920 px,
mais paisagem de celular e de tablet, executada no gate visual com
rolagem até o fim, zero rolagem horizontal, botão de decisão com pelo
menos 44 px de altura e nenhuma ação essencial dependente de hover.
Margens pareadas pelo contêiner único de 72 rem e pela grade cena e
decisões, que empilha no celular sem corte. Zoom de 200% com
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
