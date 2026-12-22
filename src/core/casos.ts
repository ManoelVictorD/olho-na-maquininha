// Cenas do jogo Olho na Maquininha.
//
// Fonte do contexto: a Febraban listou, em 17/12/2026, cinco golpes das
// compras de Natal, incluindo a troca do cartão depois da senha, a
// maquininha com visor quebrado cobrando valor maior e o golpe do
// presente na entrega (Febraban via Agência Brasil, 17/12/2026).
//
// As 18 cenas são treino didático em linguagem simples, com valores
// fictícios de exercício. Elas treinam três decisões no balcão: pagar
// quando está tudo conferido; parar e conferir quando algo não bate mas
// pode ser corrigido na hora, com o cartão na sua mão; e recusar e sair
// quando o sinal é de golpe. Nenhuma cena pede senha de verdade.

export type Decisao = "pagar" | "conferir" | "recusar";

export interface Caso {
  id: string;
  local: string;
  titulo: string;
  cenario: string;
  combinado: string;
  visor: string;
  cartao: string;
  decisao: Decisao;
  sinal: string;
  oQueFazer: string;
  perguntaChave: string;
}

export const FONTE = {
  nome: "Febraban via Agência Brasil",
  data: "17/12/2026",
  atualizadoEm: "2026-12-22",
  validoAte: "2027-06-17",
  resumo:
    "A Febraban listou cinco golpes das compras de Natal em 17/12/2026, incluindo troca do cartão após a senha, maquininha com visor quebrado cobrando valor maior e golpe do presente na entrega. Este jogo treina a decisão presencial, cena a cena.",
} as const;

export const ROTULOS: Record<Decisao, string> = {
  pagar: "Pode pagar",
  conferir: "Pare e confira",
  recusar: "Recuse e saia",
};

function cena(
  id: string,
  local: string,
  titulo: string,
  cenario: string,
  combinado: string,
  visor: string,
  cartao: string,
  decisao: Decisao,
  sinal: string,
  oQueFazer: string,
  perguntaChave: string,
): Caso {
  return { id, local, titulo, cenario, combinado, visor, cartao, decisao, sinal, oQueFazer, perguntaChave };
}

