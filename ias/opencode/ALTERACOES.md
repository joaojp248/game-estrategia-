# Alterações · OpenCode (SubQ Savant 1.4 Free)

Sessão de 08/12/2026 · jogo Terras da Coroa.

## 1. Interface e mapa

- Interface mobile em pt-BR pensada para telefone em retrato: HUD com ícones,
  painel inferior em cartas, zoom flutuante e menu ilustrado com o castelo ao
  entardecer.
- Livro de construções em cartas, com abas por seção (Vila, Produção, Conhecimento,
  Comércio, Defesa, Mar), custo e estado (`usadas / limite`, fase ou pesquisa).
- Mapa mais bonito: lotes com gradiente, sombra, cerca, fileiras de plantação e
  detalhes por tipo de construção; praça em volta da fortaleza central.
- Casas desenhadas com telhados, asas e torre conforme o nível; lote cresce
  suavemente com o nível (`lotSize`).
- Porto com desenho ampliado e melhorias até o nível 5.

## 2. Progressão

- **9 fases:** Povoado, Aldeia, Burgo, Vila, Cidade, Cidade fortificada, Capital,
  Reino coroado, Império. Metas, custos e exigências crescentes; migração de saves
  antigos (`realm.stageVersion=3`).
- **Limite de construções por fase** (`buildCaps`): ex.: no Povoado só cabe
  1 fazenda, 1 serraria e 1 pedreira; fases seguintes liberam mais unidades do
  mesmo tipo. Construções antigas nunca são apagadas.
- **Pesquisa obrigatória** (`permitTech`): quase todos os prédios exigem uma
  tecnologia do laboratório antes de serem erguidos (celeiro/quartel →
  Administração; moinho → Arado de ferro; mercado/posto comercial/mina de ouro →
  Rotas comerciais; armazém/torre → Alvenaria; castelo → Muralhas espessas; etc.).
- **Níveis 1–5** em todas as construções, com botão “Melhorar” sempre visível,
  custos progressivos e efeitos por nível (vagas, produção, armazenamento, força,
  alcance). Níveis 4 e 5 exigem Cidade / Reino coroado.
- **Reta final:** o castelo central exige Capital, 40 de força, quartel,
  Engenharia de cerco e 28 comida. A invasão coroa o reino (fase 7) e libera o
  imposto.
- **Imposto:** botão manual no castelo e coleta automática periódica (ouro e
  comida) após a coroação, com contador de coletas, até o Império.

## 3. Mecânicas e correções

- `price()` agora escala com a quantidade já construída do mesmo tipo.
- `strength()` soma a força de todas as torres de vigia (não só a melhor).
- `millPower()` soma moinhos extras ao bônus das fazendas.
- Pesquisa e treinamento aceleram com mais laboratórios / quartéis.
- Armazenamento soma a contribuição de todos os celeiros/armazéns.
- CSS inválido (`border-left:5-level(b)px`) corrigido para `5px`.
- `upgradeStage()` corrigido: nível 2 exige Povoado, 3 Aldeia, 4 Cidade,
  5 Reino coroado.
- Texto de ajuda atualizado para níveis 1–5, limites por fase e pesquisas.

## 4. Arquivos alterados

- `jogo/index.dev.html` — jogo, progressão, construções, limites, pesquisas,
  fortaleza e desenho do mapa.
- `jogo/ui.js` / `jogo/ui.css` — HUD, chip de imposto, estilos e botão de melhoria.
- `jogo/build.js` — gera `jogo/index.html` autocontido.
- `jogo/README.md` — guia rápido atualizado.
- `README.md`, `INSTRUCOES/` e `ias/` — organização deste repositório.

## 5. Rodada de melhorias (08/12/2026)

