// Motor puro do jogo: sem DOM, sem rede, sem relógio escondido.
// Toda a regra de negócio vive aqui e é testada sem navegador.

import { CASOS, type Caso, type Decisao } from "./casos";

export type Nivel = "curto" | "completo" | "treino";

const TAMANHOS: Record<Nivel, number> = {
  curto: 6,
  completo: 12,
  treino: 18,
};

interface Resposta {
  casoId: string;
  escolha: Decisao;
  certa: boolean;
  conferencias: number;
  pontos: number;
}

// Progressão: decisão certa vale 100 pontos e cada conferência feita
// antes de decidir (valor, visor, cartão) soma 10, até 30 por cena.
// Errar não pontua, mesmo conferindo: conferir serve para decidir bem.
const PONTOS_ACERTO = 100;
const PONTOS_CONFERENCIA = 10;
const MAX_CONFERENCIAS = 3;

export function pontosDaResposta(certa: boolean, conferencias: number): number {
  if (!certa) return 0;
  const validas = Math.max(0, Math.min(MAX_CONFERENCIAS, Math.floor(conferencias)));
  return PONTOS_ACERTO + validas * PONTOS_CONFERENCIA;
}

export interface Partida {
  nivel: Nivel;
  casos: Caso[];
  indice: number;
  respostas: Resposta[];
  sequencia: number;
  melhorSequencia: number;
  encerrada: boolean;
}

// Gerador determinístico simples (mulberry32) para a ordem dos casos ser
// reproduzível em teste e diferente a cada partida real.
export function criarAleatorio(semente: number): () => number {
  let estado = semente >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function embaralhar<T>(itens: readonly T[], aleatorio: () => number): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(aleatorio() * (i + 1));
    const atual = copia[i] as T;
    copia[i] = copia[j] as T;
    copia[j] = atual;
  }
  return copia;
}

// Monta a partida garantindo mistura das três decisoes: reparte os
// casos por decisao e sorteia dentro de cada uma, para o jogador nunca
// receber uma sequência só de cenas seguras, por exemplo.
export function criarPartida(
  nivel: Nivel,
  semente: number,
  casos: readonly Caso[] = CASOS,
): Partida {
  const total = Math.min(TAMANHOS[nivel], casos.length);
  const aleatorio = criarAleatorio(semente);
  const porDecisao = new Map<Decisao, Caso[]>();
  for (const caso of embaralhar(casos, aleatorio)) {
    const lista = porDecisao.get(caso.decisao) ?? [];
    lista.push(caso);
    porDecisao.set(caso.decisao, lista);
  }
  const escolhidos: Caso[] = [];
  const decisoes = [...porDecisao.keys()];
  let rodada = 0;
  while (escolhidos.length < total) {
    let avancou = false;
    for (const decisao of decisoes) {
      if (escolhidos.length >= total) break;
      const lista = porDecisao.get(decisao) ?? [];
      const caso = lista[rodada];
      if (caso) {
        escolhidos.push(caso);
        avancou = true;
      }
    }
    if (!avancou) break;
    rodada += 1;
  }
  return {
    nivel,
    casos: embaralhar(escolhidos, aleatorio),
    indice: 0,
    respostas: [],
    sequencia: 0,
    melhorSequencia: 0,
    encerrada: escolhidos.length === 0,
  };
}

export function casoAtual(partida: Partida): Caso | null {
  if (partida.encerrada) return null;
  return partida.casos[partida.indice] ?? null;
}

export interface Retorno {
  certa: boolean;
  decisaoCerta: Decisao;
  caso: Caso;
  pontos: number;
}

export function responder(
  partida: Partida,
  escolha: Decisao,
  conferencias = 0,
): Retorno {
  const caso = casoAtual(partida);
  if (!caso || partida.encerrada) {
    throw new Error("Não há cena aberta para responder.");
  }
  const certa = escolha === caso.decisao;
  const pontos = pontosDaResposta(certa, conferencias);
  partida.respostas.push({
    casoId: caso.id,
    escolha,
    certa,
    conferencias: Math.max(0, Math.min(MAX_CONFERENCIAS, Math.floor(conferencias))),
    pontos,
  });
  partida.sequencia = certa ? partida.sequencia + 1 : 0;
  partida.melhorSequencia = Math.max(partida.melhorSequencia, partida.sequencia);
  return { certa, decisaoCerta: caso.decisao, caso, pontos };
}

export function avancar(partida: Partida): boolean {
  if (partida.indice + 1 >= partida.casos.length) {
    partida.encerrada = true;
    return false;
  }
  partida.indice += 1;
  return true;
}

export interface Placar {
  acertos: number;
  total: number;
  percentual: number;
  pontos: number;
  pontosMaximos: number;
  melhorSequencia: number;
  porDecisao: Record<Decisao, { acertos: number; total: number }>;
}

export function placar(partida: Partida): Placar {
  const porDecisao: Placar["porDecisao"] = {
    recusar: { acertos: 0, total: 0 },
    "conferir": { acertos: 0, total: 0 },
    "pagar": { acertos: 0, total: 0 },
  };
  let acertos = 0;
  let pontos = 0;
  for (const resposta of partida.respostas) {
    const caso = partida.casos.find((c) => c.id === resposta.casoId);
    if (!caso) continue;
    porDecisao[caso.decisao].total += 1;
    pontos += resposta.pontos;
    if (resposta.certa) {
      acertos += 1;
      porDecisao[caso.decisao].acertos += 1;
    }
  }
  const total = partida.respostas.length;
  return {
    acertos,
    total,
    percentual: total === 0 ? 0 : Math.round((acertos / total) * 100),
    pontos,
    pontosMaximos: total * (PONTOS_ACERTO + MAX_CONFERENCIAS * PONTOS_CONFERENCIA),
    melhorSequencia: partida.melhorSequencia,
    porDecisao,
  };
}

export function patente(p: Placar): string {
  if (p.total === 0) return "Sem patente ainda";
  if (p.percentual >= 90) return "Olho de águia do balcão";
  if (p.percentual >= 70) return "Conferente experiente";
  if (p.percentual >= 50) return "Cliente atento em formação";
  return "Aprendiz do balcão";
}

export function veredito(p: Placar): string {
  if (p.total === 0) return "Nenhuma cena decidida ainda.";
  if (p.percentual >= 90)
    return "Balcão dominado: você paga o seguro, para no duvidoso e recusa o golpe sem hesitar.";
  if (p.percentual >= 70)
    return "Quase lá: o olho está treinado, falta afiar as cenas de fronteira entre conferir e recusar.";
  if (p.percentual >= 50)
    return "Meio caminho: releia o sinal de cada cena que escapou antes de decidir.";
  return "Vale treinar de novo: confira valor, visor e cartão antes de qualquer senha.";
}

export function filtrarCasos(
  busca: string,
  decisao: Decisao | "todas",
  casos: readonly Caso[] = CASOS,
): Caso[] {
  const termo = busca
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
  return casos.filter((caso) => {
    if (decisao !== "todas" && caso.decisao !== decisao) return false;
    if (!termo) return true;
    const texto = `${caso.local} ${caso.titulo} ${caso.cenario}`
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
    return texto.includes(termo);
  });
}
