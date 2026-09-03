# Breakfast Tray

**Breakfast Tray** é um jogo moderno no estilo Match-3 com temática de café da manhã, desenvolvido puramente em **HTML5 Canvas**, **CSS3** e **JavaScript ES2023** (Modular), sem utilização de bibliotecas ou engines externas.


---

## 🏛️ Arquitetura do Projeto

O código é altamente modularizado, separando estritamente a lógica de jogo, renderização, controle de entrada e gerenciamento de estado:

```text
📂/
├── 📄 index.html
├── 📄 style.css
├── 📄 README.md
├── 📂/js
│ ├── 📄 game.js       # Ponto de entrada, ciclo de jogo (game loop) e estados principais.
│ ├── 📄 board.js      # Lógica da matriz, trocas, detecção de matches e gravidade.
│ ├── 📄 tile.js       # Representação individual de cada peça e seus estados.
│ ├── 📄 renderer.js   # Renderização 2D em Canvas (formas geométricas e cores).
│ ├── 📄 input.js      # Gerenciamento de cliques e toques na tela.
│ ├── 📄 animation.js  # Controle auxiliar de animações baseadas em tempo.
│ ├── 📄 effects.js    # Gerenciamento de pontuações, multiplicadores e efeitos visuais.
│ ├── 📄 audio.js      # Sintetizador procedural de áudio (Web Audio API).
│ ├── 📄 ui.js         # Atualização de elementos de interface (DOM).
│ ├── 📄 levels.js     # Definição e progressão de níveis, metas e movimentos.
│ ├── 📄 utils.js      # Funções utilitárias auxiliares.
├── 📂/img             # Sprites do jogo.
│ ├── 📄 brigadeiro.png      # 💣 Bomba especial (Explode todas as peças de um tipo que estejão no tabuleiro).
│ ├── 📄 cafe.png            # ♟️ Peça simples 1. 
│ ├── 📄 cafe_h.png          # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 cafe_ouro.png       # 💣 Bomba simples (Explode 8 casa ao redor). 
│ ├── 📄 cafe_v.png          # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 croissant.png       # ♟️ Peça simples 2.
│ ├── 📄 croissant_h.png     # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 croissant_ouro.png  # 💣 Bomba simples (Explode 8 casa ao redor).
│ ├── 📄 croissant_v.png     # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 fruta.png           # ♟️Peça simples 3.
│ ├── 📄 fruta_h.png         # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 fruta_ouro.png      # 💣 Bomba simples (Explode 8 casa ao redor).
│ ├── 📄 fruta_v.png         # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 leite.png           # ♟️ Peça simples 4.
│ ├── 📄 leite_h.png         # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 leite_ouro.png      # 💣 Bomba simples (Explode 8 casa ao redor).
│ ├── 📄 leite_v.png         # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 recheado.png        # ♟️ Peça simples 5.
│ ├── 📄 recheado_h.png      # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 recheado_ouro.png   # 💣 Bomba simples (Explode 8 casa ao redor).
│ ├── 📄 recheado_v.png      # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 suco.png            # ♟️ Peça simples 6.
│ ├── 📄 suco_h.png          # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 suco_ouro.png       # 💣 Bomba simples (Explode 8 casa ao redor).
│ ├── 📄 suco_v.png          # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 torrada.png         # ♟️ Peça simples 7.
│ ├── 📄 torrada_h.png       # ➡️ Bomba horisontal (Explode uma linha inteira).
│ ├── 📄 torrada_ouro.png    # 💣 Bomba simples (Explode 8 casa ao redor).
│ ├── 📄 torrada_v.png       # ↕️ Bomba vertitical (Explode a coluna).
│ ├── 📄 gelo1.png           # 🚧 Bloqueio fraco
│ ├── 📄 gelo2.png           # 🚧 Bloqueio fraco quebrando
│ ├── 📄 caixa1.png          # 🚧 Bloqueio forte
│ ├── 📄 caixa1.png          # 🚧 Bloqueio forte quebrando
├── 📂/Docs        # Arquivos auxiliares e notas para o desenvolvimento (Não faz parte do jogo). 

```