- **Caminhos de terra** ligando as construções entre si e à fortaleza, desenhados sob os lotes.
- **Níveis 4 e 5 mais ricos**: segunda bandeira no nível 4; detalhes dourados no nível 5.
- **Botão “Distribuir famílias livres”**: preenche primeiro as construções vazias e depois equilibra até 3 trabalhadores por prédio.
- **Dica do próximo passo** no painel da vila (fazenda → trabalhador → serraria → laboratório → pesquisa → estoque…).
- **HUD de pesquisa e treino**: mostra a tecnologia/fila em andamento e o tempo restante, já contando laboratórios/quartéis extras.
- Textos de efeito do moinho, laboratório e quartel atualizados para a mecânica de múltiplos prédios.
- **Conquistas (10 medalhas)** com bônus permanentes (vagas, produção, pesquisa, força, imposto) listadas no diálogo de Desenvolvimento; inclui metas pós-Império (Imperador, cofre cheio, mestre construtor, vale próspero).
- **Sons sintetizados** (WebAudio, sem arquivos) ao construir, melhorar, pesquisar, cobrar moedas e clicar, com a opção “Sons do jogo” nas preferências.
- **Níveis 4–5 mais ricos**: bandeiras extras, detalhes dourados e pináculo nas casas.
- **Menu de entrada**: a opção “Entrar no save” só habilita depois que existe um mundo/save; antes disso o botão mostra “Nenhum save ainda” e o caminho é criar um mundo.
- **Batalha de cerco ao castelo central**: em vez de conquista instantânea, o cerco tem guarnição inimiga, rodadas de ataque com baixas dos dois lados, vitória (coroação) ou derrota (perde lanceiros), com acampamento desenhado no mapa.
- **Correção de “undefined”** no cartão de melhoria: efeitos definidos para todas as construções.
- Ajuda atualizada para o novo fluxo de entrada (criar mundo → entrar no save).

## 6. Testes

- `node build.js` gera o HTML único; scripts inline validados sem erro de sintaxe.
- Testado no navegador em 360×640, 390×844, 800×582 e 1280×800, sem erros de console.
- Fluxos testados: fundação do reino, limites de construção, pesquisa, melhoria de
  nível, invasão do castelo central, imposto manual e automático, fases até o
  Império.

## 7. Rivais, dificuldade, batalha e cavalaria (09/12/2026)

Sessão seguinte, modelo **DeepSeek V4.1 Flash Free**.

### Dificuldade e rivais

- `DIFFICULTIES` com quatro níveis: Pacífico (1 rival fraco), Senhor da guerra
  (2 rivais), Conquistador (3 agressivos) e Lenda (3 ferozes e rápidos).
- Seletor de dificuldade na criação do mundo; a escolha é salva no mundo, aparece
  na lista de mundos, no botão de entrada e no estado do reino.
- `AI_ROSTER` com Casa do Lobo, Baronato de Cinza e Irmandade do Carvalho; posições
  determinísticas no mapa (`findAiSpot`), capital/estandarte desenhados, seleção
  por toque e painel próprio.
- Persistência em `realm.ais` e no save; mundos antigos recebem os campos novos.
- Crescimento por estágio, relação, mudança de postura, declaração de guerra,
  saques com defesa por força do reino, presentes e apoio de aliados.

### Diplomacia

- Presente, trégua (temporária), aliança, apoio militar, declaração de guerra,
  rompimento de trégua e traição de aliança, com custos e efeitos na aprovação.

### Batalha de tropas

- `realm.aiBattle` com rodadas, poder inimigo, três táticas (assalto, flechas e
  flanco), baixas dos dois lados, pausa automática do tempo e relatório final.
- Vitória derrota o rival, rende saque e deixa ruínas no mapa; derrota/recuo
  preservam o rival e pedem reorganização.
- O save durante a batalha é limpo ao recarregar para evitar estado preso.

### Cavalaria

- Pesquisa **Sela e esporas** (`riding`), treino no quartel, contagem em
  `strength()`, desenho no quartel e bônus na tática de flanco.
- `realm.cavalry` inicializado em saves antigos.

### Interface e correções

- Botão **Rivais**, diálogos `rivalsBox`, `battleBox` e `devBox`, cartões e barras
  de relação.
- Menu interno temporário: 7 toques no título de Configurações ou `Ctrl+Shift+D`;
  ouro, recursos, exército, liberar tudo, tempo 2x e recursos infinitos.
