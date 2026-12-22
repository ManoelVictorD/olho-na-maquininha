import { beforeEach, describe, expect, it } from "vitest";
import { montarApp } from "../src/ui/app";

function montar(): HTMLElement {
  document.body.replaceChildren();
  const raiz = document.createElement("div");
  raiz.id = "app";
  raiz.dataset.estado = "carregando";
  raiz.setAttribute("aria-busy", "true");
  document.body.append(raiz);
  montarApp(raiz);
  return raiz;
}

function clicarPorTexto(raiz: HTMLElement, trecho: string): void {
  const botoes = [...raiz.querySelectorAll("button")];
  const alvo = botoes.find((b) => b.textContent?.includes(trecho));
  if (!alvo) throw new Error(`Botão não encontrado: ${trecho}`);
  alvo.click();
}

describe("interface", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("sai do carregando e mostra título, aviso e níveis", () => {
    const raiz = montar();
    expect(raiz.dataset.estado).toBe("pronto");
    expect(raiz.getAttribute("aria-busy")).toBe("false");
    expect(raiz.textContent).toContain("Olho na maquininha");
    expect(raiz.textContent).toContain("Sem senha de verdade");
    expect(raiz.textContent).toContain("Sessão completa");
  });

  it("joga uma cena, confere, recebe retorno e avança", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Sessão curta");
    expect(raiz.textContent).toContain("Sua decisão no balcão");
    expect(raiz.textContent).toContain("Visor da maquininha");
    const marcas = raiz.querySelectorAll<HTMLInputElement>(".conferencia input");
    expect(marcas).toHaveLength(3);
    marcas[0]!.click();
    marcas[1]!.click();
    clicarPorTexto(raiz, "Pare e confira");
    expect(raiz.textContent).toMatch(/Decisão (certa|trocada)/);
    expect(raiz.textContent).toContain("O sinal:");
    expect(raiz.textContent).toContain("O que fazer:");
    clicarPorTexto(raiz, "Próxima cena");
    expect(raiz.textContent).toContain("Cena 2 de 6");
  });

  it("pausa e retoma sem perder a cena", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Sessão curta");
    clicarPorTexto(raiz, "Pausar");
    expect(raiz.textContent).toContain("Sessão pausada");
    clicarPorTexto(raiz, "Retomar a sessão");
    expect(raiz.textContent).toContain("Sua decisão no balcão");
    expect(raiz.textContent).toContain("Visor da maquininha");
    const marcas = raiz.querySelectorAll<HTMLInputElement>(".conferencia input");
    expect(marcas).toHaveLength(3);
    marcas[0]!.click();
    marcas[1]!.click();
  });

  it("teclado decide com 1, 2 e 3", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Sessão curta");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "2" }));
    expect(raiz.textContent).toMatch(/Decisão (certa|trocada)/);
  });

  it("aba de casos busca, filtra e mostra vazio com recuperação", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Cenas e fonte");
    expect(raiz.textContent).toContain("Febraban");
    const busca = raiz.querySelector<HTMLInputElement>(".busca")!;
    busca.value = "xyz-inexistente";
    busca.dispatchEvent(new Event("input", { bubbles: true }));
    expect(raiz.textContent).toContain("Nenhuma cena encontrada");
    clicarPorTexto(raiz, "Limpar a busca");
    expect(raiz.querySelectorAll(".cartao-cena")).toHaveLength(18);
  });

  it("histórico vazio convida a jogar; ilegível mostra erro com saída", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Meu histórico");
    expect(raiz.textContent).toContain("Nenhuma sessão registrada");
    window.localStorage.setItem("olho-na-maquininha:historico:v1", "{quebrado");
    clicarPorTexto(raiz, "Jogar");
    clicarPorTexto(raiz, "Meu histórico");
    expect(raiz.textContent).toContain("ilegível");
    clicarPorTexto(raiz, "Apagar e recomeçar");
    expect(raiz.textContent).toContain("Nenhuma sessão registrada");
  });

  it("termina a sessão curta, mostra treino fechado e salva histórico", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Sessão curta");
    for (let i = 0; i < 6; i += 1) {
      clicarPorTexto(raiz, "Pode pagar");
      clicarPorTexto(raiz, i === 5 ? "Fechar o treino" : "Próxima cena");
    }
    expect(raiz.textContent).toContain("Treino fechado");
    expect(raiz.textContent).toContain("Patente:");
    expect(raiz.textContent).toContain("Revisão cena a cena");
    clicarPorTexto(raiz, "Meu histórico");
    expect(raiz.textContent).toContain("sessão curto");
  });

  it("texto de cena entra como texto, nunca como HTML", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Cenas e fonte");
    expect(raiz.querySelectorAll("script")).toHaveLength(0);
    expect(raiz.innerHTML).not.toContain("onerror");
  });
});

describe("interface, caminhos restantes", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("treino livre termina sem salvar histórico e volta ao início", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Treino livre");
    for (let i = 0; i < 18; i += 1) {
      clicarPorTexto(raiz, "Recuse e saia");
      clicarPorTexto(raiz, i === 17 ? "Fechar o treino" : "Próxima cena");
    }
    expect(raiz.textContent).toContain("Treino fechado");
    clicarPorTexto(raiz, "Meu histórico");
    expect(raiz.textContent).toContain("Nenhuma sessão registrada");
    clicarPorTexto(raiz, "Jogar");
    clicarPorTexto(raiz, "Voltar ao início");
    expect(raiz.textContent).toContain("Como funciona o treino");
  });

  it("nova sessão completa a partir do treino fechado", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Sessão curta");
    for (let i = 0; i < 6; i += 1) {
      clicarPorTexto(raiz, "Pare e confira");
      clicarPorTexto(raiz, i === 5 ? "Fechar o treino" : "Próxima cena");
    }
    clicarPorTexto(raiz, "Nova sessão completa");
    expect(raiz.textContent).toContain("Cena 1 de 12");
  });

  it("filtro por decisão e busca com resultado", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Cenas e fonte");
    const seletor = raiz.querySelector<HTMLSelectElement>(".filtro")!;
    seletor.value = "conferir";
    seletor.dispatchEvent(new Event("change", { bubbles: true }));
    expect(raiz.querySelectorAll(".cartao-cena")).toHaveLength(6);
    const busca = raiz.querySelector<HTMLInputElement>(".busca")!;
    busca.value = "reflexo";
    busca.dispatchEvent(new Event("input", { bubbles: true }));
    expect(raiz.querySelectorAll(".cartao-cena")).toHaveLength(1);
  });

  it("Enter avança no retorno e P pausa e retoma", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Sessão curta");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "p" }));
    expect(raiz.textContent).toContain("Sessão pausada");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "p" }));
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "1" }));
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    expect(raiz.textContent).toContain("Cena 2 de 6");
  });

  it("apaga histórico com registros", () => {
    window.localStorage.setItem(
      "olho-na-maquininha:historico:v1",
      JSON.stringify([
        { data: "2026-12-21T12:00:00.000Z", nivel: "curto", acertos: 4, total: 6, percentual: 67 },
      ]),
    );
    const raiz = montar();
    clicarPorTexto(raiz, "Meu histórico");
    expect(raiz.textContent).toContain("sessão curto");
    clicarPorTexto(raiz, "Apagar o histórico");
    expect(raiz.textContent).toContain("Nenhuma sessão registrada");
  });
});
