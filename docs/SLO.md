# Objetivo de nível de serviço (SLO)

Serviço: jogo estático publicado no GitHub Pages em
https://manoelvictord.github.io/olho-na-maquininha/, sem servidor,
sem conta e sem coleta. O compromisso é a página no ar, correta e
dentro do orçamento de peso, medido pelo que o repositório já roda.

## Indicadores e alvos

| Indicador | Como mede | Alvo |
|---|---|---|
| Disponibilidade da página | Health-check horário em `.github/workflows/uptime.yml`: HTTP 200 com o título esperado e `security.txt` respondendo 200 | 99,5% das verificações do mês aprovadas |
| Correção do conteúdo | Gate de frescor (`npm run check:frescor`) com validade declarada da fonte; vencida, o CI reprova | 100% dos deploys com fonte dentro da validade |
| Peso no celular | `scripts/perf-budget.mjs` sobre o `dist` real em gzip: JavaScript até 200 KB, CSS até 50 KB, fontes até 100 KB, total até 600 KB | 100% dos deploys dentro do teto |
| Qualidade do deploy | CI e workflow de Pages verdes no HEAD publicado, incluindo testes, axe e console silencioso | Nenhum deploy com CI vermelho |
| RTO de rollback | Drill exercitado `scripts/drill-rollback.mjs` no CI (job `drill-rollback`): falha injetada, detecção pelo health-check e republicação do artefato anterior, com registro em `docs/DRILL-ROLLBACK.md` | Mecanismo de retorno em até 60 segundos da detecção à página saudável |

## Orçamento de erro

A janela é o mês civil. Com verificação de hora em hora, um mês tem
cerca de 730 verificações; o alvo de 99,5% admite no máximo 3
verificações reprovadas no mês (cerca de 3,6 horas de indisponibilidade
detectada). Estourado o orçamento, a prioridade vira restaurar e
entender a causa antes de qualquer mudança nova de conteúdo, e a
ocorrência entra no registro de incidente (`INCIDENT-RESPONSE.md`).

## Limites honestos da medição

A sonda é horária e externa (runner do GitHub Actions): ela prova que
a página respondeu naquela hora, não mede latência de usuário real
nem cobre queda entre duas verificações. Latência de carregamento é
controlada pelo orçamento de peso acima e pelo Lighthouse no CI, não
por telemetria, porque o jogo não coleta nada de quem joga.

## Alerta de queima em múltiplas janelas (A196, ESP-10)

Serviço medido: o jogo estático das cenas de golpe publicado no GitHub Pages. Sonda: health-check horário com título esperado e security.txt respondendo 200. Orçamento de erro da
janela de 30 dias: 0,5% das verificações do mês, no máximo 3 reprovações. Taxa de queima é a razão entre a
taxa de erro observada na janela e a taxa admitida pelo orçamento;
queima 1 consome o orçamento exatamente no ritmo da janela.

| Severidade | Janela longa | Janela curta | Limiar nas duas | Ação |
| --- | --- | --- | --- | --- |
| Chamado imediato | 1 h | 5 min | queima acima de 14,4 | tratar como incidente em curso e abrir o procedimento de resposta |
| Chamado imediato | 6 h | 30 min | queima acima de 6 | incidente, com congelamento de mudança nova até estabilizar |
| Tarefa priorizada | 24 h | 2 h | queima acima de 3 | correção na frente da fila, sem chamado fora de hora |
| Tarefa de revisão | 72 h | 6 h | queima acima de 1 | revisar causa e orçamento antes de gastar o restante |

A janela curta é um doze avos da longa e precisa confirmar a longa:
alerta só dispara com as duas acima do limiar, para uma falha já
recuperada não acordar ninguém e uma falha nova não esperar a
janela longa fechar. Com sonda horária, chamado imediato exige reprovação repetida confirmada na janela curta equivalente, e o orçamento pequeno de 3 falhas faz a tarefa priorizada disparar já na segunda falha do mês. A cada disparo registram-se precisão
(alerta verdadeiro ou falso), cobertura (incidente detectado ou
perdido), tempo até detectar e tempo até rearmar depois da
recuperação; limiar sem essas quatro medidas revisadas na rotação
de especialistas é considerado não calibrado. Fonte do método:
Google SRE Workbook, capítulo 5, Alerting on SLOs.

## Quando chamar uma pessoa (ESP-20, 2026-12-31)

Pessoa chamada apenas com o jogo publicado inacessivel ou ensinando
a decisao errada numa cena, existindo correcao imediata possivel
(republicar, reverter a cena, tirar a versao do ar) e gente jogando
naquele periodo de compras. Falha passageira de sonda vira tarefa:
chamado fora de hora por ruido faz o proximo alerta, o da cena que
ensina a entregar a senha, ser tratado como mais um exagero.