- Corrigido conflito de CSS legado (`#realmNav button`) que impedia o layout
  compacto do cabeçalho em 360 px; navegação agora fica em uma linha.
- Ícones dos diálogos passaram a usar traço dourado em vez de silhueta preta.
- Ajuda e textos de status atualizados; `INSTRUCOES/DEV.md` documenta a remoção do
  menu interno; `ATUALIZACOES/` criado com índice e entrada datada.

### Testes desta sessão

- `node build.js` e validação dos dois scripts inline: OK.
- Navegador: criação de mundos nas dificuldades normal, difícil e lendário
  (2, 3 e 3 rivais) e pacífico (1 rival).
- Diplomacia: presente, aliança, apoio militar, traição, trégua e guerra.
- Batalha: vitória com relatório/saque, derrota, recuo e persistência.
- Rivais: crescimento, saque bem-sucedido, incursão repelida e toque no estandarte.
- Cavalaria: pesquisa, treino, incremento e força do reino.
- Menu interno: 7 toques, atalho de teclado, todos os botões e tempo 2x.
- Layout: 360×640, 390×844 e console sem erros.

## 09/12/2026 · 11:45 · Criação do mundo sem recarregar a página

**Autor:** OpenCode · SubQ Savant 1.4

### Problema

O usuário relatou que o mundo não abria nem preenchendo o nome. O botão
“Criar e salvar” gravava o mundo no `localStorage` e chamava `location.reload()`;
no navegador/preview usado, essa navegação caía em uma página de erro
(`chrome-error://chromebadwebdata/`).

### Correção

- `applyWorld(world, slot)` aplica um mundo em memória, sem recarregar:
  regenera terreno (`paintWorld` com `river.fill(0)`), fortaleza e marcadores
  (`placeCentralFeatures`), limpa `tileCache`, reinicia `realm` com
  `defaultRealm`, gera rivais (`spawnAis`) e entra direto no mapa.
- Nome do reino agora é opcional: vazio vira **Vale das Marés**. Só a semente é
  validada (inteiro entre 0 e 4294967295).
- “Criar e salvar”, carregar mundo da lista, carregar arquivo de save e
  “Substituir e recomeçar” não recarregam mais a página.
- Se o navegador bloquear o `localStorage`, o mundo continua jogável na sessão e
  o painel avisa em vez de falhar.
- `paintWorld` reutiliza os vetores de terreno e limpa os rios antigos, então
  criar um mundo após outro não acumula rios.

### Testes

- Chrome real (CDP, 390×844, `file://`): criar sem nome (Lenda, 3 rivais),
  criar com nome e semente fixa (Pacífico, 1 rival), semente inválida mantém o
  formulário com aviso, abrir mundo salvo pela lista, recarregar e continuar.
- Mesma semente gera terreno idêntico; semente diferente muda o mapa sem
  resíduos da anterior.
- Fundar acampamento, avançar ciclos e salvar/recarregar: sem erros no console.

## 09/12/2026 · 12:35 · Menu e criação de mundo (tamanho de mapa, dificuldade ampliada)

**Autor:** OpenCode · SubQ Savant 1.4 Free · branch `feat/menu-criacao-mundo`

### Tamanho do mapa

- `W`, `H`, `N`, `height`, `wet`, `river`, `seaW` e `seaH` passaram de constantes a
  variáveis reatribuíveis; `resizeWorld(key)` redimensiona o atlas, realoca o
  terreno e limpa o `tileCache`.
- `MAP_SIZES`: `pequeno` 480×320, `medio` 720×480 (padrão) e `grande` 960×640.
- O tamanho (`mapSize`) entra no save, na exportação de arquivo e em
  `saved`/`applyWorld`; no boot, `saved?.mapSize` define W/H antes do terreno ser
  gerado. Saves antigos sem o campo continuam no tamanho Médio.

### Dificuldade

- `DIFFICULTIES` ganhou `gather` (multiplicador de produção), `hunger` (comida
  extra por refeição), `approval` (aprovação inicial), `families` (famílias
  iniciais) e `start` (madeira/comida/ouro iniciais), além dos campos de rivais.
