# Projeto Breakfast Tray - Contexto Atual

## 1. Visão geral

O projeto é um jogo web Match-3 com temática de cafeteria e café da manhã, executado em navegador por meio de HTML5 Canvas, CSS e JavaScript modular. O jogo foi evoluído para um fluxo de telas completo: inicial, informações, ajuda, seleção de nível e gameplay, além de modal de vitória/derrota.

A arquitetura atual separa responsabilidades por módulo:
- lógica do tabuleiro e regras de match;
- renderização do canvas;
- entrada do jogador;
- interface DOM e HUD;
- efeitos visuais e cálculo de pontuação;
- gerenciamento de fases e objetivos;
- reprodução de áudio;
- utilitários e suporte de armazenamento de configuração.

## 2. Estrutura de arquivos

### Arquivos principais
- index.html: estrutura da interface, telas e elementos DOM do jogo.
- style.css: estilos visuais da interface e dos painéis de menu.
- README.md: documentação de uso e visão geral do projeto.
- PROJECT_CONTEXT.md: contexto técnico e regras do jogo.

### Diretório js
- game.js: controlador principal, navegação entre telas, inicialização do level, condições de vitória/derrota e atualização do HUD.
- board.js: regras do tabuleiro, detecção de combinações, cascatas e geração de peças especiais.
- renderer.js: desenho do tabuleiro, peças e efeitos visuais no canvas.
- input.js: interação de clique para seleção e troca de peças.
- tile.js: representação da peça e seus estados visuais.
- effects.js: cálculo da pontuação, multiplicadores de combo e textos flutuantes.
- audio.js: áudio procedural para ações do jogo.
- ui.js: atualização de score, nível, movimentos, peças removidas e tempo.
- levels.js: configuração das fases com objetivo, alvo em peças e imagens de nível.
- utils.js: utilidades gerais.

## 3. Fluxo atual do jogo

### 3.1 Telas
O fluxo atual inclui:
- initial-screen: tela inicial com ações de jogar, ajuda e informações;
- info-screen: informações do jogo;
- help-screen: instruções de ajuda;
- level-selection: seleção de fase com galeria dinâmica;
- game-play: tela de jogo principal;
- game-modal: modal para mensagens de vitória, derrota e alertas.

### 3.2 Níveis e progressão
Cada fase é definida em LEVELS_CONFIG e contém:
- level: número da fase;
- targettiles: total mínimo de peças eliminadas para vencer;
- targetScore: pontuação alvo complementar;
- maxTime: tempo disponível;
- maxMoves: movimentos máximos;
- tiletypes: tipos de peças permitidos;
- objective: descrição do objetivo;
- icolevel: imagem da fase na galeria.

A condição de vitória não é baseada apenas em pontos. A lógica atual exige que o jogador atinja o total de peças eliminadas (`piecesRemoved >= targettiles`) para completar a fase. Depois da vitória, a tela volta para a seleção de níveis e não avança automaticamente para a próxima fase.

## 4. Regras de combinação e cascata

### 4.1 Match básico
O jogo detecta combinações horizontais e verticais no tabuleiro.
- 3 peças iguais: remoção normal;
- 4 peças iguais: criação de peça especial de linha/coluna;
- 5 peças iguais ou padrões de combinação mais complexos: geração de peça especial de área/bomba conforme a lógica implementada.

### 4.2 Cascata (combo)
Após uma remoção, o tabuleiro aplica gravidade e gera novas peças. Em seguida o sistema verifica novamente se houve novas combinações. Esse processo se repete até que não existam mais matches.

Implementação atual:
- `processCascade()` roda em loop enquanto `matches.length > 0`;
- as peças afetadas piscam antes da remoção;
- a remoção é executada em sequência;
- aplica gravidade nas colunas;
- verifica novamente a existência de matches.

Esse comportamento gera o efeito de combo em cascata típico de jogos Match-3.

### 4.3 Peças especiais
A lógica atual cria peças especiais quando o padrão de combinação exige isso:
- `h_stripe`: remove linha;
- `v_stripe`: remove coluna;
- `gold_bomb` / `color_bomb`: bomba de cor ou especial de maior alcance;
- `bomb`: explosão em área.

Há também um comportamento para preservar a última peça que participa da criação de uma especial, evitando contagem duplicada e persistindo corretamente o estado especial.

### 4.4 Flash antes da remoção
Antes de qualquer eliminação em cascata, as peças afetadas entram em estado de piscar para avisar ao jogador que serão removidas. Esse efeito também é aplicado para bombas de linha e coluna, que piscam em vermelho antes de destruir o conjunto correspondente.

Quando mais de 5 peças são eliminadas em uma jogada, o jogo dispara uma explosão visual na tela cobrindo o tabuleiro.

## 5. Regras de pontuação

A pontuação da partida é calculada no módulo `effects.js` e aplicada durante o processamento de cada cascata.

### Fórmula atual
- `basePoints = matchLength * 10`
- se `matchLength === 4`: `basePoints = 60`
- se `matchLength >= 5`: `basePoints = 120`
- se a peça for especial: `basePoints *= 2`
- `multiplier = min(comboCount, 5)`
- `pontuação total = basePoints * multiplier`

### Combos e multiplicadores
- o contador `comboCount` aumenta a cada cascata processada;
- cada nova onda da cascata recebe um multiplicador progressivo;
- o multiplicador máximo é 5x;
- combinações mais profundas geram mais pontos e recompensam o jogador por manter a cascata viva.

### Contagem de peças eliminadas
A contagem de peças removidas é acumulada em `piecesRemoved` e também é usada como critério de vitória. A lógica considera o total removido na cascata e evita excesso de contagem quando uma peça especial é preservada durante a criação da peça especial.

## 6. Condições de vitória e derrota

### Vitória
Ao atingir o alvo de peças eliminadas:
- `piecesRemoved >= targettiles`
O jogo exibe a modal de vitória e retorna para a tela de seleção de nível.

### Derrota
Se o jogador esgota todos os movimentos antes de atingir o alvo de peças eliminadas:
- `moves <= 0 && piecesRemoved < targetTiles`
O jogo mostra a modal de derrota e reinicia o nível atual.

### Tempo esgotado
Se o tempo acabar antes do objetivo, o jogo também exibe uma mensagem de derrota e reinicia a fase.

## 7. Galeria de níveis

Os itens da janela de seleção de níveis são gerados dinamicamente a partir de `LEVELS_CONFIG`.

Regra atual da imagem:
- todos os cards começam com a imagem padrão `./img/cafeterias_0.png`;
- quando a fase é concluída, o card troca para a imagem correspondente em `icolevel`.

Isso permite que a galeria reflita o estado visual da fase sem precisar codificar cada cartão manualmente.

## 8. Estado atual do projeto

### Implementado
- fluxo completo de telas do jogo;
- seleção de nível dinâmica;
- regras de match e cascata;
- peças especiais e bombas;
- pontuação por combo com multiplicador progressivo;
- total de peças eliminadas como objetivo principal;
- flash antes da remoção;
- explosão visual para jogadas grandes;
- modal de vitória e derrota;
- áudio e efeitos visuais.

### Observações importantes
- a regra de vitória foi migrada de pontuação para contagem de peças removidas;
- a galeria de níveis reflete automaticamente as fases configuradas em `levels.js`;
- o projeto está em estado funcional de match-3 com UX de menu e progressão por fases.


