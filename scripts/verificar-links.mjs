// Links relativos da documentação precisam apontar para arquivo real.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const IGNORAR = new Set(["node_modules", "dist", "coverage", ".git"]);

function markdowns(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entrada) => {
    if (IGNORAR.has(entrada.name)) return [];
    const caminho = join(dir, entrada.name);
    if (entrada.isDirectory()) return markdowns(caminho);
    return entrada.name.endsWith(".md") ? [caminho] : [];
  });
}

const quebrados = [];
for (const arquivo of markdowns(process.cwd())) {
  const texto = readFileSync(arquivo, "utf8");
  for (const achado of texto.matchAll(/\]\(([^)\s]+)\)/g)) {
    const alvo = achado[1];
    if (/^(https?:|mailto:|#|data:)/.test(alvo)) continue;
    const caminho = resolve(dirname(arquivo), alvo.split("#")[0]);
    if (!existsSync(caminho)) {
      quebrados.push(`${arquivo.replace(`${process.cwd()}/`, "")} -> ${alvo}`);
    }
  }
}
if (quebrados.length > 0) {
  console.error(`Links quebrados:\n${quebrados.join("\n")}`);
  process.exit(1);
}
console.log("Links relativos OK.");
