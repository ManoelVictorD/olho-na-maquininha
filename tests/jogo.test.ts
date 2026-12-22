import { describe, expect, it } from "vitest";
import { CASOS, frescorVencido, validarCasos } from "../src/core/casos";
import {
  avancar,
  casoAtual,
  criarAleatorio,
  criarPartida,
  embaralhar,
  filtrarCasos,
  patente,
  placar,
  pontosDaResposta,
  responder,
  veredito,
} from "../src/core/jogo";

describe("casos", () => {
  it("tem 18 casos válidos, 6 por decisão", () => {
    expect(CASOS).toHaveLength(18);
    expect(validarCasos(CASOS)).toEqual([]);
    for (const decisao of ["pagar", "conferir", "recusar"] as const) {
      expect(CASOS.filter((c) => c.decisao === decisao)).toHaveLength(6);
    }
  });

  it("rejeita caso duplicado e campo curto", () => {
    const quebrado = [CASOS[0]!, CASOS[0]!, { ...CASOS[1]!, titulo: "x" }];
    const erros = validarCasos(quebrado);
    expect(erros.some((e) => e.includes("repetido"))).toBe(true);
    expect(erros.some((e) => e.includes("curto"))).toBe(true);
  });

  it("frescor vence depois da validade declarada", () => {
    expect(frescorVencido(new Date("2026-12-22T12:00:00-03:00"))).toBe(false);
    expect(frescorVencido(new Date("2027-06-18T12:00:00-03:00"))).toBe(true);
  });
});

describe("partida", () => {
  it("sessão curta tem 6 casos com mistura de decisões", () => {
    const partida = criarPartida("curto", 42);
    expect(partida.casos).toHaveLength(6);
    const decisoes = new Set(partida.casos.map((c) => c.decisao));
    expect(decisoes.size).toBe(3);
  });

  it("sessão completa tem 12 e treino tem 18 sem repetir caso", () => {
    for (const [nivel, total] of [
      ["completo", 12],
      ["treino", 18],
    ] as const) {
      const partida = criarPartida(nivel, 7);
      expect(partida.casos).toHaveLength(total);
      expect(new Set(partida.casos.map((c) => c.id)).size).toBe(total);
    }
  });

  it("mesma semente, mesma ordem (determinístico)", () => {
    const a = criarPartida("completo", 123).casos.map((c) => c.id);
    const b = criarPartida("completo", 123).casos.map((c) => c.id);
    expect(a).toEqual(b);
  });

  it("responder certo soma sequência, errar zera", () => {
    const partida = criarPartida("curto", 5);
    const primeiro = casoAtual(partida)!;
    expect(responder(partida, primeiro.decisao).certa).toBe(true);
    expect(partida.sequencia).toBe(1);
    avancar(partida);
    const segundo = casoAtual(partida)!;
    const errada = segundo.decisao === "recusar" ? "pagar" : "recusar";
    expect(responder(partida, errada).certa).toBe(false);
    expect(partida.sequencia).toBe(0);
    expect(partida.melhorSequencia).toBe(1);
  });

  it("avançar até o fim encerra e responder depois falha", () => {
    const partida = criarPartida("curto", 9);
    for (let i = 0; i < 6; i += 1) {
      responder(partida, casoAtual(partida)!.decisao);
      avancar(partida);
    }
    expect(partida.encerrada).toBe(true);
    expect(casoAtual(partida)).toBeNull();
    expect(() => responder(partida, "recusar")).toThrow();
  });

  it("placar conta acertos por decisão, pontos e percentual", () => {
    const partida = criarPartida("treino", 11);
    while (!partida.encerrada) {
      responder(partida, casoAtual(partida)!.decisao);
      avancar(partida);
    }
    const p = placar(partida);
    expect(p.acertos).toBe(18);
    expect(p.percentual).toBe(100);
    expect(p.porDecisao.recusar).toEqual({ acertos: 6, total: 6 });
    expect(p.pontos).toBe(1800);
    expect(p.pontosMaximos).toBe(2340);
    expect(veredito(p)).toContain("Balcão dominado");
  });

  it("placar vazio e vereditos por faixa", () => {
    const vazia = criarPartida("curto", 3);
    expect(placar(vazia).percentual).toBe(0);
    expect(veredito(placar(vazia))).toContain("Nenhuma cena");
    const base = placar(vazia);
    expect(veredito({ ...base, total: 10, percentual: 70 })).toContain("Quase");
    expect(veredito({ ...base, total: 10, percentual: 50 })).toContain("Meio");
    expect(veredito({ ...base, total: 10, percentual: 10 })).toContain("treinar de novo");
  });
});

