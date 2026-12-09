# Criação do mundo sem recarregar a página

- **Data e hora:** 09/12/2026 · 11:45 (UTC−3)
- **Autor:** OpenCode · SubQ Savant 1.4
- **Tipo:** correção de bug
- **Publicação:** commit desta entrada na branch `main`
- **Situação:** corrigido e testado em Chrome real

## O que mudou

### O problema

Depois de tocar em **Criar e salvar**, o jogo gravava o mundo e recarregava a
página com `location.reload()`. Em alguns navegadores e no preview usado, essa
navegação terminava em uma página de erro (`chrome-error://chromebadwebdata/`),
então o mundo não abria mesmo com o nome preenchido.

### A correção

- O mundo agora entra em memória, sem recarregar: terreno, fortaleza,
  marcadores, estado do reino e rivais são regenerados na hora, e o jogo vai
  direto para o mapa escolher a clareira.
- O nome do reino é opcional: se ficar vazio, o mundo se chama
  **Vale das Marés**. Apenas a semente é validada (inteiro de 0 a 4294967295).
- Carregar um mundo da lista, carregar um arquivo de save e
  **Substituir e recomeçar** também funcionam sem recarregar.
- Se o navegador bloquear o salvamento, o jogo continua na sessão e avisa no
  painel, em vez de falhar.

## Onde mudou

| Arquivo | Mudança |
|---|---|
| `jogo/index.dev.html` | `applyWorld`, `defaultRealm` e `openSavedWorld`; criação, carregamento e reinício sem `location.reload`; nome opcional; aviso de armazenamento; limpeza dos rios ao regenerar o terreno. |
| `jogo/index.html` | Build autocontido gerado por `build.js`. |
| `INSTRUCOES/STATUS.md` | Status atualizado com a correção. |
| `ATUALIZACOES/` | Este registro e o índice. |
| `ias/opencode/ALTERACOES.md` | Detalhes técnicos da correção. |

## Como testar

1. Abra `jogo/index.html` no celular ou no navegador.
2. Toque em **Criar mundo** e em **Criar e salvar** sem preencher nada: o mapa
   deve abrir na hora, com o nome Vale das Marés.
3. Repita com nome e semente (por exemplo, `12345`) e em cada dificuldade.
4. Digite uma semente inválida (`abc`): o formulário permanece com um aviso.
5. Volte ao menu, abra **Carregar mundo** e entre em um mundo salvo.
6. Recarregue a página: o último mundo continua no botão **Entrar no save**.
7. Funde o reino, construa e avance alguns ciclos; recarregue e confirme que a
   vila voltou igual.

## Observações

- Mundos antigos continuam válidos: o carregamento completa campos que faltam
  (rivais, cavalaria, estações, medalhas e outros).
- A criação reutiliza os vetores de terreno do mapa atual, sem acumular rios de
  um mundo anterior.
