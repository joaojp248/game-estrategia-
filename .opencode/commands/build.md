---
description: Gera o HTML único e roda a verificação
---

1. Rode `npm run build` (equivale a `node jogo/build.js`).
2. Rode `npm test` (smoke test de `testes/smoke.js`).
3. Corrija qualquer falha antes de continuar.
4. Nunca edite `jogo/index.html` à mão: ele é gerado.

Se `jogo/index.html` conflitou no merge, descarte as duas versões e rode o build.
