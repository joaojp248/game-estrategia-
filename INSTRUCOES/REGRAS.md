# Regras do projeto

Convenções que toda IA (ou pessoa) deve seguir ao alterar o jogo.

## Estrutura

- `jogo/` guarda **o jogo**: código-fonte, build final e guia. Nada de registros de IA aqui.
- `ias/<nome-da-ia>/` guarda **o registro** daquela IA: `README.md` (resumo) e
  `ALTERACOES.md` (lista detalhada com data).
- `INSTRUCOES/` guarda **a instrução geral**: status, regras e índices.
- `ATUALIZACOES/` guarda o **registro público e datado** do que mudou, onde e por quem.
- Cada IA tem a sua própria pasta e **nunca** edita a pasta de outra IA.
- Pastas novas de IA começam pelo modelo em `ias/_modelo/`.
- Trabalho em paralelo: uma tarefa por chat, na própria branch/worktree. O fluxo
  completo está em [`FLUXO.md`](FLUXO.md) e o quadro em `../TAREFAS.md`.

## Jogo

- Interface em **pt-BR**, pensada para **telefone em retrato** (toque confortável).
- O jogo final deve continuar sendo **um HTML único e offline** (`jogo/index.html`).
- A fonte é `jogo/index.dev.html`; `ui.css` e `ui.js` são embutidos pelo `build.js`.
- Preserve IDs, comportamentos existentes e a compatibilidade dos saves.
- Evite edições gigantes de uma vez: prefira mudanças pequenas e testáveis.

## Antes de enviar

1. `npm run verificar` (gera o build e roda o smoke test).
2. Abrir `jogo/index.html` e testar no tamanho de celular (ex.: 360×640, 390×844).
3. Conferir o console sem erros.
4. Registrar em `ias/<nome-da-ia>/ALTERACOES/`, criar a entrada em
   `ATUALIZACOES/` (o `STATUS.md` e os índices são do chat integrador).
