---
description: Integra um PR aprovado e regenera o build
---

Integração de: $ARGUMENTS

Só o chat integrador roda isto.

1. Confirme revisão aprovada e `TAREFAS.md` atualizado.
2. Atualize a `main` local e faça o merge (um PR por vez).
3. Rode `npm run verificar`. Se `jogo/index.html` conflitar, descarte as duas versões
   e rode `npm run build`.
4. Atualize as tabelas de índice de `ATUALIZACOES/README.md` e `ias/opencode/README.md`.
5. Atualize `INSTRUCOES/STATUS.md` (Pronto / Em andamento).
6. Marque a tarefa como `CONCLUIDA` em `TAREFAS.md`.
7. Avise os outros chats para sincronizar com a `main`.