describe("busca e filtro", () => {
  it("busca sem acento encontra a cena do visor quebrado", () => {
    const achados = filtrarCasos("visor quebrado", "todas");
    expect(achados.map((c) => c.id)).toContain("visor-quebrado-valor-maior");
  });

  it("filtro por decisão e busca vazia", () => {
    expect(filtrarCasos("", "recusar")).toHaveLength(6);
    expect(filtrarCasos("xyz-inexistente", "todas")).toEqual([]);
    expect(filtrarCasos("  ", "pagar")).toHaveLength(6);
  });
});

describe("aleatório e embaralhar", () => {
  it("aleatório fica entre 0 e 1 e é reproduzível", () => {
    const a = criarAleatorio(99);
    const b = criarAleatorio(99);
    for (let i = 0; i < 100; i += 1) {
      const valor = a();
      expect(valor).toBeGreaterThanOrEqual(0);
      expect(valor).toBeLessThan(1);
      expect(valor).toBe(b());
    }
  });

  it("embaralhar preserva os itens (propriedade metamórfica)", () => {
    const itens = [1, 2, 3, 4, 5, 6, 7, 8];
    const embaralhado = embaralhar(itens, criarAleatorio(1));
    expect([...embaralhado].sort((x, y) => x - y)).toEqual(itens);
    expect(itens).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});

describe("placar parcial", () => {
  it("percentual arredonda acertos parciais, nunca teto fixo", () => {
    const partida = criarPartida("curto", 21);
    for (let i = 0; i < 6; i += 1) {
      const caso = casoAtual(partida)!;
      const escolha = i < 4 ? caso.decisao : caso.decisao === "recusar" ? "pagar" : "recusar";
      responder(partida, escolha);
      avancar(partida);
    }
    const p = placar(partida);
    expect(p.acertos).toBe(4);
    expect(p.percentual).toBe(67);
  });
});

describe("pontos e patente (progressão)", () => {
  it("acerto vale 100 e cada conferência soma 10 até 30", () => {
    expect(pontosDaResposta(true, 0)).toBe(100);
    expect(pontosDaResposta(true, 3)).toBe(130);
    expect(pontosDaResposta(true, 99)).toBe(130);
    expect(pontosDaResposta(true, -2)).toBe(100);
    expect(pontosDaResposta(false, 3)).toBe(0);
  });

  it("responder com conferências soma no placar", () => {
    const partida = criarPartida("curto", 31);
    const retorno = responder(partida, casoAtual(partida)!.decisao, 3);
    expect(retorno.pontos).toBe(130);
    expect(placar(partida).pontos).toBe(130);
  });

  it("patente sobe com o percentual", () => {
    const base = placar(criarPartida("curto", 3));
    expect(patente(base)).toContain("Sem patente");
    expect(patente({ ...base, total: 10, percentual: 95 })).toContain("águia");
    expect(patente({ ...base, total: 10, percentual: 70 })).toContain("experiente");
    expect(patente({ ...base, total: 10, percentual: 50 })).toContain("formação");
    expect(patente({ ...base, total: 10, percentual: 10 })).toContain("Aprendiz");
  });
});
