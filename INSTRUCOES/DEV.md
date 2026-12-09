# Menu de desenvolvedor (temporário)

Este recurso é **interno** e deve ser removido antes do lançamento público.

## Como abrir

- No celular: toque **7 vezes seguidas** no título “Configurações” do menu principal.
- No teclado: `Ctrl + Shift + D`.

O menu aparece como “Ferramentas internas” e permite:

- ganhar 1.000 de ouro;
- ganhar 500 de cada recurso;
- ganhar 10 lanceiros, 10 arqueiros e 10 de cavalaria;
- liberar todas as pesquisas, fase 8, coroa, 40 famílias e recursos;
- alternar o tempo em 2x (dois ciclos por intervalo);
- manter os recursos no máximo a cada ciclo (infinito).

## Onde está o código

| Arquivo | O que remover |
|---|---|
| `jogo/ui.js` | Bloco do diálogo `#devBox` (perto do fim do arquivo) e o bloco “Acesso discreto: 7 toques…”. |
| `jogo/index.dev.html` | Bloco “Ferramentas internas” com `syncDev`, `openDev`, listener de teclado, handlers `devGold`…`devInfinite`; no `setInterval` final, voltar para `setInterval(advance,4000)`; remover `+(realm.devSpeed?…)` de `statusReadout()` e a linha de `realm.devInfinite` em `advance()`. |
| `jogo/ui.css` | Regras `#devBox` e o `@media(max-width:420px)` que mexe em `#devBox .devGrid`. |

## Checklist antes de lançar

1. Buscar por `devBox`, `devSpeed`, `devInfinite`, `coroa:dev` e `Ferramentas internas`.
2. Confirmar que não sobrou nenhum atalho ou botão.
3. Rodar `node build.js` e testar o menu principal e uma partida.
4. Registrar a remoção em `ATUALIZACOES/` e em `ias/opencode/ALTERACOES.md`.
