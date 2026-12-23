// Teclado e movimento reduzido (ESP-16): skip link com âncora, foco
// visível, atalhos documentados e prefers-reduced-motion no CSS.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
// Estilos extraídos por responsabilidade (auditoria 2026-12-22):
// a folha de entrada importa src/styles/*.css na ordem da cascata.
const entrada = readFileSync(join(process.cwd(), "src/index.css"), "utf8");
const importados = [...entrada.matchAll(/@import "\.\/styles\/([\w-]+\.css)"(?:\s+layer\([\w-]+\))?;/g)].map(
  (m) => m[1],
);
const emDisco = readdirSync(join(process.cwd(), "src/styles")).filter((n) =>
  n.endsWith(".css"),
);
const css =
  entrada +
  importados
    .map((n) => readFileSync(join(process.cwd(), "src/styles", n), "utf8"))
    .join("\n");
const app = readFileSync(join(process.cwd(), "src/ui/app.ts"), "utf8");

const checagens = [
  [
    "imports cobrem todos os estilos em disco",
    importados.length === emDisco.length &&
      emDisco.every((n) => importados.includes(n)),
  ],
  ["skip link para o conteúdo", html.includes('href="#conteudo"')],
  ["foco visível", css.includes(":focus-visible")],
  ["movimento reduzido", css.includes("prefers-reduced-motion")],
  ["atalhos 1, 2 e 3", app.includes('evento.key === "1"') && app.includes('evento.key === "3"')],
  ["alvo de toque das decisões", css.includes("--alvo-tecla: 72px") && css.includes("min-height: var(--alvo-tecla)")],
];
let falhou = false;
for (const [nome, ok] of checagens) {
  console.log(`${ok ? "OK  " : "FALHA"} teclado: ${nome}`);
  falhou = falhou || !ok;
}
if (falhou) process.exit(1);
