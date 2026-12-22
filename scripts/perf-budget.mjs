// Orçamento de performance de celular (baseline A86 e A149): mede o
// dist real com gzip e reprova acima do budget declarado.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const DIST = join(process.cwd(), "dist");
const BUDGET = {
  jsGzip: 200 * 1024,
  cssGzip: 50 * 1024,
  fontes: 100 * 1024,
  total: 600 * 1024,
};

function arquivos(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entrada) => {
    const caminho = join(dir, entrada.name);
    return entrada.isDirectory() ? arquivos(caminho) : [caminho];
  });
}

let js = 0;
let css = 0;
let fontes = 0;
let total = 0;
for (const arquivo of arquivos(DIST)) {
  const conteudo = readFileSync(arquivo);
  total += statSync(arquivo).size;
  if (arquivo.endsWith(".js")) js += gzipSync(conteudo).length;
  if (arquivo.endsWith(".css")) css += gzipSync(conteudo).length;
  if (arquivo.endsWith(".woff2")) fontes += conteudo.length;
}

const linhas = [
  ["JavaScript gzip", js, BUDGET.jsGzip],
  ["CSS gzip", css, BUDGET.cssGzip],
  ["Fontes woff2", fontes, BUDGET.fontes],
  ["Total dist", total, BUDGET.total],
];
let falhou = false;
for (const [nome, medido, teto] of linhas) {
  const ok = medido <= teto;
  falhou = falhou || !ok;
  console.log(
    `${ok ? "OK  " : "FALHA"} performance budget ${nome}: ${medido} de ${teto} bytes`,
  );
}
if (falhou) process.exit(1);
console.log("Performance budget aprovado (LCP, CLS e INP medidos no gate visual e no Lighthouse CI).");
