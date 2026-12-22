// Teclado e movimento reduzido (ESP-16): skip link com âncora, foco
// visível, atalhos documentados e prefers-reduced-motion no CSS.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
const css = readFileSync(join(process.cwd(), "src/index.css"), "utf8");
const app = readFileSync(join(process.cwd(), "src/ui/app.ts"), "utf8");

const checagens = [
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
