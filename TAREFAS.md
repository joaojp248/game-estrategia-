# Quadro de tarefas

Uma linha por tarefa. **Cada chat edita só a própria linha** e mantém o texto curto
para reduzir conflito de merge. O chat integrador marca `CONCLUIDA` no merge.

## Status

`IDEIA` · `LIVRE` · `EM ANDAMENTO` · `EM REVISAO` · `BLOQUEADA` · `CONCLUIDA`

## Áreas

`mundo` (criação de mundo, mapa, recursos) · `guerra` (rivais, batalhas, diplomacia) ·
`ui` (HUD, painéis, CSS) · `save` (persistência e migração) · `build` (gerador e
testes) · `docs` (documentação e registros)

## Tarefas

| ID | Área | Tarefa | Dono (chat) | Branch | Status | Registro |
|---|---|---|---|---|---|---|
| T01 | mundo | Criação de mundo: tamanho do mapa e parâmetros de dificuldade | chat-mundo | feat/menu-criacao-mundo | CONCLUIDA | ATUALIZACOES/2026-12-09-1235-menu-e-criacao-de-mundo.md |
| T02 | guerra | Mecânica de guerra: revisar batalhas e rivalidade | — | — | IDEIA | — |
| T03 | docs | Kit de trabalho em paralelo (AGENTS, comandos, fluxo) | chat-docs | main (integração inicial) | CONCLUIDA | AGENTS.md + INSTRUCOES/FLUXO.md |
| T04 | ui | Sprites com textura, enfeites de níveis 4–5 e metas de fase por dificuldade | chat-ui | tarefa/ui-sprites-niveis-45 | CONCLUIDA | ATUALIZACOES/2026-12-09-1213-sprites-texturas-niveis.md |

## Como assumir

1. Escolha uma tarefa `LIVRE` (ou promova uma `IDEIA` com o aval do usuário).
2. Preencha `Dono`, `Branch` e mude para `EM ANDAMENTO` numa edição curta.
3. No fim, mude para `EM REVISAO` com o link do registro em `ATUALIZACOES/`.

## Ideias sem dono

- Mais detalhes visuais no mapa e arte própria para os níveis 4–5.
- Balanceamento de rivais e recompensas em partidas longas.
