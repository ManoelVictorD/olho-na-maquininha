# Resposta a incidente

1. Confirmar o alcance: Pages, repositório, dependências ou workflows.
2. Conter: reverter o commit pelo histórico da API, desativar o
   workflow afetado e, se houver segredo exposto, rotacionar antes de
   qualquer outra coisa.
3. Corrigir na mesma passada, com teste que reproduz o problema.
4. Re-verificar CI no HEAD, Pages ao vivo e alertas abertos.
5. Registrar o ocorrido no CHANGELOG e neste arquivo, com data e causa.

Canal de reporte: ver [SECURITY.md](SECURITY.md).
