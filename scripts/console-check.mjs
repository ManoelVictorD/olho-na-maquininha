// Console silencioso (baseline A39): carrega a página servida, joga uma
// sessão curta inteira e visita as abas, reprovando qualquer mensagem de
// console, pageerror ou requisição falhada.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const url = process.argv[2] || "http://127.0.0.1:4173/olho-na-maquininha/";

function executavelChromium() {
  if (process.env.CHROMIUM_EXECUTABLE) return process.env.CHROMIUM_EXECUTABLE;
  const candidatos = [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    join(
      process.env.HOME || "",
      ".cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell",
    ),
  ];
  return candidatos.find((c) => existsSync(c));
}

const navegador = await chromium.launch({
  executablePath: executavelChromium(),
  args: ["--no-sandbox"],
});
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 800 } });
const mensagens = [];
pagina.on("console", (msg) => mensagens.push(`${msg.type()}: ${msg.text()}`));
pagina.on("pageerror", (erro) => mensagens.push(`pageerror: ${erro.message}`));
pagina.on("requestfailed", (req) => mensagens.push(`requestfailed: ${req.url()}`));

await pagina.goto(url, { waitUntil: "networkidle" });
await pagina.waitForSelector(".marca-nome");
await pagina.getByRole("button", { name: /Sessão curta/ }).click();
for (let i = 0; i < 6; i += 1) {
  await pagina.getByRole("button", { name: /Pode pagar/ }).click();
  await pagina
    .getByRole("button", { name: i === 5 ? /Fechar o treino/ : /Próxima cena/ })
    .click();
}
await pagina.getByRole("button", { name: "Cenas e fonte" }).click();
await pagina.getByRole("button", { name: "Meu histórico" }).click();
await navegador.close();

if (mensagens.length > 0) {
  console.error(`Console não silencioso:\n${mensagens.join("\n")}`);
  process.exit(1);
}
console.log("Console silencioso: zero mensagens no jogo completo e nas seções.");
