# Sprites texturizados e níveis 4–5 · registro técnico

- **Data:** 09/12/2026 · 12:13 (UTC−3)
- **Tarefa:** sprites e texturas dos níveis 4–5 (linha nova no quadro)
- **Branch:** `tarefa/ui-sprites-niveis-45`
- **Autor:** OpenCode · SubQ Savant 1.4

## Arquivos tocados

- `jogo/index.dev.html`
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

- `castleDressing(b, p, n)` desenha em coordenadas locais, sobre o sprite:
  - torres laterais (±`size*.37`) com pedra clara/escura, ameias e bandeira
    (nível 3+);
  - cúpula dourada (nível 4+);
  - halo dourado radial (nível 5).
- Chamado no ramo genérico de `drawVillage` quando `b.type === 'castle'`.

### Níveis 4 e 5

- `levelTrim()` passa a desenhar tochas (poste, chama em dois tons e brilho
  radial) a partir do nível 4 e um anel dourado tracejado no nível 5.

## Decisões

- Aplicar o acabamento em cache (uma vez por chave) em vez de a cada quadro:
  mantém o custo baixo em telefones.
- Manter o atlas original intacto; o efeito é composição em canvas, fácil de
  ajustar ou remover.
- Usar chaves explícitas para os sprites de prédio, para não alterar o estilo
  da paisagem, das pessoas e dos ícones.

## Testes

- `node jogo/build.js` + validação dos dois scripts inline: OK.
- Chrome real via CDP (`file://`, 390×844 e 1200×820): criação de mundo, fundação
  do acampamento, ciclos, save/recarga e desenho de todos os tipos de prédio nos
  níveis 1–5 sem exceções no console.
- Regeneração de terreno com a mesma semente é determinística e não acumula rios.
