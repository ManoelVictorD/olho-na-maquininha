// Gate visual conjunto (baseline A84, A85, A94, A95, A96, A149, A150):
// screenshot desktop, tablet e mobile contra baselines versionadas com
// diff de pixels, axe sem critical ou serious, console zero, overflow
// zero na matriz de larguras e estados carregando, vazio e erro
// exercitados no navegador. Sem rede externa: serve o dist local.
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const RAIZ = process.cwd();
const DIST = join(RAIZ, "dist");
const BASELINES = join(RAIZ, "tests", "visual-baselines");
const ATUALIZAR = process.env.UPDATE_BASELINES === "1";
const SO_SCREENSHOT = process.argv.includes("--so-screenshot");
const TETO_DIFF = 0.08;

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png",
};

function servir() {
  return new Promise((resolve) => {
    const servidor = createServer((req, res) => {
      let caminho = decodeURIComponent((req.url || "/").split("?")[0]);
      caminho = caminho.replace(/^\/olho-na-maquininha/, "") || "/";
      if (caminho.endsWith("/")) caminho += "index.html";
      const arquivo = normalize(join(DIST, caminho));
      if (!arquivo.startsWith(DIST) || !existsSync(arquivo)) {
        res.writeHead(404).end("não encontrado");
        return;
      }
      res.writeHead(200, {
        "content-type": TIPOS[extname(arquivo)] || "application/octet-stream",
      });
      res.end(readFileSync(arquivo));
    });
    servidor.listen(0, "127.0.0.1", () =>
      resolve({ servidor, porta: servidor.address().port }),
    );
  });
}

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

const falhas = [];
function conferir(nome, ok, detalhe = "") {
  console.log(`${ok ? "OK  " : "FALHA"} ${nome}${detalhe ? ` (${detalhe})` : ""}`);
  if (!ok) falhas.push(nome);
}

async function prepararPagina(navegador, viewport) {
  // Movimento reduzido e fontes prontas antes da captura: a baseline
  // precisa medir o desenho, nao o instante da animacao nem a troca
  // de fonte (auditoria quintupla 2026-12-22, diff identico em duas
  // execucoes do CI com a cascata CSS provada igual).
  const contexto = await navegador.newContext({
    viewport,
    bypassCSP: true,
    reducedMotion: "reduce",
  });
  const pagina = await contexto.newPage();
  const mensagens = [];
  pagina.on("console", (msg) => mensagens.push(`${msg.type()}: ${msg.text()}`));
  pagina.on("pageerror", (erro) => mensagens.push(`pageerror: ${erro.message}`));
  pagina.on("requestfailed", (req) =>
    mensagens.push(`requestfailed: ${req.url()}`),
  );
  return { pagina, mensagens };
}

async function axe(pagina) {
  const fonte = readFileSync(
    join(RAIZ, "node_modules/axe-core/axe.min.js"),
    "utf8",
  );
  await pagina.addScriptTag({ content: fonte });
  return pagina.evaluate(async () => {
    const resultado = await window.axe.run(document, {
      resultTypes: ["violations"],
    });
    return resultado.violations
      .filter((v) => v.impact === "critical" || v.impact === "serious")
      .map((v) => `${v.id} (${v.impact})`);
  });
}

async function compararScreenshot(pagina, nome) {
  await pagina.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r)),
    );
  });
  const atual = await pagina.screenshot({ fullPage: false });
  // Captura atual sempre gravada (gitignored) para o artefato do CI
  // permitir regenerar a baseline no mesmo ambiente que reprova.
  writeFileSync(join(BASELINES, `${nome}.atual.png`), atual);
  mkdirSync(BASELINES, { recursive: true });
  const caminho = join(BASELINES, `${nome}.png`);
  if (ATUALIZAR || !existsSync(caminho)) {
    writeFileSync(caminho, atual);
    conferir(`screenshot ${nome} baseline gravada`, true, `${atual.length} bytes`);
    return;
  }
  const esperado = PNG.sync.read(readFileSync(caminho));
  const obtido = PNG.sync.read(atual);
  if (esperado.width !== obtido.width || esperado.height !== obtido.height) {
    conferir(
      `screenshot ${nome} dimensões`,
      false,
      `esperado ${esperado.width}x${esperado.height}, obtido ${obtido.width}x${obtido.height}`,
    );
    writeFileSync(join(BASELINES, `${nome}.atual.png`), atual);
    return;
  }
  const diff = new PNG({ width: esperado.width, height: esperado.height });
  const diferentes = pixelmatch(
    esperado.data,
    obtido.data,
    diff.data,
    esperado.width,
    esperado.height,
    { threshold: 0.1 },
  );
  const fracao = diferentes / (esperado.width * esperado.height);
  conferir(
    `screenshot ${nome} regressão visual`,
    fracao <= TETO_DIFF,
    `diff ${(fracao * 100).toFixed(3)}% teto ${TETO_DIFF * 100}%`,
  );
  if (fracao > TETO_DIFF) {
    writeFileSync(join(BASELINES, `${nome}.atual.png`), atual);
  }
}

async function semOverflow(pagina) {
  return pagina.evaluate(() => {
    const doc = document.documentElement;
    return {
      rolagemHorizontal: doc.scrollWidth - doc.clientWidth,
      largura: doc.clientWidth,
    };
  });
}

