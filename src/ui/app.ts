// Interface do jogo: balcão presencial com maquininha, conferências
// (valor, visor, cartão) e três decisões. Acessível por teclado e toque.
// Estados: carregando (no HTML), início, jogando, retorno, pausa, fim,
// vazio (busca e histórico) e erro (histórico ilegível, com recuperação).

import { CASOS, FONTE, ROTULOS, type Decisao } from "../core/casos";
import {
  avancar,
  casoAtual,
  criarPartida,
  filtrarCasos,
  patente,
  placar,
  responder,
  veredito,
  type Nivel,
  type Partida,
} from "../core/jogo";
import {
  adicionarRegistro,
  CHAVE_HISTORICO,
  lerHistorico,
  serializarHistorico,
  type Registro,
} from "../core/historico";
import { botao, el, limpar } from "./dom";

type Aba = "jogar" | "casos" | "historico";
type Fase = "inicio" | "jogando" | "retorno" | "pausa" | "fim";

const DECISOES: Decisao[] = ["pagar", "conferir", "recusar"];
const CONFERENCIAS = [
  "Conferi o valor combinado",
  "Li o visor da maquininha",
  "Meu cartão está na minha mão",
] as const;
const DICAS: Record<Decisao, string> = {
  pagar: "Valor, visor e cartão conferidos: compra segura, pague e guarde o comprovante.",
  conferir: "Algo não bate, mas pode corrigir na hora: pare, confira e só pague depois.",
  recusar: "Sinal de golpe: não digite a senha, pegue o cartão e saia.",
};

