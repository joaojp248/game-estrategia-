# Fluxo de trabalho com vários chats

O jogo é um arquivo-monólito grande, então o maior risco é dois chats editarem a
mesma região ao mesmo tempo. Este documento define como dividir e juntar o trabalho.

## Papéis

- **Dono de tarefa** — cada chat que pega UMA tarefa do `TAREFAS.md`.
- **Revisor** — outro chat (ou o subagente `revisor`) que lê o diff antes do merge.
- **Integrador** — um chat dedicado a merge, rebuild e índices. É o único que edita
  `INSTRUCOES/STATUS.md`, `ATUALIZACOES/README.md` e `ias/opencode/README.md`.

## 1 chat = 1 tarefa = 1 worktree/branch

- Cada tarefa roda na própria worktree (no TUI: `Ctrl+O` → projeto → seta direita →
  `Ctrl+N`; também existem as tools de worktree do OpenCode).
- Branch: `tarefa/<area>-<resumo>` (ex.: `tarefa/mundo-criacao`).
- Reuse o chat enquanto a tarefa durar. Para uma tarefa nova, use `/new` (a conversa
  anterior fica salva).
- Nome sugerido do chat: `chat-mundo`, `chat-guerra`, `chat-ui`, `chat-integrador`.

## Protocolo do link do GitHub

Quando o usuário manda só o link do repositório e um pedido, o chat faz tudo
sozinho (o passo a passo resumido está em `AGENTS.md`, seção 2). Em detalhe:

```powershell
git fetch origin --prune
git worktree add ..\game-estrategia-T05 -b tarefa/mundo-criacao origin/main
cd ..\game-estrategia-T05
```

- O clone principal fica na `main` e serve de base para o integrador. Nunca troque
  a branch dele enquanto outro chat trabalha.
- Cada worktree tem branch, índice e pasta próprios; o banco de objetos do Git é
  compartilhado, então não apague worktrees de outros chats.
- Ao terminar: `git push -u origin tarefa/<area>-<resumo>`.

### Ver o que os outros chats estão fazendo

- `git branch -r` lista as branches `tarefa/*` abertas.
- `git show origin/tarefa/<outra>:TAREFAS.md` mostra o quadro daquela branch.
- `git diff origin/main...origin/tarefa/<outra> -- jogo/index.dev.html` mostra em
  que regiões o outro chat mexeu.

### Regras anti-atropelo

- Antes de editar uma região grande do `index.dev.html`, confira se outra branch
  aprovada mexe ali. Se mexe, combine no `TAREFAS.md` (na própria linha) quem entra
  primeiro, ou escolha outra região/tarefa.
- Depois de qualquer merge na `main`, rode `git merge origin/main` na sua branch
  antes de continuar.
- Se `git` recusar por `index.lock`, espere alguns segundos e tente de novo; nunca
  apague o lock.

## Áreas (para dividir o trabalho)

| Área | Costuma mexer em |
|---|---|
| `mundo` | criação de mundo, mapa e recursos (`index.dev.html`) |
| `guerra` | rivais, batalha e diplomacia (`index.dev.html`) |
| `ui` | `ui.css`, `ui.js`, HUD e painéis |
| `save` | persistência e migração de saves |
| `build` | `build.js` e `testes/` |
| `docs` | `README`, `INSTRUCOES/`, `ATUALIZACOES/`, `ias/` |

Área é rótulo, não cerca: `mundo` e `guerra` mexem no mesmo arquivo. Se isso
acontecer, combine no quadro quem faz o quê e em que ordem.

## Início de um chat

1. Leia `AGENTS.md`, `INSTRUCOES/REGRAS.md` e `INSTRUCOES/STATUS.md`.
2. Abra `TAREFAS.md` e escolha uma tarefa `LIVRE` (ou uma `IDEIA` liberada pelo usuário).
3. Marque `EM ANDAMENTO` (só a sua linha), com dono e branch.
4. Se a worktree ainda não existe, crie. Nunca trabalhe na `main`.
5. Faça um plano curto (3–6 passos) e execute.

## Fim de um chat

1. `npm run verificar` (build + smoke test).
2. Teste no navegador em 360×640 e 390×844, console sem erros.
3. `/registrar`: crie os dois arquivos de registro.
4. `TAREFAS.md`: sua linha vira `EM REVISAO` com o link.
5. Commit pequeno e PR (template em `.github/`).
6. Peça revisão de outro chat (`/revisar T05`).

## Merge (só o integrador)

1. Um PR por vez, com revisão aprovada.
2. Merge na `main`.
3. `npm run verificar` na `main`.
4. Se `jogo/index.html` conflitar, descarte as duas versões e rode `npm run build`.
5. Atualize os índices e o `INSTRUCOES/STATUS.md`.
6. Marque a tarefa como `CONCLUIDA`.
7. Avise os outros chats: `git merge main` antes de continuar.

## Quem edita o quê

| Arquivo | Regra |
|---|---|
| `jogo/index.html` | gerado; só `npm run build` |
| `INSTRUCOES/STATUS.md` | só o integrador |
| `ATUALIZACOES/README.md` | só o integrador (tabela) |
| `ATUALIZACOES/*.md` | um arquivo novo por tarefa |
| `ias/opencode/ALTERACOES/*.md` | um arquivo novo por tarefa |
| `ias/opencode/README.md` | só o integrador |
| `TAREFAS.md` | cada chat edita só a própria linha |
| `jogo/index.dev.html`, `ui.js`, `ui.css` | dono da tarefa; dois chats não mexem na mesma região ao mesmo tempo |

## Exemplo: dois chats em paralelo

- `chat-mundo` pega "criação de mundo: tamanho do mapa e abundância" e trabalha em
  `tarefa/mundo-criacao`.
- `chat-guerra` pega "mecânica de guerra" e trabalha em `tarefa/guerra-mecanica`.
- Quando o primeiro PR é aprovado, o integrador faz o merge e regenera o build.
- O segundo chat faz `git merge main` na própria branch antes de continuar; se o
  conflito for na mesma função, os chats combinam pelo quadro qual merge vem antes.

## Regras de convivência

- Nunca edite a pasta de outra IA (`ias/<outra>/`) nem a branch de outro chat.
- Não misture duas tarefas no mesmo chat/branch.
- Mudou de assunto? `/new`.
- Na dúvida, pare e pergunte ao usuário ou registre a dúvida em `TAREFAS.md`.
