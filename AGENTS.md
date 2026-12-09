# Terras da Coroa · instruções do projeto

Jogo de estratégia medieval para celular: HTML único e offline, interface em pt-BR,
pensada para telefone em retrato. Este arquivo vale para todo chat que trabalha no
repositório.

## 1. O que ler primeiro

1. `INSTRUCOES/FLUXO.md` (como vários chats trabalham juntos).
2. `INSTRUCOES/STATUS.md` (o que está pronto e em andamento).
3. `INSTRUCOES/REGRAS.md` (convenções obrigatórias).
4. `TAREFAS.md` (quadro: quem está fazendo o quê).

## 2. Protocolo de entrada (link do GitHub + pedido)

O usuário costuma abrir um chat novo e mandar só o link do repositório
(`https://github.com/joaojp248/game-estrategia-`) junto com o que quer. Nesse caso,
faça o fluxo inteiro sozinho, sem pedir para ele criar branch, worktree ou commit:

1. **Localize o clone.** Use o único clone local já existente do projeto. Se não
   houver, clone o repositório. Nunca mantenha dois clones na mesma máquina.
2. **Sincronize:** `git fetch origin --prune` e parta de `origin/main`.
3. **Leia** os arquivos do item 1.
4. **Escreva no quadro ANTES de codar:** crie ou reivindique uma linha em
   `TAREFAS.md` (`T__`, área, tarefa curta, dono `chat-<area>-T__`, branch,
   `EM ANDAMENTO`).
5. **Isole o trabalho:** crie a SUA worktree a partir de `origin/main`
   (`git worktree add ../game-estrategia-T__ -b tarefa/<area>-<resumo> origin/main`)
   e trabalhe só nela. A worktree principal fica na `main`: nunca troque a branch
   dela (isso mexe no trabalho dos outros chats).
6. **Durante:** mudanças pequenas e testáveis; `npm run verificar`; teste no
   navegador em 360×640 e 390×844.
7. **No fim:** registre em `ATUALIZACOES/` e `ias/opencode/ALTERACOES/` (arquivos
   novos), marque sua linha `EM REVISAO`, commit e `git push -u origin <branch>`.
   Abra PR se o `gh` existir; senão entregue o link da branch.
8. **Não faça merge** a menos que o usuário peça ("junta tudo"): aí siga
   `.opencode/commands/integrar.md`.

## 3. Identidade e convivência

- Cada conversa é um chat diferente, mesmo com o mesmo modelo. Use o nome
  `chat-<area>-T__` no quadro.
- Uma tarefa por chat. Não misture dois assuntos na mesma conversa.
- Nunca edite a linha, a branch, os registros ou a pasta de outro chat/IA.
- Antes de assumir algo, confira o `TAREFAS.md` e as branches `tarefa/*` abertas
  (detalhes em `INSTRUCOES/FLUXO.md`).
- Em dúvida ou conflito, pare e pergunte ao usuário em vez de sobrescrever.

## 4. Regras que nunca mudam

- Trabalhe na sua branch/worktree `tarefa/<area>-<resumo>`; nunca direto na `main`.
- `jogo/index.html` é GERADO: nunca edite à mão. Depois de qualquer mudança rode
  `npm run build`.
- Antes de finalizar: `npm run verificar` + teste no navegador (console limpo).
- Registros: um arquivo novo em `ATUALIZACOES/` e outro em
  `ias/opencode/ALTERACOES/`.
- Não atualize índices (`ATUALIZACOES/README.md`, `ias/opencode/README.md`) nem
  `INSTRUCOES/STATUS.md`: isso é do chat integrador, no merge.
- Preserve IDs, comportamentos e compatibilidade dos saves.
- Interface em pt-BR; o build final continua um HTML único offline.

## 5. Comandos disponíveis

Se o usuário digitar, use: `/tarefa`, `/build`, `/registrar`, `/finalizar`,
`/revisar`, `/integrar`. Se ele só mandar o link e o pedido, siga o protocolo da
seção 2 sem esperar comandos.
