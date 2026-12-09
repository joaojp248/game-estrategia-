---
description: Revisa outra tarefa antes do merge
---

Revise: $ARGUMENTS

Use o subagente `revisor` quando disponível. Caso contrário, faça a revisão você
mesmo, sem editar os arquivos.

Checklist:

- O diff resolve o que a tarefa pede, sem mudanças fora do escopo.
- IDs, comportamentos existentes e compatibilidade de saves preservados.
- pt-BR e layout em 360 px conferidos.
- `jogo/index.html` regenerado (nunca editado à mão).
- Registros criados e `TAREFAS.md` só com a linha da tarefa alterada.
- Risco de conflito com outras tarefas em andamento.

Reporte por severidade, com `arquivo:linha`. Não edite nada.
