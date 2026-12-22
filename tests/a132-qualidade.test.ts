// @vitest-environment node
// A132 (21/12/2026): injecao de falha de rede executavel, no padrao dos
// repos irmaos (tests/a132-qualidade.test.*). A dependencia de rede deste
// repo e o fetch do service worker (public/sw.js, network-first com
// fallback de cache). Aqui a falha e injetada de verdade, de dois jeitos:
// (1) servidor HTTP local com latencia, corte de socket e timeout via
// AbortSignal, com retry limitado e degradacao visivel; (2) o handler
// real do service worker carregado em vm com fetch injetado falhando,
// provando que o corte degrada para o cache em vez de quebrar o jogo.
// Roda no comando de teste do CI (vitest run / test:coverage).
import { describe, expect, it } from "vitest";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createContext, runInContext } from "node:vm";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");

async function buscarComRetry(
  url: string,
  tentativas = 3,
  timeoutMs = 120,
): Promise<Record<string, unknown>> {
  let ultimoErro: unknown;
  for (let i = 0; i < tentativas; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return (await r.json()) as Record<string, unknown>;
    } catch (e) {
      ultimoErro = e;
    }
  }
  throw new Error(
    "degradacao visivel apos " +
      tentativas +
      " tentativas: " +
      (ultimoErro instanceof Error ? ultimoErro.name : String(ultimoErro)),
  );
}

describe("A132 injecao de falha de rede", () => {
  it("simula latencia e timeout com retry limitado e degradacao visivel", async () => {
    let cortes = 0;
    const servidor = createServer((req, res) => {
      if (req.url === "/lento") {
        setTimeout(() => {
          res.setHeader("content-type", "application/json");
          res.end('{"ok":true}');
        }, 600);
      } else if (req.url === "/corte") {
        cortes++;
        if (cortes < 3) {
          req.socket.destroy();
          return;
        }
        res.setHeader("content-type", "application/json");
        res.end('{"ok":true,"apos_corte":true}');
      } else {
        res.setHeader("content-type", "application/json");
        res.end('{"ok":true}');
      }
    });
    await new Promise<void>((r) => servidor.listen(0, "127.0.0.1", r));
    const base =
      "http://127.0.0.1:" + (servidor.address() as { port: number }).port;
    try {
      // Latencia acima do timeout: aborta, tenta de novo com limite e
      // degrada de forma visivel, nunca espera para sempre.
      await expect(buscarComRetry(base + "/lento", 2, 100)).rejects.toThrow(
        /degradacao visivel/,
      );
      // Corte de conexao nas duas primeiras tentativas: o retry limitado
      // recupera quando a rede volta.
      const aposCorte = await buscarComRetry(base + "/corte", 3, 1000);
      expect(aposCorte.apos_corte).toBe(true);
      const ok = await buscarComRetry(base + "/ok", 1, 1000);
      expect(ok.ok).toBe(true);
    } finally {
      servidor.closeAllConnections();
      await new Promise<void>((r) => servidor.close(() => r()));
    }
  });

  it("corte de rede no service worker degrada para o cache", async () => {
    const codigo = readFileSync(join(RAIZ, "public", "sw.js"), "utf8");
    const respostaCache = { origem: "cache" };
    const ouvintes = new Map<string, (evento: unknown) => void>();
    let fetchInjetado: () => Promise<unknown> = () =>
      Promise.reject(new TypeError("rede cortada (injecao de falha)"));
    const selfMock = {
      addEventListener: (nome: string, fn: (evento: unknown) => void) =>
        ouvintes.set(nome, fn),
      skipWaiting: () => Promise.resolve(),
      clients: { claim: () => Promise.resolve() },
      location: { origin: "https://exemplo.test" },
    };
    const contexto = createContext({
      self: selfMock,
      caches: {
        open: () =>
          Promise.resolve({
            addAll: () => Promise.resolve(),
            put: () => Promise.resolve(),
          }),
        keys: () => Promise.resolve([]),
        delete: () => Promise.resolve(true),
        match: () => Promise.resolve(respostaCache),
      },
      fetch: () => fetchInjetado(),
      URL,
      console,
    });
    runInContext(codigo, contexto);
    const aoBuscar = ouvintes.get("fetch");
    if (!aoBuscar) throw new Error("service worker sem handler de fetch");

    function dispararFetch(): Promise<unknown> | null {
      let promessa: Promise<unknown> | null = null;
      aoBuscar?.({
        request: { method: "GET", url: "https://exemplo.test/index.html" },
        respondWith: (p: Promise<unknown>) => {
          promessa = p;
        },
      });
      return promessa;
    }

    // Corte total: fetch rejeita e o jogo abre do cache (degradado).
    await expect(dispararFetch()).resolves.toBe(respostaCache);

    // Erro de rede apos latencia (timeout simulado): mesmo fallback.
    fetchInjetado = () =>
      new Promise((_, rejeitar) =>
        setTimeout(
          () => rejeitar(new DOMException("timeout", "TimeoutError")),
          30,
        ),
      );
    await expect(dispararFetch()).resolves.toBe(respostaCache);

    // Rede de volta: a resposta nova vence o cache.
    const respostaRede = { origem: "rede", clone: () => ({}) };
    fetchInjetado = () => Promise.resolve(respostaRede);
    await expect(dispararFetch()).resolves.toBe(respostaRede);
  });
});
