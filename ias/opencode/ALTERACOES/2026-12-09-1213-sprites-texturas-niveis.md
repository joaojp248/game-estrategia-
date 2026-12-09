# Sprites texturizados e níveis 4–5 · registro técnico

- **Data:** 09/12/2026 · 12:13 (UTC−3)
- **Tarefa:** sprites e texturas dos níveis 4–5 + balanceamento das fases
- **Branch:** `tarefa/ui-sprites-niveis-45`
- **Autor:** OpenCode · SubQ Savant 1.4

## Arquivos tocados

- `jogo/index.dev.html`
- `jogo/ui.js`
- `jogo/index.html` (gerado por `node jogo/build.js`)
- `ATUALIZACOES/2026-12-09-1213-sprites-texturas-niveis.md`

## O que foi feito

### Textura dos sprites

- Novo `grainCanvas` 48×48 com PRNG determinístico (`Math.imul`): pixels claros
  e escuros de baixa opacidade, sempre iguais entre builds.
- `textured(key, f)` desenha o quadro do atlas em um canvas 48×48 com:
  1. sombra (`shadowColor`/`shadowBlur`/`shadowOffsetY`) atrás da silhueta;
  2. o sprite nítido por cima;
  3. gradiente diagonal claro→escuro em `source-atop` (luz quente no topo,
     sombra fria embaixo);
  4. grão em `source-atop`, só nos pixels opacos.
- `sprite()` consulta `texturedKeys` (regex para prédios `Vila/`, `Produção/`,
  `Comércio/`, `Fortificações/` e as chaves de nível `2`/`3`) e usa o canvas em
  cache (`spriteCache`, limite de 140 entradas, descarte FIFO).
- Não texturiza pessoas (`Habitantes/`, `Movimento/`), paisagem, bandeiras nem
  ícones de interface.

### Castelo

- `castleTowers(b, p, n)` desenha atrás do sprite: torres laterais com corpo de
  pedra em duas faces, linhas de assentamento, ameias, telhado cônico (verde no
  nível 2, rubro no 3–4, dourado no 5), mastro e bandeira tremulando
  (`Math.sin((ticks + fase) * .9)`), faixa e janela acesa (nível 4+), e a torre
  central alta com cúpula dourada e coroa (níveis 4–5).
- `castleWard(b, p, n)` desenha à frente: muralha com ameias, portão em arco com
  madeira e brilho interno (nível 3+) e tochas.
- O ramo de `drawVillage` chama `castleTowers` antes do sprite e `castleWard`
  depois, mantendo o castelo integrado ao desenho.
- Depois do primeiro teste visual, as proporções foram reduzidas: `th` e `tw`
  menores, torres mais próximas (±`S*.33`), torre central mais baixa
  (`S*(.34+.035)`) e muralha com `wh = S*.09`. O castelo também passou a crescer
  menos por nível (`28 + (n-1)*3` em vez de `30 + (n-1)*4`).

### Níveis 4 e 5

- `levelTrim()` passa a desenhar tochas (poste, chama em dois tons e brilho
  radial) a partir do nível 4 e um anel dourado tracejado no nível 5.

### Acampamento e laboratório

- `drawVillage` só manda casas para `raisedHouse()`; acampamento e laboratório
  voltam ao ramo genérico de sprites (`camp2`/`camp3`, `lab2`/`lab3`) e assim
  recebem textura, tochas e anel como os demais prédios.
- `raisedHouse` continua responsável pelas casas por causa do sistema de quintal.

### Progressão das fases

- `milestone()` foi reescrita sobre `stagePlan` (dados por fase: custo, famílias,
  pesquisas e construções), em vez de uma cadeia de `if`.
- `DIFFICULTIES` ganhou `stageShift` e `costMult`, usados no marco:
  - Pacífico: `stageShift:-1`, `costMult:.8`;
  - Senhor da guerra: `0` / `1`;
  - Conquistador: `1` / `1.15`;
  - Lenda: `1` / `1.3`.
- Metas base reduzidas em relação às antigas (menos pesquisas e famílias; ex.:
  fase 2: 6 famílias + 2 pesquisas, antes 8 + 4).
- As fases 6 (cerco) e 8 (Império) continuam com a lógica especial.

## Decisões

- Aplicar o acabamento em cache (uma vez por chave) em vez de a cada quadro:
  mantém o custo baixo em telefones.
- Manter o atlas original intacto; o efeito é composição em canvas, fácil de
  ajustar ou remover.
- Usar chaves explícitas para os sprites de prédio, para não alterar o estilo
  da paisagem, das pessoas e dos ícones.
- Balancear por dados (`stagePlan`) e deixar a dificuldade só deslocar números,
  sem duplicar listas de metas.

## Testes

- `node jogo/build.js` + `node testes/smoke.js`: OK (HTML autocontido, 2 scripts
  inline válidos).
- Chrome real via CDP (`file://`, 390×844 e 1200×820): criação de mundo, fundação
  do acampamento, ciclos, save/recarga e desenho de todos os tipos de prédio nos
  níveis 1–5 sem exceções no console.
- Navegador do app: `milestone()` conferido nas 4 dificuldades × fases
  0,1,2,3,4,5 e 7 (custos e metas escalam como esperado; sem erros no console).
- Acampamento e laboratório desenhados nos níveis 1–5 sem exceções.
- Regeneração de terreno com a mesma semente é determinística e não acumula rios.
