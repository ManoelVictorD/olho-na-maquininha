// Formato (ESP-17): sem travessão em material, sem tab, newline final e
// sem espaço sobrando no fim da linha, nos arquivos de texto do repo.
import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";

const EXTENSOES = new Set([".ts", ".js", ".mjs", ".css", ".html", ".md", ".json", ".yml", ".yaml", ".toml", ".txt", ".svg", ".webmanifest"]);
const IGNORAR = new Set(["node_modules", "dist", "coverage", ".git", "visual-baselines"]);

function arquivos(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entrada) => {
    if (IGNORAR.has(entrada.name)) return [];
    const caminho = join(dir, entrada.name);
    if (entrada.isDirectory()) return arquivos(caminho);
    return EXTENSOES.has(extname(entrada.name)) ? [caminho] : [];
  });
}

const problemas = [];
for (const arquivo of arquivos(process.cwd())) {
  if (arquivo.endsWith("package-lock.json")) continue;
  const texto = readFileSync(arquivo, "utf8");
  const nome = arquivo.replace(`${process.cwd()}/`, "");
  if (texto.includes("\u2014")) problemas.push(`${nome}: travessão`);
  if (texto.includes("\t")) problemas.push(`${nome}: tab`);
  if (texto.length > 0 && !texto.endsWith("\n")) problemas.push(`${nome}: sem newline final`);
  texto.split("\n").forEach((linha, indice) => {
    if (/ $/.test(linha)) problemas.push(`${nome}:${indice + 1}: espaço no fim`);
  });
}
if (problemas.length > 0) {
  console.error(`Formato reprovou:\n${problemas.slice(0, 40).join("\n")}`);
  process.exit(1);
}
console.log("Formato OK: sem travessão, sem tab, newline final em tudo.");