export const CASOS: readonly Caso[] = [
  cena("feira-valor-certo", "Feira de Natal", "O enfeite pelo preço da plaquinha",
    "A barraca anuncia o enfeite por R$ 45,00. A vendedora vira a maquininha para você, o visor mostra R$ 45,00 e ela espera você aproximar o seu cartão, sem tocar nele.",
    "R$ 45,00", "R$ 45,00, legível", "Na sua mão o tempo todo", "pagar",
    "Valor combinado e valor do visor são o mesmo, o visor está legível e o cartão nunca saiu da sua mão. É assim que uma compra presencial segura se parece.",
    "Pague, confira o comprovante e guarde o cartão na carteira antes de sair da barraca.",
    "O valor do visor é exatamente o valor combinado?"),
  cena("loja-comprovante-na-hora", "Loja do bairro", "O presente com comprovante impresso",
    "O brinquedo custa R$ 129,90. O caixa mostra o valor no visor, você insere o cartão, digita a senha cobrindo o teclado e o comprovante sai com o mesmo valor.",
    "R$ 129,90", "R$ 129,90, legível", "Você insere e retira", "pagar",
    "Tudo conferido em voz alta e no papel: valor, visor e comprovante contam a mesma história, e o cartão voltou para a sua mão na hora.",
    "Pague e confira nome da loja e valor no comprovante antes de guardar.",
    "Comprovante, visor e preço combinado batem?"),
  cena("entrega-taxa-combinada", "Entrega em casa", "A taxa que já estava combinada",
    "Você encomendou a cesta de Natal e a taxa de entrega de R$ 12,00 foi combinada na compra. O entregador mostra a maquininha com R$ 12,00 no visor e aguarda na porta, sem pressa.",
    "R$ 12,00 de taxa", "R$ 12,00, legível", "Na sua mão", "pagar",
    "Taxa combinada antes, valor certo no visor e nenhuma pressa para você digitar. Entrega segura não inventa cobrança na porta.",
    "Pague só a taxa combinada e peça o comprovante da maquininha.",
    "Essa cobrança foi combinada antes da entrega?"),
  cena("mercado-aproximacao", "Mercadinho", "Aproximou, apitou, acabou",
    "As compras somam R$ 86,40. A atendente gira a maquininha, o visor mostra R$ 86,40 e você aproxima o cartão sem soltar. A tela confirma o valor aprovado.",
    "R$ 86,40", "R$ 86,40, legível", "Na sua mão", "pagar",
    "Pagamento por aproximação com o cartão na sua mão e valor conferido antes do apito. Ninguém precisou levar seu cartão para longe.",
    "Confira a tela de aprovado e o valor, e só então guarde o cartão.",
    "Você viu o valor antes de aproximar o cartão?"),
  cena("farmacia-senha-coberta", "Farmácia", "Senha digitada com a mão cobrindo",
    "O remédio custa R$ 58,20. O visor mostra R$ 58,20, você insere o cartão e digita a senha cobrindo o teclado com a outra mão. O atendente olha para o lado.",
    "R$ 58,20", "R$ 58,20, legível", "Você insere e retira", "pagar",
    "Valor certo, visor legível, senha protegida da vista dos outros e cartão de volta na hora. O ritual completo foi cumprido.",
    "Pague, retire o cartão você mesmo e confira o comprovante.",
    "Sua senha ficou escondida de quem estava perto?"),
  cena("papelaria-desconto-no-visor", "Papelaria", "O desconto apareceu no visor",
    "O papel de presente era R$ 30,00 e a loja deu desconto: o visor mostra R$ 27,00. A vendedora aponta o valor menor antes de você pagar e o cartão fica com você.",
    "R$ 27,00 com desconto", "R$ 27,00, legível", "Na sua mão", "pagar",
    "Quando o valor muda para menos e a loja mostra antes, sem esconder o visor, o sinal é de transparência, não de golpe.",
    "Pague o valor do visor e guarde o comprovante com o desconto.",
    "A mudança de valor foi mostrada antes do pagamento?"),
  cena("valor-maior-sem-explicacao", "Loja de brinquedos", "O visor cobra mais que a etiqueta",
    "A etiqueta marca R$ 99,00, mas a maquininha mostra R$ 119,00. O vendedor diz que é só uma taxa do sistema e pede para você digitar a senha logo.",
    "R$ 99,00", "R$ 119,00, legível", "Na sua mão", "conferir",
    "Valor do visor maior que o combinado é o sinal clássico para parar. Pode ser erro de digitação, mas quem confere é você, antes da senha, nunca depois.",
    "Pare, peça para corrigir para R$ 99,00 na sua frente e só pague com o valor certo no visor. Se não corrigir, não pague.",
    "Por que o visor cobra mais do que o combinado?"),
  cena("visor-com-reflexo", "Feira livre", "O sol apagou o visor",
    "O queijo custa R$ 64,00. O visor da maquininha está com reflexo do sol e você não consegue ler o valor. A feirante oferece sombra e espera você conferir.",
    "R$ 64,00", "Ilegível pelo reflexo", "Na sua mão", "conferir",
    "Visor que você não lê é visor que você não aprovou. A feirante aceitar esperar e mostrar de novo é bom sinal, mas a leitura vem antes do pagamento.",
    "Pare, mude de posição, leia o valor com calma e só pague depois de ver R$ 64,00 no visor.",
    "Você consegue ler o valor com os próprios olhos?"),
  cena("aproximacao-falhou", "Padaria", "A aproximação falhou duas vezes",
    "O panetone custa R$ 42,50 e o visor mostra R$ 42,50. A aproximação falha duas vezes e o atendente sugere inserir o cartão e digitar a senha, com a maquininha virada para você.",
    "R$ 42,50", "R$ 42,50, legível", "Na sua mão", "conferir",
    "Falha de aproximação acontece. O cuidado é conferir se a primeira tentativa não cobrou antes de tentar de outro jeito, para não pagar duas vezes.",
    "Pare, peça a tela ou o comprovante da tentativa que falhou, confirme que não houve cobrança e só então insira o cartão.",
    "A tentativa que falhou cobrou ou não cobrou?"),
  cena("fila-apressando", "Shopping lotado", "A fila inteira apressando",
    "O presente custa R$ 210,00 e o visor mostra R$ 210,00, mas a fila reclama e o caixa pede para você digitar a senha rápido, sem conferir nada.",
    "R$ 210,00", "R$ 210,00, legível", "Na sua mão", "conferir",
    "Pressa é o ambiente perfeito do golpe, porque ninguém confere. O valor parece certo, mas a decisão de conferir é sua e leva segundos.",
    "Pare, respire, confira valor e visor com calma e digite a senha cobrindo o teclado. Fila nenhuma paga a sua conta.",
    "Quem está com pressa: você ou quem quer seu dinheiro?"),
  cena("comprovante-nao-saiu", "Loja de roupas", "Pagou, mas o comprovante não saiu",
    "A blusa custou R$ 139,90, o visor estava certo e você pagou. A maquininha travou e não imprimiu comprovante. A vendedora pede para passar o cartão de novo.",
    "R$ 139,90", "Travou depois do pagamento", "De volta na sua mão", "conferir",
    "Passar de novo sem prova de que a primeira cobrança falhou é como nascem as cobranças em dobro. Primeiro a prova, depois qualquer nova tentativa.",
    "Pare, confira o aplicativo do banco ou peça o registro da maquininha. Só passe de novo com prova de que não cobrou.",
    "Existe prova de que a primeira cobrança não aconteceu?"),
  cena("cartao-levado-ao-fundo", "Restaurante", "O cartão ia passear até o fundo",
    "A conta é R$ 154,00. O garçom pega seu cartão e diz que vai levar até a maquininha no fundo do salão, longe da sua vista, e já volta.",
    "R$ 154,00", "Longe da sua vista", "Saindo da sua mão", "conferir",
    "Cartão longe dos seus olhos é cartão fora do seu controle: é assim que ele pode ser trocado ou copiado. A maquininha vem até você, nunca o contrário.",
    "Pare, peça a maquininha na mesa e pague com o cartão na sua mão. Se não trouxerem, levante e pague no caixa vendo tudo.",
    "Seu cartão vai sair do alcance dos seus olhos?"),
  cena("visor-quebrado-valor-maior", "Entrega de presente", "Visor quebrado, valor escondido",
    "O entregador diz que a taxa é R$ 5,00, mas a maquininha tem o visor quebrado e não dá para ler nada. Ele insiste: digita a senha que eu confirmo aqui.",
    "R$ 5,00 anunciados", "Quebrado, ilegível", "Na sua mão, por enquanto", "recusar",
    "É o golpe citado pela Febraban em 17/12/2026: visor quebrado escondendo cobrança maior que a anunciada. Quem não mostra o valor não merece a sua senha.",
    "Recuse, não digite a senha, feche a porta e pague por outro meio combinando antes com a loja.",
    "Se o visor não mostra, quem garante o valor?"),
  cena("cartao-trocado-na-devolucao", "Loja cheia", "O cartão devolvido não é o seu",
    "Você pagou R$ 89,00 e o vendedor devolve um cartão parecido, mas com outro nome e outro banco. Ele diz que deve ter confundido e pede para você não se preocupar.",
    "R$ 89,00 pagos", "R$ 89,00, legível", "Devolvido trocado", "recusar",
    "Troca de cartão depois da senha é outro golpe listado pela Febraban em 17/12/2026: o golpista fica com o seu cartão e a sua senha já digitada.",
    "Não aceite o cartão trocado, exija o seu na hora, bloqueie o cartão pelo aplicativo e avise o banco imediatamente.",
    "O nome impresso no cartão devolvido é o seu?"),
  cena("senha-em-voz-alta", "Feira de rua", "Ele pede a senha em voz alta",
    "A maquininha deu erro e o vendedor pede para você falar a senha em voz alta, que ele digita por você rapidinho, com a fila toda ouvindo.",
    "R$ 37,00", "Com erro na tela", "Na mão do vendedor", "recusar",
    "Senha falada é senha entregue. Nenhum vendedor, banco ou entregador precisa ouvir a sua senha para nada.",
    "Recuse, pegue seu cartão de volta e pague em outro lugar ou por outro meio. Se já falou, troque a senha na hora.",
    "Alguém além de você sabe a sua senha agora?"),
  cena("presente-que-voce-nao-pediu", "Portaria do prédio", "O presente que você não pediu",
    "Um entregador diz que você ganhou um presente de Natal e só precisa pagar a taxa de entrega na maquininha. Você não comprou nada e não conhece a loja.",
    "Nenhuma compra feita", "Valor não mostrado", "Na sua mão", "recusar",
    "É o golpe do presente na entrega citado pela Febraban em 17/12/2026: presente surpresa com taxa na maquininha é cobrança disfarçada.",
    "Recuse a entrega, não passe cartão nenhum e, se quiser, ligue para a loja por um número que você mesmo procurar.",
    "Você pediu ou comprou alguma coisa dessa loja?"),
  cena("maquininha-sem-identificacao", "Saída do metrô", "A maquininha sem nome nenhum",
    "Um vendedor ambulante oferece o fone por R$ 60,00, mas a maquininha não tem nome de loja, o visor mostra outro valor e ele segura seu pulso para apressar a senha.",
    "R$ 60,00 anunciados", "Outro valor, piscando", "Na sua mão, com pressão", "recusar",
    "Valor diferente, máquina sem identificação e pressão física são três sinais juntos. Compra segura nunca precisa de empurrão.",
    "Recuse, guarde o cartão, afaste-se e compre em loja identificada, com valor claro no visor.",
    "Você sabe quem vai receber esse dinheiro?"),
  cena("segunda-maquininha-escondida", "Barraca de Natal", "A segunda maquininha escondida",
    "Você confere R$ 75,00 na maquininha da barraca, mas o ajudante troca o aparelho por outro igual, debaixo do balcão, e pede a senha de novo porque a primeira falhou.",
    "R$ 75,00", "Aparelho trocado sem aviso", "Na sua mão", "recusar",
    "Trocar o aparelho depois da conferência anula tudo o que você conferiu: o segundo pode cobrar outro valor para outra conta.",
    "Recuse, não digite a senha no aparelho trocado e só pague no aparelho que você conferiu, ou não compre.",
    "O aparelho da senha é o mesmo que você conferiu?"),
];

