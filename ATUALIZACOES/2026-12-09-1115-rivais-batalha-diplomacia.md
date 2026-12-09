# Rivais, dificuldade e batalha de tropas

- **Data e hora:** 09/12/2026 · 11:15 (UTC−3)
- **Autor:** OpenCode · DeepSeek V4.1 Flash Free
- **Tipo:** funcionalidade + balanceamento + interface
- **Publicação:** commit `f7be46b` na branch `main`
- **Situação:** publicado no jogo; menu de desenvolvedor é temporário

## O que mudou

### Dificuldade na criação do mundo

Quatro opções, do mais fácil ao mais difícil:

| Dificuldade | Rivais | Perfil |
|---|---|---|
| Pacífico | 1 | Rival fraco, crescimento lento e pouca agressão |
| Senhor da guerra | 2 | Disputa equilibrada |
| Conquistador | 3 | Rivais agressivos e mais fortes |
| Lenda | 3 | Rivais ferozes, rápidos e muito agressivos |

A dificuldade fica salva no mundo e aparece na lista de mundos e no botão de entrada.

### Rivais no mapa

- Até três casas rivais com nome, cor, estandarte e capital desenhada no mapa:
  **Casa do Lobo**, **Baronato de Cinza** e **Irmandade do Carvalho**.
- Cada rival tem estágio, poder militar, relação (0–100), postura e registro do
  último acontecimento.
- Crescem com o tempo, saqueiam recursos quando estão em guerra e podem enviar
  presentes quando são aliados.
- Toque no estandarte rival ou no botão **Rivais** para abrir o painel.

### Diplomacia

- Enviar presente (melhora a relação).
- Propor trégua (suspende saques por um período).
- Propor aliança (a partir de relação alta); aliados enviam apoio militar.
- Declarar guerra, romper trégua ou trair uma aliança.
- Rivals podem declarar guerra sozinhos conforme a dificuldade e a relação.

### Batalha de tropas

- Diálogo de batalha em rodadas, com o poder da guarnição rival e o seu exército.
- Três táticas: **assalto de lanceiros**, **chuva de flechas** e **cavalaria pelos flancos**.
- Cada tática tem risco e eficácia diferentes; baixas acontecem nos dois lados.
- Vitória derrota o rival, deixa as ruínas no mapa e rende saque de ouro e comida.
- Derrota ou recuo exigem reorganizar o exército no quartel.
- A batalha pausa o tempo e é encerrada com um relatório final.

### Cavalaria

- Nova pesquisa **Sela e esporas**.
- Treino de cavalaria no quartel (5 comida + 3 ferro + 2 ouro).
- A cavalaria entra na força do reino, no desenho do quartel e na tática de flanco.

### Interface

- Botão **Rivais** no cabeçalho, ao lado de Território e Desenvolvimento.
- Lista de rivais com barra de relação, estágio, postura e poder.
- Diálogos de rivais, batalha e ferramentas internas.
- Ajustes para telefone: navegação do cabeçalho em uma linha a partir de 360 px,
  ícones dos diálogos em dourado e textos de ajuda atualizados.

### Menu de desenvolvedor (temporário)

Acesso por 7 toques no título de Configurações ou `Ctrl + Shift + D`.
Inclui ouro, recursos, exército, liberar tudo, tempo 2x e recursos infinitos.
**Remover antes do lançamento** — instruções em `INSTRUCOES/DEV.md`.

## Onde mudou

| Arquivo | Mudança |
|---|---|
| `jogo/index.dev.html` | Dificuldades, criação e persistência dos rivais, crescimento, saques, diplomacia, batalha, cavalaria, desenho das capitais, menu interno e ajustes de HUD. |
| `jogo/ui.js` | Seletor de dificuldade, botão Rivais, diálogos de rivais/batalha/dev, textos de ajuda. |
| `jogo/ui.css` | Estilos de dificuldade, cartões de rivais, batalha, menu interno e responsividade. |
| `jogo/index.html` | Build autocontido gerado por `build.js`. |
| `jogo/README.md` | Guia rápido atualizado com rivais, diplomacia e batalha. |
| `INSTRUCOES/STATUS.md` | Estado do projeto atualizado. |
| `INSTRUCOES/DEV.md` | Como abrir e remover o menu interno. |
| `ATUALIZACOES/` | Este registro e o índice. |

## Como testar

1. Abra `jogo/index.html` no celular ou no navegador.
2. Crie um mundo em cada dificuldade e confirme a quantidade de rivais (1, 2, 3 e 3).
3. Toque em um estandarte rival: envie presente, proponha trégua/aliança e declare guerra.
4. Treine cavalaria após pesquisar **Sela e esporas** e inicie uma batalha.
5. Jogue rodadas com as três táticas, vença e confirme o saque e as ruínas.
6. Deixe o tempo correr em guerra e confirme saques/defesas dos rivais.
7. Abra o menu interno pelos 7 toques e teste cada botão; feche e recarregue o save.

## Observações

- O menu interno é apenas para desenvolvimento e não deve existir na versão final.
- O balanceamento dos rivais pode ser ajustado em `DIFFICULTIES` e `AI_ROSTER`.
- Salvamentos antigos continuam válidos: o jogo cria os rivais e inicializa a
  cavalaria ao abrir um mundo sem esses campos.
