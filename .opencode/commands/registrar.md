---
description: Registra a alteração em ATUALIZACOES/ e em ias/
---

1. Crie `ATUALIZACOES/AAAA-MM-DD-HHMM-resumo.md` a partir de `ATUALIZACOES/_modelo.md`
   (data/hora UTC−3, autor = chat + modelo, tarefa, branch/PR, o que mudou, onde e
   como testar).
2. Crie `ias/opencode/ALTERACOES/AAAA-MM-DD-HHMM-resumo.md` com o detalhe técnico
   (funções tocadas, decisões, testes).
3. NÃO edite as tabelas de índice (`ATUALIZACOES/README.md`, `ias/opencode/README.md`):
   o chat integrador atualiza no merge.
4. Em `TAREFAS.md`, só a sua linha: status `EM REVISAO` e link do registro.
