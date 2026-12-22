# Teste adversário

Tentativas de quebrar o jogo e o que acontece:

| Ataque | Resultado esperado | Prova |
| --- | --- | --- |
| Histórico local com JSON quebrado | Aviso de ilegível, lista vazia e botão de apagar e recomeçar | tests/ui.test.ts e gate visual |
| Histórico com acerto maior que total | Registro descartado na validação | tests/historico.test.ts |
| Busca com aspas, barra e sinal de menor | Nenhuma exceção, resultado vazio ou filtrado | tests/fuzz.test.ts |
| Texto de caso virando HTML | Texto entra por textContent, nenhum script criado | tests/ui.test.ts |
| Responder depois do fim da partida | Erro controlado do motor, interface não oferece o botão | tests/jogo.test.ts |
| Teclado durante busca | Atalho ignorado dentro de campo de entrada | src/ui/app.ts |
| Fonte jurídica vencida | CI reprova no frescor até revisar os casos | scripts/check-frescor.mjs |
| Caso repetido ou campo curto | Validação reprova a suíte | validarCasos e tests/jogo.test.ts |

Sem superfície de prompt, ferramenta ou modelo: não há chamada de IA
neste jogo, o assunto é a regra sobre IA Aplicada, não um sistema de
IA. Injeção de prompt é N/A por superfície inexistente.
