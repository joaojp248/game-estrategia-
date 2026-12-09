# Instrução geral

Ponto de entrada para descobrir **o que está sendo feito** no projeto.

## Ordem de leitura

1. [`STATUS.md`](STATUS.md) — o que está pronto, em andamento e planejado.
2. [`FLUXO.md`](FLUXO.md) — como vários chats trabalham juntos (tarefas, branches, merge).
3. [`REGRAS.md`](REGRAS.md) — convenções obrigatórias (pastas, nomes, build, testes).
4. [`../ias/`](../ias/) — o que cada IA alterou, com detalhes por IA.

## Onde encontrar cada coisa

- **Jogo jogável:** `../jogo/index.html` (arquivo único, offline).
- **Código-fonte:** `../jogo/index.dev.html` + `../jogo/ui.css` + `../jogo/ui.js`.
- **Gerador do build:** `../jogo/build.js` (`node build.js`).
- **Servidor local de teste:** `../jogo/server.js`.
- **Registro das IAs:** `../ias/<nome-da-ia>/`.
- **Guia do jogador:** `../jogo/README.md`.
- **Quadro de tarefas:** `../TAREFAS.md` (dono e branch de cada chat).

## Como registrar uma nova alteração

1. Se a IA ainda não tem pasta, crie `ias/<nome-da-ia>/` copiando `ias/_modelo/`.
2. Crie uma entrada nova em `ias/<nome-da-ia>/ALTERACOES/` (data, o que mudou,
   arquivos, testes).
3. Crie a entrada pública em `../ATUALIZACOES/` usando `_modelo.md` como base.
4. Rode `npm run verificar` e teste o `index.html` no navegador antes de enviar.
5. Só o chat integrador atualiza `STATUS.md` e os índices, no merge.
