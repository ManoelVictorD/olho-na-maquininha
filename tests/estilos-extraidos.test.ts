// @vitest-environment node
// Regressão nomeada pelo erro (auditoria quíntupla 2026-12-22):
// higiene-codigo-limpo reprovou src/index.css como monolito de estilo
// de 979 linhas, acima do teto de 800 sem justificativa. A correção
// extraiu as regras para src/styles/*.css por responsabilidade,
// importadas pela folha de entrada na ordem exata da cascata. Este
// teste impede o monolito de voltar e a ordem de se perder.
import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const TETO_LINHAS = 800;
const ORDEM_CASCATA = [
  "fontes-tokens.css",
  "casca.css",
  "mesa-recibo.css",
  "terminal-cupons.css",
  "placar-decisoes.css",
  "bilhete-livro.css",
  "responsivo.css",
];

describe("estilos extraídos sem monolito (higiene-codigo-limpo)", () => {
  const entrada = readFileSync(join(RAIZ, "src/index.css"), "utf8");
  const importados = [
    ...entrada.matchAll(/@import "\.\/styles\/([\w-]+\.css)"(?:\s+layer\([\w-]+\))?;/g),
  ].map((m) => m[1]);

  it("folha de entrada importa na ordem exata da cascata", () => {
    expect(importados).toEqual(ORDEM_CASCATA);
  });

  it("nenhum arquivo de estilo passa do teto de 800 linhas", () => {
    const arquivos = [
      join(RAIZ, "src/index.css"),
      ...readdirSync(join(RAIZ, "src/styles"))
        .filter((n) => n.endsWith(".css"))
        .map((n) => join(RAIZ, "src/styles", n)),
    ];
    for (const arquivo of arquivos) {
      const linhas = readFileSync(arquivo, "utf8").split("\n").length;
      expect(linhas, arquivo).toBeLessThanOrEqual(TETO_LINHAS);
    }
  });

  it("todo estilo em disco está importado, sem órfão fora da cascata", () => {
    const emDisco = readdirSync(join(RAIZ, "src/styles")).filter((n) =>
      n.endsWith(".css"),
    );
    expect([...importados].sort()).toEqual([...emDisco].sort());
  });
});
