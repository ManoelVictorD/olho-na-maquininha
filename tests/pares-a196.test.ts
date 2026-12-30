import { describe, expect, it } from "vitest";
import { criarPartida, pontosDaResposta, type Nivel } from "../src/core/jogo";

// A196 ESP-14: pares entre nível da partida, semente do embaralho,
// acerto e conferências antes de decidir, com cobertura medida.
describe("pares de parâmetros do jogo (A196)", () => {
  it("cobre os pares e mantém tamanho e pontuação coerentes", () => {
    const niveis: Nivel[] = ["curto", "completo", "treino"];
    const sementes = [1, 42, 2026];
    const acertos = [true, false];
    const conferencias = [0, 1, 3, 9];
    const tamanhos = [niveis.length, sementes.length, acertos.length, conferencias.length];
    const pares = new Set<string>();
    for (const nivel of niveis)
      for (const semente of sementes)
        for (const certa of acertos)
          for (const conf of conferencias) {
            const valores = [nivel, semente, certa, conf];
            for (let i = 0; i < 4; i++)
              for (let j = i + 1; j < 4; j++)
                pares.add(`${i}:${String(valores[i])}|${j}:${String(valores[j])}`);
            const partida = criarPartida(nivel, semente);
            expect(partida.casos.length).toBeGreaterThan(0);
            expect(new Set(partida.casos.map((c) => c.id)).size).toBe(partida.casos.length);
            const pontos = pontosDaResposta(certa, conf);
            if (!certa) expect(pontos).toBe(0);
            else expect(pontos).toBe(100 + Math.min(conf, 3) * 10);
          }
    let esperado = 0;
    for (let i = 0; i < 4; i++)
      for (let j = i + 1; j < 4; j++) esperado += (tamanhos[i] ?? 0) * (tamanhos[j] ?? 0);
    expect(pares.size).toBe(esperado);
  });
});
