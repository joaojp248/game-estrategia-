# Terras da Coroa — Guia rápido

Jogo de estratégia medieval para celular, inspirado em Manor Lords. A interface foi
repensada para uso no telefone (retrato): HUD com ícones, painel inferior em cartas,
zoom flutuante e um menu ilustrado com o castelo ao entardecer.

## Como jogar

1. Abra `index.html` no navegador. O arquivo é único e funciona offline.
2. Toque em **Entrar no mapa** (ou **Continuar partida**).
3. Toque em uma clareira de terra firme e confirme **Fundar reino**.
4. Toque em **Construções** para erguer casas, serrarias, fazendas, pedreiras e mais.
5. Avance de fase em **Desenvolvimento**: são 9 estágios, do Povoado ao Império.
6. Cada fase libera mais lotes do mesmo tipo. No Povoado só cabe 1 fazenda, 1 serraria e 1 pedreira; nas fases seguintes os limites crescem.
7. Quase toda construção exige uma pesquisa concluída no laboratório (consulte o livro de construções para ver qual).
8. Selecione construções no mapa para atribuir famílias (+/−) e melhorar até o nível 5. Os níveis 4 e 5 exigem fases avançadas.
9. Arraste o mapa para explorar e use os botões **− / +** logo acima do painel.
10. Toque no estandarte de um rival (ou em **Rivais**) para negociar: presente, trégua, aliança ou guerra.
11. Treine lanceiros, arqueiros e cavalaria no quartel. Na batalha, escolha uma tática por rodada: assalto, chuva de flechas ou cavalaria pelos flancos.
12. Na reta final, invada o castelo central, cobre impostos e chegue ao Império.

## O que foi implementado nesta versão

- Interface nova, pensada para o toque: ícones SVG desenhados para o jogo, HUD compacto,
  livro de construções em cartas, diálogo de desenvolvimento e menu com cena animada.
- **Estações do ano** (30 ciclos cada):
  - Primavera — produção normal.
  - Verão — fazendas rendem +1 por trabalhador.
  - Outono — fazendas rendem +2 por trabalhador (colheita).
  - Inverno — fazendas param e as famílias consomem mais comida.
- **Aprovação** (0–100%): sobe com comida e moradia sobrando; cai com fome e superlotação.
  - Aprovação ≥ 50%: novas famílias chegam (se houver vaga e comida).
  - Aprovação < 15%: famílias abandonam a vila.
- **Previsão de refeições** no HUD, com aviso de fome e celeiro cheio.
- **Save automático** neste navegador + **exportar/importar save em arquivo**
  (Carregar mundo → Baixar save / Carregar arquivo).
- Vários mundos salvos, sementes de mapa, tamanho do mapa (Pequeno, Médio ou Grande) e opção de texto ampliado.
- **Limites por estágio**: cada tipo de construção tem um máximo que cresce a cada fase (ex.: 1 fazenda no Povoado, 2 na Aldeia, 3 no Burgo…). Construções antigas nunca são apagadas.
- **Pesquisa obrigatória**: quase todos os prédios pedem uma tecnologia do laboratório antes de serem erguidos.
- **Níveis 1–5** em todas as construções, com custos crescentes e efeitos melhores por nível; lote, vagas, armazenamento e produção acompanham o nível.
- **Reta final**: 9 fases, invasão do castelo central com força e Engenharia de cerco, coroação e coleta periódica de impostos (ouro e comida) para chegar ao Império.
- **Rivais e dificuldade**: ao criar o mundo, escolha Pacífico, Senhor da guerra, Conquistador ou Lenda. Cada mapa recebe de 1 a 3 casas rivais, com capital no mapa, crescimento, saques e relação própria. A dificuldade também muda a produção, o consumo de comida, a aprovação inicial, as famílias e os recursos iniciais do reino.
- **Diplomacia**: presente, trégua, aliança, apoio militar, declaração de guerra, rompimento de trégua e traição.
- **Batalha de tropas**: rodadas com assalto de lanceiros, chuva de flechas ou cavalaria pelos flancos; baixas dos dois lados, saque na vitória e relatório final.
- **Cavalaria**: pesquisada com “Sela e esporas”, treinada no quartel e usada para flanquear.
- Combate, comércio, pesquisa, portos, castelo e fortaleza imperial mantidos do projeto original.

## Dica

No inverno, estoque comida no outono e construa um celeiro. O desenvolvimento do reino exige
famílias alojadas, produção funcionando e recursos para avançar de fase.

## Arquivos

- `index.html` — versão final autocontida, para jogar no celular.
- `index.dev.html`, `ui.css`, `ui.js`, `build.js` — fontes do redesign e gerador do arquivo único.
- `server.js` — servidor local opcional: `node server.js` e abra http://localhost:8123