export function montarApp(raiz: HTMLElement): void {
  let aba: Aba = "jogar";
  let fase: Fase = "inicio";
  let partida: Partida | null = null;
  let ultimoRetorno: { certa: boolean; decisaoCerta: Decisao; pontos: number } | null = null;
  let conferencias = [false, false, false];
  let busca = "";
  let filtro: Decisao | "todas" = "todas";
  let avisoHistorico: string | null = null;

  raiz.dataset.estado = "pronto";
  raiz.setAttribute("aria-busy", "false");
  limpar(raiz);

  const cabecalho = el("header", "cabecalho");
  const faixa = el("div", "faixa");
  faixa.append(
    el("p", "faixa-treino", "Treino presencial · golpes de Natal"),
    el("p", "selo-lei", "Sem senha de verdade"),
  );
  const titulo = el("h1", "titulo", "Olho na maquininha");
  const subtitulo = el(
    "p",
    "subtitulo",
    "O golpe acontece em segundos, na sua frente. Em cada cena, confira valor, visor e cartão, e decida: pode pagar, pare e confira ou recuse e saia.",
  );
  const fonte = el(
    "p",
    "fonte",
    `Fonte: ${FONTE.nome}, ${FONTE.data}: cinco golpes das compras de Natal. Cenas de treino com valores fictícios, em linguagem simples.`,
  );
  cabecalho.append(faixa, titulo, subtitulo, fonte);

  const nav = el("nav", "abas");
  nav.setAttribute("aria-label", "Seções do jogo");
  const botoesAba = new Map<Aba, HTMLButtonElement>();
  for (const [id, rotulo] of [
    ["jogar", "Jogar"],
    ["casos", "Cenas e fonte"],
    ["historico", "Meu histórico"],
  ] as [Aba, string][]) {
    const b = botao("aba", rotulo, () => {
      aba = id;
      desenhar();
    });
    botoesAba.set(id, b);
    nav.append(b);
  }

  const conteudo = el("main", "conteudo");
  conteudo.id = "conteudo";
  conteudo.tabIndex = -1;

  const rodape = el("footer", "rodape");
  rodape.append(
    el(
      "p",
      "",
      "Treino didático, 100% local: nenhuma resposta sai deste navegador e nenhuma senha é pedida. Na dúvida real, pare, não digite a senha e fale com o seu banco.",
    ),
  );

  raiz.append(cabecalho, nav, conteudo, rodape);

  function lerRegistros(): Registro[] {
    try {
      const lido = lerHistorico(window.localStorage.getItem(CHAVE_HISTORICO));
      avisoHistorico = lido.erro;
      return lido.registros;
    } catch {
      avisoHistorico = "O navegador bloqueou o histórico local.";
      return [];
    }
  }

  function salvarRegistro(registro: Registro): void {
    try {
      const atual = lerRegistros();
      window.localStorage.setItem(
        CHAVE_HISTORICO,
        serializarHistorico(adicionarRegistro(atual, registro)),
      );
    } catch {
      avisoHistorico = "Não foi possível salvar o histórico neste navegador.";
    }
  }

  function comecar(nivel: Nivel): void {
    partida = criarPartida(nivel, Date.now() % 2147483647);
    fase = "jogando";
    ultimoRetorno = null;
    conferencias = [false, false, false];
    desenhar();
  }

  function decidir(decisao: Decisao): void {
    if (!partida || fase !== "jogando") return;
    const feitas = conferencias.filter(Boolean).length;
    const retorno = responder(partida, decisao, feitas);
    ultimoRetorno = {
      certa: retorno.certa,
      decisaoCerta: retorno.decisaoCerta,
      pontos: retorno.pontos,
    };
    fase = "retorno";
    desenhar();
  }

  function proximo(): void {
    if (!partida) return;
    conferencias = [false, false, false];
    if (avancar(partida)) {
      fase = "jogando";
    } else {
      fase = "fim";
      const p = placar(partida);
      if (partida.nivel !== "treino") {
        salvarRegistro({
          data: new Date().toISOString(),
          nivel: partida.nivel,
          acertos: p.acertos,
          total: p.total,
          percentual: p.percentual,
        });
      }
    }
    desenhar();
  }

  function desenharInicio(): void {
    const secao = el("section", "painel inicio");
    secao.append(
      el("h2", "", "Como funciona o treino no balcão"),
      el(
        "p",
        "",
        "Cada cena coloca você diante de uma maquininha: na feira, na loja ou na entrega. Marque as conferências que fez (valor, visor e cartão valem pontos), decida e leia o sinal explicado em linguagem simples.",
      ),
    );
    const regras = el("ul", "regras");
    for (const decisao of DECISOES) {
      const item = el("li", `regra regra-${decisao}`);
      item.append(el("strong", "", ROTULOS[decisao]), el("span", "", DICAS[decisao]));
      regras.append(item);
    }
    secao.append(regras);
    const niveis = el("div", "niveis");
    niveis.append(
      botao("nivel", "Sessão curta · 6 cenas", () => comecar("curto")),
      botao("nivel nivel-destaque", "Sessão completa · 12 cenas", () => comecar("completo")),
      botao("nivel", "Treino livre · 18 cenas, sem placar salvo", () => comecar("treino")),
    );
    secao.append(
      niveis,
      el(
        "p",
        "teclado",
        "Teclado: 1 pode pagar, 2 pare e confira, 3 recuse e saia, P pausa, Enter avança. Toque e leitor de tela funcionam em tudo.",
      ),
    );
    conteudo.append(secao);
  }

  function desenharPlacar(): HTMLElement {
    const barra = el("div", "placar");
    if (!partida) return barra;
    const p = placar(partida);
    const progresso = el("progress", "progresso");
    progresso.max = partida.casos.length;
    progresso.value = partida.respostas.length;
    progresso.setAttribute(
      "aria-label",
      `Progresso: ${partida.respostas.length} de ${partida.casos.length} cenas`,
    );
    barra.append(
      el("span", "placar-item", `Cena ${Math.min(partida.indice + 1, partida.casos.length)} de ${partida.casos.length}`),
      el("span", "placar-item", `Acertos: ${p.acertos}`),
      el("span", "placar-item", `Sequência: ${partida.sequencia}`),
      el("span", "placar-item", `Pontos: ${p.pontos}`),
      progresso,
    );
    return barra;
  }

  function desenharJogo(): void {
    if (!partida) return desenharInicio();
    const caso = casoAtual(partida);
    if (!caso) return desenharFim();
    const grade = el("div", "grade-jogo");
    const ficha = el("article", "cena-card");
    const maquininha = el("div", "maquininha");
    maquininha.setAttribute("aria-label", "Resumo da maquininha nesta cena");
    const visor = el("div", "visor");
    visor.append(
      el("span", "visor-rotulo", "Visor da maquininha"),
      el("strong", "visor-valor", caso.visor),
    );
    const dados = el("dl", "dados-cena");
    for (const [termo, valor] of [
      ["Valor combinado", caso.combinado],
      ["Seu cartão", caso.cartao],
    ] as const) {
      const linha = el("div", "dado-cena");
      linha.append(el("dt", "", termo), el("dd", "", valor));
      dados.append(linha);
    }
    const teclado = el("div", "teclado-maquininha");
    teclado.setAttribute("aria-hidden", "true");
    for (const tecla of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"]) {
      teclado.append(el("span", "tecla", tecla));
    }
    maquininha.append(visor, dados, teclado);
    ficha.append(
      el("p", "cena-local", `Cena · ${caso.local}`),
      el("h2", "cena-titulo", caso.titulo),
      el("p", "cena-texto", caso.cenario),
      maquininha,
      el("p", "cena-pergunta", `Pergunta-chave: ${caso.perguntaChave}`),
    );
    const coluna = el("div", "coluna-decisoes");
    const caixaConferencias = el("fieldset", "conferencias");
    caixaConferencias.append(el("legend", "", "Antes de decidir, confira (vale pontos)"));
    CONFERENCIAS.forEach((rotulo, indice) => {
      const item = el("label", "conferencia");
      const marca = el("input", "");
      marca.type = "checkbox";
      marca.checked = conferencias[indice] ?? false;
      marca.disabled = fase !== "jogando";
      marca.addEventListener("change", () => {
        conferencias[indice] = marca.checked;
      });
      item.append(marca, el("span", "", rotulo));
      caixaConferencias.append(item);
    });
    coluna.append(caixaConferencias);
    coluna.append(el("p", "decisoes-rotulo", "Sua decisão no balcão"));
    DECISOES.forEach((decisao, indice) => {
      const b = botao(
        `decisao-btn decisao-${decisao}`,
        `${indice + 1} · ${ROTULOS[decisao]}`,
        () => decidir(decisao),
      );
      b.disabled = fase !== "jogando";
      if (fase === "retorno" && ultimoRetorno?.decisaoCerta === decisao) {
        b.classList.add("decisao-certa");
      }
      coluna.append(b);
    });
    coluna.append(
      botao("acao-secundaria", fase === "pausa" ? "Retomar" : "Pausar (P)", () => {
        fase = fase === "pausa" ? "jogando" : "pausa";
        desenhar();
      }),
    );
    grade.append(ficha, coluna);
    conteudo.append(desenharPlacar(), grade);

    if (fase === "pausa") {
      const aviso = el("section", "painel pausa");
      aviso.setAttribute("role", "status");
      aviso.append(
        el("h2", "", "Sessão pausada"),
        el("p", "", "O balcão espera. Retome quando quiser, nada foi perdido."),
        botao("nivel nivel-destaque", "Retomar a sessão", () => {
          fase = "jogando";
          desenhar();
        }),
      );
      conteudo.append(aviso);
    }

    if (fase === "retorno" && ultimoRetorno) {
      const retorno = el("section", `painel retorno ${ultimoRetorno.certa ? "retorno-certo" : "retorno-errado"}`);
      retorno.setAttribute("role", "status");
      retorno.append(
        el(
          "h2",
          "",
          ultimoRetorno.certa
            ? `Decisão certa. Você fez ${ultimoRetorno.pontos} pontos nesta cena.`
            : `Decisão trocada: era ${ROTULOS[ultimoRetorno.decisaoCerta]}.`,
        ),
        el("p", "", `O sinal: ${caso.sinal}`),
        el("p", "", `O que fazer: ${caso.oQueFazer}`),
        botao(
          "nivel nivel-destaque",
          partida.indice + 1 >= partida.casos.length ? "Fechar o treino" : "Próxima cena",
          proximo,
        ),
      );
      conteudo.append(retorno);
    }
  }

  function desenharFim(): void {
    if (!partida) return desenharInicio();
    const p = placar(partida);
    const secao = el("section", "painel fim");
    secao.append(
      el("h2", "", "Treino fechado"),
      el("p", "fim-placar", `${p.acertos} de ${p.total} acertos (${p.percentual}%)`),
      el("p", "fim-patente", `Patente: ${patente(p)} · ${p.pontos} de ${p.pontosMaximos} pontos`),
      el("p", "", veredito(p)),
      el("p", "", `Melhor sequência: ${p.melhorSequencia} decisões certas seguidas.`),
    );
    const tabela = el("ul", "fim-decisoes");
    for (const decisao of DECISOES) {
      const linha = p.porDecisao[decisao];
      tabela.append(
        el("li", "", `${ROTULOS[decisao]}: ${linha.acertos} de ${linha.total}`),
      );
    }
    secao.append(tabela);
    const revisao = el("div", "revisao");
    revisao.append(el("h3", "", "Revisão cena a cena"));
    for (const resposta of partida.respostas) {
      const caso = partida.casos.find((c) => c.id === resposta.casoId);
      if (!caso) continue;
      const item = el("article", `revisao-item ${resposta.certa ? "ok" : "troca"}`);
      item.append(
        el("h4", "", `${caso.titulo} · ${ROTULOS[caso.decisao]}`),
        el("p", "", caso.sinal),
      );
      revisao.append(item);
    }
    secao.append(
      revisao,
      botao("nivel nivel-destaque", "Nova sessão completa", () => comecar("completo")),
      botao("nivel", "Voltar ao início", () => {
        fase = "inicio";
        partida = null;
        desenhar();
      }),
    );
    conteudo.append(secao);
  }

  function desenharCasos(): void {
    const secao = el("section", "painel casos");
    secao.append(
      el("h2", "", "Cenas e fonte"),
      el("p", "", FONTE.resumo),
      el(
        "p",
        "",
        "As 18 cenas são treino didático montado a partir dos golpes citados pela fonte, com valores fictícios. Nenhuma cena pede senha de verdade: o treino é reconhecer o sinal antes de digitar.",
      ),
    );
    const buscaInput = el("input", "busca");
    buscaInput.type = "search";
    buscaInput.placeholder = "Buscar cena, por exemplo: visor";
    buscaInput.value = busca;
    buscaInput.setAttribute("aria-label", "Buscar cena");
    buscaInput.addEventListener("input", () => {
      busca = buscaInput.value;
      desenhar();
      const novo = conteudo.querySelector<HTMLInputElement>(".busca");
      novo?.focus();
      novo?.setSelectionRange(novo.value.length, novo.value.length);
    });
    const seletor = el("select", "filtro");
    seletor.setAttribute("aria-label", "Filtrar por decisão");
    for (const [valor, rotulo] of [
      ["todas", "Todas as decisões"],
      ["pagar", "Pode pagar"],
      ["conferir", "Pare e confira"],
      ["recusar", "Recuse e saia"],
    ] as [Decisao | "todas", string][]) {
      const opcao = el("option", "", rotulo);
      opcao.value = valor;
      opcao.selected = filtro === valor;
      seletor.append(opcao);
    }
    seletor.addEventListener("change", () => {
      filtro = seletor.value as Decisao | "todas";
      desenhar();
    });
    const ferramentas = el("div", "ferramentas");
    ferramentas.append(buscaInput, seletor);
    secao.append(ferramentas);

    const achados = filtrarCasos(busca, filtro, CASOS);
    if (achados.length === 0) {
      const vazio = el("div", "vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma cena encontrada com essa busca."),
        botao("nivel", "Limpar a busca", () => {
          busca = "";
          filtro = "todas";
          desenhar();
        }),
      );
      secao.append(vazio);
    } else {
      const lista = el("div", "lista-cenas");
      for (const caso of achados) {
        const cartao = el("article", `cartao-cena cartao-${caso.decisao}`);
        cartao.append(
          el("p", "cena-local", `${caso.local} · ${ROTULOS[caso.decisao]}`),
          el("h3", "", caso.titulo),
          el("p", "", caso.cenario),
          el("p", "", caso.sinal),
        );
        lista.append(cartao);
      }
      secao.append(lista);
    }
    conteudo.append(secao);
  }

  function desenharHistorico(): void {
    const registros = lerRegistros();
    const secao = el("section", "painel historico");
    secao.append(el("h2", "", "Meu histórico neste navegador"));
    if (avisoHistorico) {
      const erro = el("div", "erro");
      erro.setAttribute("role", "alert");
      erro.append(
        el("p", "", avisoHistorico),
        botao("nivel", "Apagar e recomeçar o histórico", () => {
          try {
            window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            // Sem acesso ao armazenamento, a tela segue utilizável.
          }
          avisoHistorico = null;
          desenhar();
        }),
      );
      secao.append(erro);
    }
    if (registros.length === 0) {
      const vazio = el("div", "vazio");
      vazio.setAttribute("role", "status");
      vazio.append(
        el("p", "", "Nenhuma sessão registrada ainda. Jogue uma sessão curta ou completa e o resultado aparece aqui."),
        botao("nivel nivel-destaque", "Jogar agora", () => {
          aba = "jogar";
          desenhar();
        }),
      );
      secao.append(vazio);
    } else {
      const lista = el("ul", "lista-historico");
      for (const registro of registros) {
        const data = new Date(registro.data).toLocaleDateString("pt-BR");
        lista.append(
          el(
            "li",
            "",
            `${data} · sessão ${registro.nivel}: ${registro.acertos} de ${registro.total} (${registro.percentual}%)`,
          ),
        );
      }
      secao.append(
        lista,
        botao("acao-secundaria", "Apagar o histórico", () => {
          try {
            window.localStorage.removeItem(CHAVE_HISTORICO);
          } catch {
            avisoHistorico = "O navegador bloqueou a limpeza do histórico.";
          }
          desenhar();
        }),
      );
    }
    conteudo.append(secao);
  }

  function desenhar(): void {
    for (const [id, b] of botoesAba) {
      b.classList.toggle("aba-ativa", id === aba);
      b.setAttribute("aria-current", id === aba ? "page" : "false");
    }
    limpar(conteudo);
    if (aba === "casos") return desenharCasos();
    if (aba === "historico") return desenharHistorico();
    if (fase === "inicio") return desenharInicio();
    if (fase === "fim") return desenharFim();
    return desenharJogo();
  }

  document.addEventListener("keydown", (evento) => {
    if (aba !== "jogar") return;
    const alvo = evento.target as HTMLElement | null;
    if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "SELECT")) return;
    if (evento.key === "1") decidir("pagar");
    else if (evento.key === "2") decidir("conferir");
    else if (evento.key === "3") decidir("recusar");
    else if (evento.key.toLowerCase() === "p" && partida) {
      fase = fase === "pausa" ? "jogando" : "pausa";
      desenhar();
    } else if (evento.key === "Enter" && fase === "retorno") proximo();
  });

  desenhar();
}
