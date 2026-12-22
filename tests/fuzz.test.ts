import { describe, expect, it } from "vitest";
import { criarAleatorio, criarPartida, filtrarCasos, responder, avancar, casoAtual } from "../src/core/jogo";
import { lerHistorico } from "../src/core/historico";
import type { Decisao } from "../src/core/casos";

// Fuzz determinístico: 10 mil entradas geradas por semente fixa.
// Técnicas antecipatórias: metamórfico (ordem não muda o conjunto),
// combinatório (nível x semente) e proveniência do histórico.
describe("fuzz determinístico", () => {
  it("10 mil partidas simuladas nunca quebram o motor", () => {
    const aleatorio = criarAleatorio(20261221);
    const decisoes: Decisao[] = ["pagar", "conferir", "recusar"];
    for (let i = 0; i < 10000; i += 1) {
      const nivel = (["curto", "completo", "treino"] as const)[i % 3]!;
      const partida = criarPartida(nivel, Math.floor(aleatorio() * 1e9));
      const ids = new Set(partida.casos.map((c) => c.id));
      if (ids.size !== partida.casos.length) throw new Error("caso repetido");
      while (!partida.encerrada) {
        const escolha = decisoes[Math.floor(aleatorio() * 3)]!;
        const retorno = responder(partida, escolha);
        if (retorno.certa !== (escolha === casoAtual(partida)!.decisao)) {
          throw new Error("retorno incoerente");
        }
        avancar(partida);
      }
      if (partida.respostas.length !== partida.casos.length) {
        throw new Error("respostas incompletas");
      }
    }
  });

  it("busca com texto aleatório nunca lança exceção", () => {
    const aleatorio = criarAleatorio(7);
    const alfabeto = "abcçé 123-_/<>\"'";
    for (let i = 0; i < 2000; i += 1) {
      let termo = "";
      const tamanho = Math.floor(aleatorio() * 24);
      for (let j = 0; j < tamanho; j += 1) {
        termo += alfabeto[Math.floor(aleatorio() * alfabeto.length)];
      }
      expect(Array.isArray(filtrarCasos(termo, "todas"))).toBe(true);
    }
  });

  it("histórico com lixo aleatório vira lista segura", () => {
    const aleatorio = criarAleatorio(13);
    for (let i = 0; i < 2000; i += 1) {
      const lixo = JSON.stringify(
        Array.from({ length: Math.floor(aleatorio() * 5) }, () => ({
          data: aleatorio(),
          acertos: aleatorio() * 100,
        })),
      );
      const lido = lerHistorico(lixo);
      expect(lido.registros).toEqual([]);
    }
  });
});
