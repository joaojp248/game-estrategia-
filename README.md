# Terras da Coroa · Estratégia medieval

Jogo de estratégia medieval para celular (HTML único, offline), inspirado em Manor Lords.
Interface em pt-BR, feita para telefone em modo retrato.

## Onde está o quê

| Pasta / arquivo | Conteúdo |
|---|---|
| `jogo/` | O jogo completo: build final jogável (`index.html`), código-fonte e guia |
| `ias/` | Uma pasta por IA que alterou o projeto, com o registro de cada alteração |
| `INSTRUCOES/` | Instrução geral: como navegar, regras, status e remoção do menu interno |
| `ATUALIZACOES/` | Registro público e datado: o que mudou, onde, por quem e quando |
| `TAREFAS.md` | Quadro de tarefas: uma linha por tarefa, com dono e branch de cada chat |
| `AGENTS.md` | Instruções que todo chat do OpenCode lê automaticamente |

## Começar rápido

1. Abra `jogo/index.html` no navegador — é um arquivo único e funciona offline.
2. Quer saber o que cada IA mudou? Veja `ias/`.
3. Vai mexer no projeto? Leia `INSTRUCOES/` antes.

## Trabalhando com vários chats

Cada chat pega uma tarefa do `TAREFAS.md` e trabalha na própria branch/worktree.
O fluxo completo (papéis, merge, o que cada um edita) está em
[`INSTRUCOES/FLUXO.md`](INSTRUCOES/FLUXO.md).

## Estado atual

Jogo jogável com 9 fases (Povoado → Império), limites de construção por fase,
pesquisas obrigatórias, níveis 1–5 em todas as construções, invasão do castelo
central, coroação e coleta de impostos. Até três rivais disputam cada mapa conforme
a dificuldade escolhida, com diplomacia (presente, trégua, aliança e guerra) e
batalha de tropas em rodadas, incluindo cavalaria. Detalhes em
`INSTRUCOES/STATUS.md` e o histórico em `ATUALIZACOES/`.
