# Segurança

Reporte vulnerabilidade pelo canal privado do GitHub:
https://github.com/ManoelVictorD/olho-na-maquininha/security/advisories/new

Não abra issue pública com detalhe explorável antes da correção. O
retorno inicial acontece em até 7 dias. Este é um jogo estático, sem
servidor, sem conta e sem coleta de dados: a superfície é o código do
navegador, as dependências e a cadeia de publicação.

Controles ativos: CodeQL e Semgrep, Gitleaks e TruffleHog, Trivy,
auditoria de dependências, Dependabot com quarentena, secret scanning
com push protection, actions fixadas por SHA com actions.lock, ZAP
baseline semanal e canário de detecção A49. Ver
[THREAT-MODEL.md](THREAT-MODEL.md).
