# Ícones de jogo de celular, menu em moldura de telefone e HUD compacto

- **Data e hora:** 09/12/2026 · 13:21 (UTC−3)
- **Autor:** OpenCode · SubQ Savant 1.4 Free
- **Tipo:** melhoria de interface
- **Publicação:** commit `f662313` na branch `feat/menu-criacao-mundo` (worktree `menu-mundo`)
- **Situação:** implementado e testado no navegador embutido

## O que mudou

### Ícones no estilo de jogo de celular

- Os 38 símbolos SVG da interface foram redesenhados: agora são **preenchidos e
  coloridos** (madeira, pedra, trigo, ferro, ouro, pessoas, coração, tigela,
  coroa, estações, navegação, menu, diálogos) em vez de traços finos.
- No HUD e na navegação, cada ícone fica dentro de um **medalhão circular**
  escuro com brilho interno; os recursos têm tom próprio (madeira âmbar, pedra
  cinza, comida dourada, ferro azulado, ouro quente).
- Os mesmos ids (`#i-...`) foram mantidos, então nada quebrou.

### Menu em formato de telefone (desktop)

- Em telas largas (≥ 621 px) o menu e a criação de mundo aparecem dentro de uma
  **moldura de celular** em retrato, com borda de aparelho, cantos arredondados,
  alto-falante, indicador inferior e sombra profunda. O cenário do castelo
  continua ao fundo.
- No celular nada muda: continua em tela cheia.

### HUD compacto (o mapa precisa de espaço)

- Chips de recursos e botões de navegação menores no celular (ícones de 10–13 px
  em medalhão, fonte de 10 px), cabeçalho de ~98 px em 390 px de largura.
- O painel inferior fica limitado a **36% da tela** (era 50%) no telefone.
- O nome da estação some do chip no celular (o ícone e a barra continuam).

### Mapa pequeno

- O zoom inicial ao fundar/abrir um reino agora é **proporcional ao tamanho do
  mapa** (`homeZoom`): no Pequeno abre em 1.5 em vez de 2.25, então o mapa não
  parece gigante. Médio e Grande continuam como antes.
- Miniaturas do seletor de tamanho maiores e com um marcador de castelo no
  centro de cada uma.

## Onde mudou

| Arquivo | Mudança |
|---|---|
| `jogo/ui.js` | 38 símbolos SVG redesenhados; dimensões nos rótulos de tamanho. |
| `jogo/ui.css` | Moldura de celular, medalhões dos ícones, HUD compacto, miniaturas. |
| `jogo/index.dev.html` | `homeZoom()` aplicado na fundação, no carregamento e na abertura. |
| `jogo/index.html` | Build autocontido gerado por `build.js`. |
| `INSTRUCOES/STATUS.md` | Estado do projeto atualizado. |
| `ias/opencode/ALTERACOES.md` | Detalhes técnicos desta rodada. |
| `ATUALIZACOES/` | Este registro e o índice. |

## Como testar

1. Abra `jogo/index.html` no computador: o menu deve aparecer dentro de uma
   moldura de celular em retrato.
2. Abra no celular (ou em janela estreita): tela cheia, com chips e botões
   menores e mais mapa visível.
3. Crie um mundo **Pequeno** e funde o reino: o mapa deve abrir sem o zoom
   exagerado de antes.
4. Aprecie os ícones coloridos no HUD, no menu e nos diálogos.

## Observações

- O zoom inicial usa `Math.sqrt(W*H/(720*480))`, então o escala absoluta fica
  praticamente igual entre Pequeno e Médio em largura de telefone.
- O navegador embutido de teste usa origem isolada (`oc-preview://`), que apaga
  o `localStorage` a cada recarga; a persistência não é afetada no navegador real.