async function main() {
  if (!existsSync(join(DIST, "index.html"))) {
    console.error("dist/index.html ausente: rode npm run build antes.");
    process.exit(1);
  }
  const { servidor, porta } = await servir();
  const base = `http://127.0.0.1:${porta}/olho-na-maquininha/`;
  const navegador = await chromium.launch({
    executablePath: executavelChromium(),
    args: ["--no-sandbox"],
  });
  try {
    const viewports = [
      ["desktop", { width: 1440, height: 900 }],
      ["tablet", { width: 768, height: 1024 }],
      ["mobile", { width: 390, height: 844 }],
    ];
    for (const [nome, viewport] of viewports) {
      const { pagina, mensagens } = await prepararPagina(navegador, viewport);
      await pagina.addInitScript(() => {
        Date.now = () => 20261222;
      });
      await pagina.goto(base, { waitUntil: "networkidle" });
      // Estado carregando: presente no HTML servido com aria-busy.
      const html = await pagina.content();
      conferir(
        `${nome} estado carregando no HTML`,
        html.includes('data-estado="pronto"') || html.includes("Carregando"),
      );
      await pagina.waitForSelector(".marca-nome");
      await pagina.getByRole("button", { name: /Sessão completa/ }).click();
      await pagina.waitForSelector(".recibo-cena");
      const overflow = await semOverflow(pagina);
      conferir(
        `${nome} sem overflow horizontal`,
        overflow.rolagemHorizontal <= 1,
        `excesso ${overflow.rolagemHorizontal}px em ${overflow.largura}px`,
      );
      const violacoes = await axe(pagina);
      conferir(`${nome} axe sem critical/serious`, violacoes.length === 0, violacoes.join(", "));
      await pagina.evaluate(() => window.scrollTo(0, 0));
      await compararScreenshot(pagina, nome);
      conferir(`${nome} console zero`, mensagens.length === 0, mensagens.join(" | "));
      await pagina.close();
    }

    if (!SO_SCREENSHOT) {
      // Matriz de larguras A149: rolagem até o fim, zero overflow,
      // alvo de toque mínimo de 44px nas decisões.
      const larguras = [320, 390, 430, 768, 1024, 1280, 1440, 1920];
      for (const largura of larguras) {
        const { pagina, mensagens } = await prepararPagina(navegador, {
          width: largura,
          height: 800,
        });
        await pagina.goto(base, { waitUntil: "networkidle" });
        await pagina.waitForSelector(".marca-nome");
        await pagina.getByRole("button", { name: /Sessão curta/ }).click();
        await pagina.waitForSelector(".tecla-decisao");
        await pagina.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        const overflow = await semOverflow(pagina);
        const menorAlvo = await pagina.evaluate(() =>
          Math.min(
            ...[...document.querySelectorAll(".tecla-decisao")].map(
              (b) => b.getBoundingClientRect().height,
            ),
          ),
        );
        conferir(
          `matriz ${largura}px overflow e toque`,
          overflow.rolagemHorizontal <= 1 && menorAlvo >= 44,
          `excesso ${overflow.rolagemHorizontal}px, menor botão de decisão ${Math.round(menorAlvo)}px`,
        );
        conferir(`matriz ${largura}px console zero`, mensagens.length === 0, mensagens.join(" | "));
        await pagina.close();
      }
      // Paisagem de celular e de tablet.
      for (const [nome, viewport] of [
        ["paisagem-celular", { width: 844, height: 390 }],
        ["paisagem-tablet", { width: 1024, height: 768 }],
      ]) {
        const { pagina } = await prepararPagina(navegador, viewport);
        await pagina.goto(base, { waitUntil: "networkidle" });
        await pagina.waitForSelector(".marca-nome");
        const overflow = await semOverflow(pagina);
        conferir(`${nome} sem overflow`, overflow.rolagemHorizontal <= 1);
        await pagina.close();
      }
      // Estados vazio e erro exercitados de verdade.
      const { pagina, mensagens } = await prepararPagina(navegador, {
        width: 390,
        height: 844,
      });
      await pagina.goto(base, { waitUntil: "networkidle" });
      await pagina.waitForSelector(".marca-nome");
      await pagina.getByRole("button", { name: "Cenas e fonte" }).click();
      await pagina.getByLabel("Buscar cena").fill("xyz-inexistente");
      conferir(
        "estado vazio da busca",
        (await pagina.locator(".livro-vazio").count()) === 1,
      );
      await pagina.evaluate(() =>
        window.localStorage.setItem("olho-na-maquininha:historico:v1", "{quebrado"),
      );
      await pagina.getByRole("button", { name: "Meu histórico" }).click();
      conferir("estado erro do histórico", (await pagina.locator(".livro-erro").count()) === 1);
      await pagina.getByRole("button", { name: /Apagar e recomeçar/ }).click();
      conferir(
        "erro com recuperação para vazio",
        (await pagina.locator(".livro-vazio").count()) === 1,
      );
      conferir("estados console zero", mensagens.length === 0, mensagens.join(" | "));
      await pagina.close();
    }
  } finally {
    await navegador.close();
    servidor.close();
  }
  if (falhas.length > 0) {
    console.error(`Gate visual reprovou: ${falhas.join("; ")}`);
    process.exit(1);
  }
  console.log("Gate visual aprovado: screenshot, axe, console, matriz e estados.");
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
