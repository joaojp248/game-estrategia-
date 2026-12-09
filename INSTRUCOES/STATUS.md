# Status do projeto

Atualizado em 09/12/2026.

## Pronto

- Jogo jogável e autocontido em `jogo/index.html` (funciona offline).
- Interface mobile em pt-BR, mapa ilustrado, painel em cartas, HUD e menu animado.
- 9 fases: Povoado, Aldeia, Burgo, Vila, Cidade, Cidade fortificada, Capital,
  Reino coroado e Império.
- Limite de construções por fase (`buildCaps`), com o cartão mostrando `usadas / limite`.
- Quase todas as construções exigem pesquisa concluída no laboratório (`permitTech`).
- Níveis 1–5 em todas as construções (lote, vagas, produção, armazenamento e força).
- Reta final: invasão do castelo central com força + Engenharia de cerco, coroação
  e imposto periódico de ouro e comida até o Império.
- Repositório organizado: `jogo/`, `ias/` e `INSTRUCOES/`.
- Conquistas com bônus permanentes, sons opcionais, caminhos no mapa e dicas do próximo passo.
- Batalha de cerco ao castelo central em rodadas (em vez de conquista instantânea).
- Entrada com “Entrar no save” liberada só depois de criar/salvar um mundo.
- **Criação do mundo sem recarregar:** criar, carregar da lista, carregar arquivo
  e recomeçar entram direto no mapa; nome é opcional (Vale das Marés) e o jogo
  avisa se o navegador bloquear o salvamento.
- **Tamanho do mapa:** Pequeno (480×320), Médio (720×480) e Grande (960×640)
  escolhido na criação e guardado no mundo e no arquivo de save.
- **Dificuldade ampliada:** além de 1–3 rivais e da agressividade, cada
  dificuldade muda produção, fome, aprovação inicial, famílias iniciais e
  recursos iniciais (Pacífico é farto; Lenda é escasso).
- **Menu renovado:** brilho dourado, animação escalonada dos botões, reflexo no
  botão principal e, no desktop, o menu dentro de uma moldura de celular em
  retrato.
- **Ícones de jogo de celular:** símbolos coloridos e preenchidos, com medalhão
  circular no HUD e na navegação.
- **HUD compacto no celular:** chips e botões menores e painel inferior de até
  36% da tela, deixando mais mapa visível.
- **Zoom inicial proporcional ao mapa:** mapas Pequenos não abrem mais no zoom
  exagerado.
- **Rivais:** até três casas inimigas por mapa, com capitais desenhadas, estágio,
  poder e relação; a dificuldade do mundo define 1–3 rivais e a agressividade
  (Pacífico, Senhor da guerra, Conquistador e Lenda).
- **Diplomacia:** presente, trégua, aliança, apoio militar, declaração de guerra,
  rompimento de trégua e traição; rivais crescem, saqueiam e declaram guerra.
- **Batalha de tropas:** rodadas com assalto, flechas ou cavalaria; baixas dos dois
  lados, saque na vitória e relatório final.
- **Cavalaria:** pesquisa “Sela e esporas”, treino no quartel e participação na
  força do reino e no flanco de batalha.
- **Registro de atualizações:** pasta `ATUALIZACOES/` com data, hora, autor, arquivos
  e mudanças, ligada ao índice.
- **Menu de desenvolvedor oculto:** ouro, recursos, exército, 2x e infinito,
  acessível por 7 toques no título de Configurações ou `Ctrl+Shift+D`.

## Em andamento

- **Remover o menu de desenvolvedor antes do lançamento** — passos em `INSTRUCOES/DEV.md`.
- Balanceamento dos rivais e das recompensas de batalha em partidas longas.

## Próximos passos / ideias

- Arte própria para os níveis 4 e 5 (hoje usam o sprite do nível 3 com detalhes extras).
- Balanceamento jogando: ajustar metas, custos, crescimento dos limites e ritmo dos rivais.
- Mais detalhes visuais no mapa (caminhos entre construções, variações de cenário).
