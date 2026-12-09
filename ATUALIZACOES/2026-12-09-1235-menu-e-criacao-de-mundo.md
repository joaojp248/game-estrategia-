# Menu renovado e criação de mundo com tamanho do mapa e dificuldade ampliada

- **Data e hora:** 09/12/2026 · 12:35 (UTC−3)
- **Autor:** OpenCode · SubQ Savant 1.4 Free
- **Tipo:** recurso novo
- **Publicação:** commit `071c2fa` na branch `feat/menu-criacao-mundo` (worktree `menu-mundo`)
- **Situação:** implementado e testado no navegador embutido

## O que mudou

### Menu principal

- Painel do menu com acabamento extra: brilho dourado nos cantos, moldura interna
  discreta e profundidade no fundo.
- Entrada escalonada dos botões (o cartão principal entra primeiro, depois os
  atalhos um a um).
- Reflexo que atravessa o botão principal ao passar o mouse.
- Ícones dos atalhos ganharam um medalhão próprio, que acende no hover.

### Criação do mundo

- **Tamanho do mapa:** Pequeno (480×320), Médio (720×480, padrão) e Grande
  (960×640), com miniatura visual de cada tamanho. O tamanho é salvo no mundo,
  incluído no arquivo de save e restaurado ao carregar.
- **Dificuldade com mais parâmetros:** além dos rivais (quantidade, poder,
  crescimento e agressividade), cada dificuldade agora muda produção, fome,
  aprovação inicial, famílias iniciais e recursos iniciais.

| Dificuldade | Rivais | Produção | Fome | Aprovação | Famílias | Início (madeira / comida / ouro) |
|---|---|---|---|---|---|---|
| Pacífico | 1 fraco | +25% | −1 | 70 | 4 | 38 / 20 / 10 |
| Senhor da guerra | 2 | normal | normal | 60 | 3 | 27 / 12 / 0 |
| Conquistador | 3 agressivos | −15% | +1 | 50 | 3 | 20 / 8 / 0 |
| Lenda | 3 ferozes | −30% | +2 | 42 | 2 | 15 / 5 / 0 |

- O seletor mostra um resumo desses parâmetros em cada opção, gerado a partir da
  tabela real de dificuldades (sem texto duplicado).
- A lista de mundos salvos mostra o tamanho do mapa de cada mundo.

## Compatibilidade

- Mundos e saves antigos, sem o campo `mapSize`, continuam abrindo no tamanho
  Médio (720×480), o mesmo de antes.
- Nada de IDs ou fluxos existentes foi removido; o formulário mantém nome e
  semente opcionais.

## Onde mudou

| Arquivo | Mudança |
|---|---|
| `jogo/index.dev.html` | `W/H/N` configuráveis e `resizeWorld`; `MAP_SIZES`; novos parâmetros em `DIFFICULTIES`; `rations()`; multiplicador de produção em `gainFor`; recursos/famílias/aprovação iniciais em `applyWorld`; tamanho no save, exportação e lista de mundos. |
| `jogo/ui.js` | Seletor de tamanho do mapa na criação do mundo; refeições estimadas usam `rations()`. |
| `jogo/ui.css` | Acabamento do menu e estilos dos seletores (estado escolhido, miniaturas de mapa). |
| `jogo/index.html` | Build autocontido gerado por `build.js`. |
| `INSTRUCOES/STATUS.md` | Estado do projeto atualizado. |
| `ias/opencode/ALTERACOES.md` | Detalhes técnicos desta sessão. |
| `ATUALIZACOES/` | Este registro e o índice. |

## Como testar

1. Abra `jogo/index.html` no celular ou no navegador.
2. **Criar mundo** → escolha cada tamanho de mapa e cada dificuldade; veja o
   resumo de parâmetros mudar no seletor.
3. Crie um mundo Grande na Lenda: o mapa deve abrir maior, com 3 rivais, menos
   comida/madeira iniciais, produção menor e consumo de comida maior.
4. Crie um mundo Pequeno no Pacífico: mapa menor, 1 rival, mais recursos,
   produção maior e menos fome.
5. Volte ao menu → **Carregar mundo**: cada mundo mostra dificuldade, tamanho e
   semente; abra um e confirme que o tamanho volta ao do mundo escolhido.
6. Salve e recarregue a página: o último mundo deve voltar com o mesmo tamanho.
7. Baixe o save em arquivo e carregue-o de volta: o tamanho deve ser mantido.

## Observações

- O navegador embutido de teste usa uma origem isolada (`oc-preview://`) que
  apaga o `localStorage` a cada recarga; por isso a persistência entre recargas
  foi validada pelo fluxo salvar→carregar na mesma sessão e pelo código de
  inicialização. Em um navegador normal o save continua permanente.
