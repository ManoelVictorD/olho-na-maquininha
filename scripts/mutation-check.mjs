// Runner de mutação dirigida: aplica cada mutant, roda a suíte e exige
// que ela reprove (mutant morto). Restaura o arquivo sempre, mesmo em
// erro. Break definido em mutacao.config.mjs.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import config from "../mutacao.config.mjs";

const RAIZ = process.cwd();
let mortos = 0;
const sobreviventes = [];

for (const mutant of config.mutants) {
  const caminho = join(RAIZ, mutant.arquivo);
  const original = readFileSync(caminho, "utf8");
  if (!original.includes(mutant.de)) {
    console.error(`Mutant "${mutant.nome}": trecho não encontrado em ${mutant.arquivo}`);
    sobreviventes.push(mutant.nome);
    continue;
  }
  try {
    writeFileSync(caminho, original.replace(mutant.de, mutant.para));
    let reprovou = false;
    try {
      execFileSync("npx", ["vitest", "run", "tests/jogo.test.ts", "tests/historico.test.ts"], {
        cwd: RAIZ,
        stdio: "pipe",
        timeout: 180000,
      });
    } catch {
      reprovou = true;
    }
    if (reprovou) {
      mortos += 1;
      console.log(`OK   mutant morto: ${mutant.nome}`);
    } else {
      sobreviventes.push(mutant.nome);
      console.log(`FALHA mutant sobreviveu: ${mutant.nome}`);
    }
  } finally {
    writeFileSync(caminho, original);
  }
}

const total = config.mutants.length;
const score = total === 0 ? 100 : Math.round((mortos / total) * 100);
console.log(`Mutação: ${mortos}/${total} mortos, score ${score}%, break ${config.thresholds.break}%`);
if (score < config.thresholds.break) {
  console.error(`Mutantes sobreviventes: ${sobreviventes.join(", ")}`);
  process.exit(1);
}
