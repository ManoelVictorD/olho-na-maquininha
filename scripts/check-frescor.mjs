// Frescor de dados (baseline A87): a fonte tem validade declarada e o
// CI reprova quando ela vence, para ninguém jogar com regra velha.
import { readFileSync } from "node:fs";
import { join } from "node:path";

const fonte = readFileSync(join(process.cwd(), "src/core/casos.ts"), "utf8");
const validoAte = fonte.match(/validoAte:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
const atualizadoEm = fonte.match(/atualizadoEm:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
if (!validoAte || !atualizadoEm) {
  console.error("Frescor: atualizadoEm ou validoAte ausente em src/core/casos.ts");
  process.exit(1);
}
const hoje = new Date();
const validade = new Date(`${validoAte}T23:59:59-03:00`);
if (hoje > validade) {
  console.error(
    `Frescor vencido: fonte de ${atualizadoEm} válida até ${validoAte}. ` +
      "Revisar os golpes citados pela Febraban e atualizar cenas e validade.",
  );
  process.exit(1);
}
console.log(`Frescor OK: fonte atualizada em ${atualizadoEm}, válida até ${validoAte}.`);
