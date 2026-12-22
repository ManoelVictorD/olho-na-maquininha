# Drill de rollback exercitado (ESP-10)

Exercício real, não só procedimento escrito: o artefato que o GitHub
Pages publica (`dist/` gerado por `npm run build`, o mesmo que `pages.yml` envia) sobe num servidor local descartável, uma
versão defeituosa é publicada por cima, o health-check com o mesmo
critério do monitoramento horário (`uptime.yml`: título esperado na
página e `security.txt` respondendo 200) reprova a versão defeituosa,
o rollback republica o artefato anterior por troca atômica de
ponteiro e a saúde é verificada de novo. O RTO é medido em segundos,
da detecção da falha até a página saudável.

Script reproduzível: `npm run build && node scripts/drill-rollback.mjs`. O mesmo script roda no CI em todo
push e pull request (job `drill-rollback` em
`.github/workflows/ci.yml`) e reprova o CI se a detecção ou o
rollback falharem.

Limite honesto: o drill mede o mecanismo de retorno do artefato. No
incidente real somam-se a detecção pela sonda horária (até 1 hora) e
a propagação do deploy no GitHub Pages (minutos), que são do
provedor e não deste repositório; o procedimento completo está em
`docs/ROLLBACK.md` e o alvo de RTO do mecanismo está em
`docs/SLO.md`.

## Execução registrada em 21/12/2026, 23:40 (America/Sao_Paulo)

```text
[2026-12-22T02:40:51.904Z] deploy da versao anterior: saudavel (titulo esperado e security.txt 200)
[2026-12-22T02:40:51.912Z] falha injetada detectada: health-check reprovou a versao defeituosa
[2026-12-22T02:40:51.916Z] rollback concluido: pagina saudavel de novo
RTO_SEGUNDOS: 0.012
TEMPO_TOTAL_SEGUNDOS: 0.045
RESULTADO: PASSA
```

Resultado: PASSA, RTO medido de 0,012 segundos, dentro do alvo de
até 60 segundos para o mecanismo de rollback declarado no SLO.
