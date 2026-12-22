# Retorno de versão (rollback)

O jogo é estático, sem banco, sem conta e sem dado de usuário no
servidor: o histórico de partidas mora só no navegador de quem joga.
Voltar de versão é republicar um estado anterior do repositório, sem
migração nenhuma.

## Quando voltar

- Página publicada quebrada, em branco ou com erro de console.
- Cena, decisão ou fonte errados no conteúdo publicado.
- Deploy que passou no CI mas regrediu no uso real (visual, teclado
  ou leitor de tela).

## Como voltar

1. Identificar o último commit bom na `main` (o anterior ao deploy
   defeituoso), conferindo o run verde do workflow de Pages dele.
2. Reexecutar o workflow `Deploy GitHub Pages` a partir desse commit
   (workflow_dispatch na referência escolhida) ou, se a `main` já
   avançou com o defeito, abrir commit de reversão (`git revert` do
   commit defeituoso) e deixar o push republicar. Nunca reescrever a
   história da `main`.
3. Conferir a página ao vivo como espectador: título, primeira ficha
   jogável e console sem erro. O health-check horário confirma em
   seguida; se ele abrir issue, fechar só depois da página no ar.
4. Registrar o ocorrido em `INCIDENT-RESPONSE.md` com causa, janela
   de exposição e a correção que entra depois, em commit novo com CI
   verde. Tag publicada não se apaga nem se move: correção sai em tag
   nova, com SBOM e atestação próprios.

## O que não volta

O histórico local de quem já jogou não é apagado pelo rollback: ele
fica no navegador e continua válido, porque o formato do histórico
não muda entre versões sem migração declarada no código.

## Drill exercitado

Este procedimento é exercitado de verdade pelo script de drill, que
publica o artefato, injeta uma versão defeituosa, confirma a
detecção pelo health-check, executa o retorno e mede o RTO. Roda no
CI em todo push (job `drill-rollback`) e a execução registrada com
data, tempos e resultado está em `docs/DRILL-ROLLBACK.md`.
