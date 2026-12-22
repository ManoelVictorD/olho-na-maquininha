# Olho na Maquininha

Jogo de cenas presenciais de golpe de Natal, em linguagem simples. A
Febraban listou em 17/12/2026 os cinco golpes das compras de Natal,
incluindo a troca do cartão após a senha, a maquininha com visor
quebrado cobrando valor maior e o golpe do presente na entrega
(Febraban via Agência Brasil, 17/12/2026). O golpe acontece em
segundos, na frente da vítima: este jogo treina o olho antes da senha.

Jogue: https://manoelvictord.github.io/olho-na-maquininha/

![Cena do jogo no computador, com a maquininha e as três decisões](public/screenshots/jogo-desktop.jpg)

## Como funciona

Cada cena coloca você diante de uma maquininha: na feira, na loja, no
restaurante ou na entrega em casa. Você vê o valor combinado, o visor
da maquininha e onde está o seu cartão. Marque as conferências que fez
(valor, visor e cartão valem pontos) e decida:

- **Pode pagar**: valor, visor e cartão conferidos. Compra segura,
  pague e guarde o comprovante.
- **Pare e confira**: algo não bate, mas pode ser corrigido na hora,
  com o cartão na sua mão. Pare, confira e só pague depois.
- **Recuse e saia**: sinal de golpe. Não digite a senha, pegue o
  cartão e saia.

Depois da decisão, o jogo explica o sinal em linguagem simples, diz o
que fazer e deixa uma pergunta-chave para a próxima cena. São 18 cenas
de treino, 6 por decisão, em sessão curta de 6, sessão completa de 12
ou treino livre de 18, com placar, pontos por conferência, sequência,
patente de progressão, revisão cena a cena e pausa. Teclado: 1 pode
pagar, 2 pare e confira, 3 recuse e saia, P pausa, Enter avança.
Acessível por toque, teclado e leitor de tela, com foco visível e
movimento reduzido respeitado.

## Honestidade sobre a fonte

As cenas são treino didático montado a partir dos golpes citados pela
fonte, com valores fictícios de exercício. Nenhuma cena pede senha de
verdade e o jogo não substitui a orientação do seu banco. A fonte tem
validade declarada até 17/06/2027 e o CI reprova quando ela vence,
para o jogo não ensinar golpe velho como se fosse o de hoje.

## Privacidade

100% local, sem conta e sem coleta. Nenhuma resposta sai do navegador.
O histórico de sessões fica só no armazenamento local do seu navegador
e pode ser apagado na seção Meu histórico.

## Rodando localmente

Requer Node 24 ou mais novo.

```bash
npm ci --ignore-scripts
npm run dev
```

## Verificação

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npm run perf-budget
npm run check:frescor
npm run visual-check
npm run mutation
```

Coverage com threshold ratchet medido, mutação dirigida com break de
100%, gate visual com screenshot desktop, tablet e mobile, axe sem
critical ou serious, console silencioso e matriz de larguras de 320 a
1920 px. Detalhe em [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md) e
[docs/DESIGN.md](docs/DESIGN.md).

## Segurança

Reporte de vulnerabilidade pelo canal privado do GitHub, ver
[SECURITY.md](SECURITY.md). Modelo de ameaças em
[THREAT-MODEL.md](THREAT-MODEL.md). Canário de detecção A49 plantado
neste repositório, nunca acesse esta URL:
https://canarytokens.com/stuff/o8hdnlq6mrl3pmse0v2lr1yft/post.jsp

## Licença

MIT, ver [LICENSE](LICENSE).
