# Resposta a incidente

1. Confirmar o alcance: Pages, repositório, dependências ou workflows.
2. Conter: reverter o commit pelo histórico da API, desativar o
   workflow afetado e, se houver segredo exposto, rotacionar antes de
   qualquer outra coisa.
3. Corrigir na mesma passada, com teste que reproduz o problema.
4. Re-verificar CI no HEAD, Pages ao vivo e alertas abertos.
5. Registrar o ocorrido no CHANGELOG e neste arquivo, com data e causa.

Canal de reporte: ver [SECURITY.md](SECURITY.md).

## Comunicacao de incidente com dado pessoal (ESP-13, 2026-12-23)

Criterio do catalogo inserido em 2026-12-22. Fonte: LGPD, Lei
13.709/2018, artigo 48, e Resolucao CD/ANPD 15/2024.

1. Ao conhecer incidente de seguranca, avaliar na mesma passada se ha
   dado pessoal envolvido e risco ou dano relevante aos titulares.
   Neste produto: nenhum dado pessoal; historico de sessoes so no navegador da pessoa.
2. Se o criterio legal se aplicar, comunicar a ANPD e os titulares em
   ate tres dias uteis do conhecimento, com a natureza dos dados, os
   titulares afetados, as medidas adotadas e o canal de contato;
   complemento fundamentado entra depois, sem esperar o fechamento.
3. Registrar todo incidente, comunicado ou nao, com data, avaliacao,
   decisao e prova, e guardar o registro por no minimo cinco anos.
4. Sem dado pessoal envolvido, o registro declara isso com a prova da
   avaliacao, em vez de silenciar o incidente.
