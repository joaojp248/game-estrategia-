# Sprites com textura, castelo evolutivo e progressão balanceada

- **Data e hora:** 09/12/2026 · 12:13 (UTC−3)
- **Autor:** OpenCode · SubQ Savant 1.4
- **Tarefa:** sprites e texturas dos níveis 4–5 + balanceamento das fases (linha nova no quadro; `TAREFAS.md` ainda não atualizado)
- **Branch/PR:** `tarefa/ui-sprites-niveis-45`
- **Tipo:** interface
- **Situação:** em revisão

## O que mudou

### Textura e profundidade nos prédios

Todos os sprites de construções (Vila, Produção, Comércio, Fortificações e as
variações de nível 2 e 3) agora recebem, uma única vez, um acabamento:

- sombra suave atrás da silhueta;
- luz quente no canto superior e sombra fria no inferior;
- grão fino de material, aplicado só nos pixels opacos.

O resultado é um visual menos chapado, mais próximo do acabamento das casas,
sem alterar o desenho original. O processo é feito por sprite e guardado em
cache, sem custo a cada quadro.

### Acampamento e laboratório

- Antes, acampamento e laboratório ignoravam os sprites de nível do atlas e
  usavam só o desenho procedural. Agora usam `camp2`/`camp3` e `lab2`/`lab3`,
  com a mesma textura, tochas e anel dos outros prédios.
- Casas continuam com o desenho próprio por causa dos quintais.

### Castelo do reino

- O castelo ganha estrutura própria a cada nível (não só bandeira):
  - **Nível 2:** torres laterais de pedra com telhado e muralha frontal com
    ameias, portão em arco e tochas.
  - **Nível 3:** telhados vermelhos, bandeiras tremulando e luz no portão.
  - **Nível 4:** torre central acima do castelo, faixas douradas e janelas
    acesas nas torres.
  - **Nível 5:** cúpula dourada, coroa no topo, halo radiante e bandeiras
    douradas.
- Depois do primeiro teste, o conjunto foi reduzido: torres mais baixas e
  próximas, torre central menor e muralha mais baixa, e o próprio castelo
  cresce menos por nível (28 + 3 por nível), para não ficar grande demais.
- As bandeiras tremulam com o tempo do jogo (sem custo extra de quadro).
- Desenho em duas camadas: torres atrás do sprite e muralha/portão à frente.

### Níveis 4 e 5

- Tochas acesas ladeiam a entrada de qualquer construção nos níveis 4 e 5,
  com brilho suave.
- Nível 5 ganha um anel dourado tracejado no piso, além das bandeiras que já
  existiam.

### Progressão das fases

- As metas ficaram mais leves: menos pesquisas e famílias exigidas por fase
  (ex.: fase 1: 5 famílias + 1 pesquisa + celeiro, em vez de 6 + 2 + celeiro + mercado).
- A dificuldade do mundo agora também pesa na progressão:
  - **Pacífico:** −1 família, −1 pesquisa e custo ×0,8;
  - **Senhor da guerra:** metas base;
  - **Conquistador:** +1 família e custo ×1,15;
  - **Lenda:** +1 família e custo ×1,3.
- Os textos das dificuldades na criação do mundo mencionam as metas.
- Observação de coordenação: outro chat pode estar revisando progressão;
  este ajuste está registrado aqui para revisão em vez de refazer.

## Onde mudou

| Arquivo | Mudança |
|---|---|
| `jogo/index.dev.html` | `textured()` com cache e grão determinístico; `sprite()` usa a versão texturizada; `castleDressing()`; tochas e anel em `levelTrim()`. |
| `jogo/index.html` | Build autocontido gerado por `build.js`. |
| `ATUALIZACOES/` | Este registro. |
| `ias/opencode/ALTERACOES/` | Registro técnico da tarefa. |

## Como testar

1. Abra `jogo/index.html` no navegador.
2. Em 360×640 e 390×844, funde um reino e construa um castelo do reino.
3. Melhore o castelo até o nível 5: torres, bandeiras, cúpula e brilho
   aparecem em níveis diferentes.
4. Melhore qualquer prédio aos níveis 4 e 5: tochas e anel dourado aparecem.
5. Aproxime o mapa e compare o acabamento dos prédios com o das casas.
6. Confira no console: sem erros; árvores, pessoas e ícones não mudaram.

## Observações

- O desenho original do atlas é preservado; o acabamento é aplicado por cima.
- A intensidade fica em `textured()` (gradiente e grão); dá para desligar por
  tipo removendo a chave de `texturedKeys`.
- Compatível com saves antigos: nada muda no formato salvo.
