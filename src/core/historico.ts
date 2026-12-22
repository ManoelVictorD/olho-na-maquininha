// Histórico local de partidas: só neste navegador, sem conta e sem rede.
// A leitura valida tudo: dado adulterado ou antigo vira lista vazia com
// aviso, nunca quebra a tela.

export interface Registro {
  data: string;
  nivel: string;
  acertos: number;
  total: number;
  percentual: number;
}

export const CHAVE_HISTORICO = "olho-na-maquininha:historico:v1";
export const LIMITE_REGISTROS = 20;

export function validarRegistro(valor: unknown): Registro | null {
  if (typeof valor !== "object" || valor === null) return null;
  const r = valor as Record<string, unknown>;
  if (typeof r.data !== "string" || Number.isNaN(Date.parse(r.data))) return null;
  if (typeof r.nivel !== "string" || r.nivel.length > 40) return null;
  if (!Number.isInteger(r.acertos) || !Number.isInteger(r.total)) return null;
  if (!Number.isInteger(r.percentual)) return null;
  const acertos = r.acertos as number;
  const total = r.total as number;
  const percentual = r.percentual as number;
  if (total <= 0 || total > 100 || acertos < 0 || acertos > total) return null;
  if (percentual < 0 || percentual > 100) return null;
  return { data: r.data, nivel: r.nivel, acertos, total, percentual };
}

export function lerHistorico(bruto: string | null): {
  registros: Registro[];
  erro: string | null;
} {
  if (!bruto) return { registros: [], erro: null };
  try {
    const parsed: unknown = JSON.parse(bruto);
    if (!Array.isArray(parsed)) {
      return { registros: [], erro: "O histórico salvo estava ilegível e foi ignorado." };
    }
    const registros = parsed
      .map(validarRegistro)
      .filter((r): r is Registro => r !== null)
      .slice(0, LIMITE_REGISTROS);
    return { registros, erro: null };
  } catch {
    return { registros: [], erro: "O histórico salvo estava ilegível e foi ignorado." };
  }
}

export function adicionarRegistro(
  registros: readonly Registro[],
  novo: Registro,
): Registro[] {
  const valido = validarRegistro(novo);
  if (!valido) return [...registros];
  return [valido, ...registros].slice(0, LIMITE_REGISTROS);
}

export function serializarHistorico(registros: readonly Registro[]): string {
  return JSON.stringify(registros.slice(0, LIMITE_REGISTROS));
}
