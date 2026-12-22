import { describe, expect, it } from "vitest";
import {
  adicionarRegistro,
  lerHistorico,
  serializarHistorico,
  validarRegistro,
  LIMITE_REGISTROS,
  type Registro,
} from "../src/core/historico";

const valido: Registro = {
  data: "2026-12-21T12:00:00.000Z",
  nivel: "completo",
  acertos: 9,
  total: 12,
  percentual: 75,
};

describe("histórico local", () => {
  it("valida registro bom e rejeita adulterado", () => {
    expect(validarRegistro(valido)).toEqual(valido);
    expect(validarRegistro(null)).toBeNull();
    expect(validarRegistro("texto")).toBeNull();
    expect(validarRegistro({ ...valido, acertos: 99 })).toBeNull();
    expect(validarRegistro({ ...valido, percentual: 101 })).toBeNull();
    expect(validarRegistro({ ...valido, data: "ontem" })).toBeNull();
    expect(validarRegistro({ ...valido, total: 0 })).toBeNull();
    expect(validarRegistro({ ...valido, nivel: 3 })).toBeNull();
  });

  it("lê vazio, lê bom e ignora ilegível com aviso", () => {
    expect(lerHistorico(null)).toEqual({ registros: [], erro: null });
    expect(lerHistorico(serializarHistorico([valido])).registros).toEqual([valido]);
    const quebrado = lerHistorico("{não é json");
    expect(quebrado.registros).toEqual([]);
    expect(quebrado.erro).toContain("ilegível");
    expect(lerHistorico('{"a":1}').erro).toContain("ilegível");
  });

  it("adiciona no topo, respeita limite e descarta inválido", () => {
    let registros: Registro[] = [];
    for (let i = 0; i < LIMITE_REGISTROS + 5; i += 1) {
      registros = adicionarRegistro(registros, valido);
    }
    expect(registros).toHaveLength(LIMITE_REGISTROS);
    expect(adicionarRegistro(registros, { ...valido, acertos: -1 })).toHaveLength(
      LIMITE_REGISTROS,
    );
  });
});
