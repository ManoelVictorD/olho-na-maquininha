# Runbook de operacao

Operacao do olho-na-maquininha: pagina estatica no GitHub Pages e
nenhum servico operado com dado de usuario; o historico fica no
aparelho de quem usa.

## Sinais

- Uptime horario em `.github/workflows/uptime.yml`: falha abre issue de
  alerta e a recuperacao fecha o ciclo.
- SLO numerico em `docs/SLO.md` e plano em `INCIDENT-RESPONSE.md`.
- security.txt publicado em `public/.well-known/security.txt`.

## Resposta

1. Confirmar o alcance: Pages, repositorio, dependencias ou workflows.
2. Conter: reverter o commit pelo historico, desativar o workflow
   afetado e rotacionar segredo exposto antes de qualquer outra coisa.
3. Rollback: republicar a versao anterior da pagina; o drill de
   rollback roda no CI com RTO medido (job Drill de rollback).
4. Corrigir na mesma passada, com teste que reproduz o problema.
5. Re-verificar CI no HEAD, Pages ao vivo e alertas abertos.
6. Registrar o ocorrido no CHANGELOG com data e causa.

## Release

Tag SemVer dispara `.github/workflows/release.yml` com SBOM SPDX e
atestacao de proveniencia. Correcao de release publicada sai em versao
nova, nunca reescrevendo a tag.
