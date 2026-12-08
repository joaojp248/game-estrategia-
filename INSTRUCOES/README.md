# Instrução geral

Ponto de entrada para descobrir **o que está sendo feito** no projeto.

## Ordem de leitura

1. [`STATUS.md`](STATUS.md) — o que está pronto, em andamento e planejado.
2. [`REGRAS.md`](REGRAS.md) — convenções obrigatórias (pastas, nomes, build, testes).
3. [`../ias/`](../ias/) — o que cada IA alterou, com detalhes por IA.

## Onde encontrar cada coisa

- **Jogo jogável:** `../jogo/index.html` (arquivo único, offline).
- **Código-fonte:** `../jogo/index.dev.html` + `../jogo/ui.css` + `../jogo/ui.js`.
- **Gerador do build:** `../jogo/build.js` (`node build.js`).
- **Servidor local de teste:** `../jogo/server.js`.
- **Registro das IAs:** `../ias/<nome-da-ia>/`.
- **Guia do jogador:** `../jogo/README.md`.

## Como registrar uma nova alteração

1. Se a IA ainda não tem pasta, crie `ias/<nome-da-ia>/` copiando `ias/_modelo/`.
2. Descreva a alteração em `ias/<nome-da-ia>/ALTERACOES.md` (data, o que mudou, arquivos, testes).
3. Atualize `INSTRUCOES/STATUS.md` se mudou o estado do projeto.
4. Rode `node build.js` em `jogo/` e teste o `index.html` no navegador antes de enviar.