export function validarCasos(casos: readonly Caso[]): string[] {
  const erros: string[] = [];
  const ids = new Set<string>();
  for (const caso of casos) {
    if (ids.has(caso.id)) erros.push(`id repetido: ${caso.id}`);
    ids.add(caso.id);
    if (caso.local.trim().length < 3) erros.push(`${caso.id}: local curto demais`);
    for (const campo of [
      "titulo",
      "cenario",
      "sinal",
      "oQueFazer",
      "perguntaChave",
    ] as const) {
      if (caso[campo].trim().length < 10) {
        erros.push(`${caso.id}: campo ${campo} curto demais`);
      }
    }
    for (const campo of ["combinado", "visor", "cartao"] as const) {
      if (caso[campo].trim().length < 3) {
        erros.push(`${caso.id}: campo ${campo} curto demais`);
      }
    }
    if (!(caso.decisao in ROTULOS)) {
      erros.push(`${caso.id}: decisao desconhecida`);
    }
  }
  for (const decisao of Object.keys(ROTULOS) as Decisao[]) {
    const total = casos.filter((c) => c.decisao === decisao).length;
    if (total < 3) erros.push(`decisao ${decisao} com só ${total} casos`);
  }
  return erros;
}

export function frescorVencido(hoje: Date): boolean {
  const validade = new Date(`${FONTE.validoAte}T23:59:59-03:00`);
  return hoje.getTime() > validade.getTime();
}
