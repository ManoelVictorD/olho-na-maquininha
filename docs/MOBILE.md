# Mobile e PWA (ESP-07)

Interface responsiva conferida na matriz de larguras de 320 a 1920 px
e nas paisagens de celular e tablet pelo gate visual, com alvo de
toque de 44 px ou mais, nenhuma ação essencial dependente de hover e
rolagem até o fim sem corte. No celular, as três decisões viram
botões grandes e sólidos e o teclado continua valendo onde houver.

PWA instalável: manifest com ícones PNG 192 e 512, ícone maskable
distinto com zona segura, app shortcut para a âncora real do jogo
(`./#conteudo`, o mesmo alvo do link de pular) e screenshots wide e
narrow da tela real para o diálogo de instalação. Service worker com
cache versionado e estratégia network-first só com o shell público:
sem rede, o jogo abre do cache; com rede, a versão nova vence.

share_target N/A justificado: os casos são exemplos didáticos
curados, com fonte e data. Aceitar texto compartilhado de terceiro
como se fosse cena oficial fingiria um gabarito que não existe
que o produto não faz e abriria vetor para conteúdo sem fonte entrar
com cara de regra. Quem quer treinar um caso próprio usa a
pergunta-chave de cada ficha, fora do app.

## Passada ESP-01 a ESP-07 de 2026-12-23, mobile (ESP-07)

Manifest instalavel completo verificado acima, com maskable distinto, shortcut para ancora real e screenshots wide e narrow; share_target N/A justificado. Armazenamento persistente: N/A justificado, o historico local e substituivel e apagavel pela pessoa, nao e dado critico insubstituivel; pedir persistencia por placar seria desproporcional. Sincronizacao periodica em segundo plano: N/A por superficie inexistente, nao ha dado remoto para atualizar; cenas novas chegam com a versao do site e o service worker atualiza ao abrir.

Fila de escrita offline com Background Sync: N/A onde nao ha escrita para servidor a sincronizar; escrita local segue no aparelho e exportacao e manual. Save-Data e rede lenta: interface sem midia pesada obrigatoria e leitura principal sem depender de rede onde o desenho e local ou estatico.