- `rations()` centraliza o consumo de comida e é usada em `advance()`,
  `statusReadout()` e no HUD (`ui.js`).
- `gainFor()` aplica `aiDiff().gather` com arredondamento mínimo de 1.
- `defaultRealm(dificuldade)` usa a aprovação inicial da dificuldade;
  `applyWorld` usa os recursos e famílias iniciais quando o mundo é novo.
- `diffHint(D)` + `syncPickers()` preenchem o resumo das opções no seletor.

### Menu (ui.css)

- Correção/reforço visual do cartão do menu (brilho radial, moldura interna,
  sombra profunda), animação escalonada dos botões, reflexo no botão principal e
  medalhão nos ícones dos atalhos.
- Estados de seleção (`:has(input:checked)`) e miniaturas de mapa no seletor de
  tamanho.

### Testes

- `node build.js` e validação de sintaxe dos dois scripts inline: OK.
- Navegador embutido (800×582): menu e formulário sem overflow horizontal;
  criação Grande/Lenda → `W` 960, `H` 640, 3 rivais, aprovação 42, 2 famílias,
  15 madeira / 5 comida; criação Pequeno/Pacífico → 480×320, 1 rival, aprovação
  70, 4 famílias, 38 madeira / 20 comida / 10 ouro.
- Reabrir o mundo Grande pela biblioteca volta a 960×640 com a dificuldade salva.
- Fundação do acampamento + 40 ciclos em Lenda: sem erros no console.
- Produção de fazenda nível 1: 3 (Pacífico), 2 (Normal), 2 (Conquistador),
  1 (Lenda); refeições: 2, 3, 4 e 5.
- Limitação do ambiente: a origem `oc-preview://` do navegador embutido limpa o
  `localStorage` a cada recarga, então a persistência entre recargas foi
  conferida pelo fluxo salvar→carregar na mesma sessão.

## 09/12/2026 · 13:21 · Ícones de jogo de celular, menu em moldura e HUD compacto

**Autor:** OpenCode · SubQ Savant 1.4 Free · branch `feat/menu-criacao-mundo`

### Ícones

- Os 38 símbolos do sprite em `ui.js` foram redesenhados com formas preenchidas
  e cores (paleta dourada/medieval), mantendo os mesmos ids `i-*` para não
  quebrar nenhum `use`.
- `ui.css` aplica medalhão circular (gradiente radial escuro, borda e brilho
  interno) aos ícones dos chips, com tom por recurso, e à navegação.

### Moldura de telefone

- Em `@media(min-width:621px)`, `#welcome article` vira a tela de um telefone:
  400 px de largura, até 820 px de altura, borda de 11 px, raio de 46 px,
  alto-falante e indicador desenhados em camadas de `background-image`.
- Tipografia do menu ajustada para a largura de telefone (título, botões,
  cartões e formulários).

### HUD

- `@media(max-width:620px)`: chips (22 px), ícones (10 px em medalhão), botões de
  navegação e cabeçalho reduzidos; painel limitado a 36 dvh; nome da estação
  oculto no chip.

### Mapa pequeno

- `homeZoom()` = `min(2.25, 2.25*sqrt(W*H/(720*480)))`, aplicado em `place()`,
  `applyWorld()` e na abertura inicial. Pequeno → 1.5; Médio/Grande → 2.25.

### Testes

- `node build.js` e validação dos dois scripts inline: OK.
- Navegador embutido com iframes de 390×844 e 360×640:
  - nenhum `use` aponta para símbolo inexistente (40 símbolos, 15 referências);
  - HUD com vila fundada: cabeçalho de 98 px (390 px de largura), mapa visível
    ~52% da tela (390×844) e ~46% (360×640);
  - mundo Pequeno: `W=480`, `H=320`, `homeZoom=1.5`, `zoom=1.5` ao fundar;
  - chips com medalhão circular e gradiente por recurso aplicados;
  - desktop 800×582: moldura 394×534 centralizada, sem overflow horizontal;
  - criação de mundo e seletores funcionando dentro da moldura.
