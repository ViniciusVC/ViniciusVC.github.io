/*
arquivo: ./js/tile.js
Gerenciador de Peças (Tiles)
------------------------------------------
Implementaremos a classe Tile para representar cada peça individualmente no tabuleiro. 
Cada peça terá propriedades como tipo, posição, estado de seleção e efeitos especiais.


classe Tile 
representar individualmente cada item do café da manhã 
(como café, croissant, suco, leite, etc.) e atualizaremos o 
Renderer para desenhar a grade do tabuleiro e 
os itens utilizando formas geométricas elegantes e cores vibrantes no Canvas 2D, conforme a temática.

(Suporte a Tipos Especiais)
Peças Especiais (Listradas, Bombas e Bomba de Cor)
Nesta etapa, implementaremos a criação e ativação das peças especiais com base nos padrões formados 
(Match-4 para peças listradas horizontais/verticais, 
Match em T/L para bombas, e 
Match-5 para bomba de cor).
Quando ativadas, essas peças disparam seus efeitos em cadeia pelo tabuleiro.

A classe Tile armazena os subtipos especiais:
('normal', 'h_stripe', 'v_stripe', 'bomb', 'color_bomb').

Obstáculos (Arquitetura para suportar blocos, gelo e caixas)

Implementarei a arquitetura básica para suportar obstáculos nas casas do tabuleiro 
(como gelo, caixas ou blocos). 
Os obstáculos podem ser posicionados em células específicas e possuem níveis de resistência que diminuem quando peças adjacentes são eliminadas.

Adicionaremos propriedades à classe Tile (ou criaremos uma camada de obstáculos no tabuleiro) para gerenciar o estado de obstrução de cada célula.
*/

export const tileTypes = [
    { 
        name: 'cafe', 
        img: 'cafe.png', 
        imgh: 'cafe_h.png', 
        imgv: 'cafe_v.png', 
        imggold: 'cafe_ouro.png',
        ico: '☕'
    }, // Peça 0 - Café
    { 
        name: 'torrada', 
        img: 'torrada.png', 
        imgh: 'torrada_h.png', 
        imgv: 'torrada_v.png',
        imggold: 'torrada_ouro.png',
        ico: '🍞' 
    }, // Peça 1 - Torrada
    { 
        name: 'croissant', 
        img: 'croissant.png', 
        imgh: 'croissant_h.png', 
        imgv: 'croissant_v.png',
        imggold: 'croissant_ouro.png',
        ico: '🥐'
    }, // Peça 2 - Croissant
    { 
        name: 'fruta', 
        img: 'fruta.png', 
        imgh: 'fruta_h.png', 
        imgv: 'fruta_v.png',
        imggold: 'fruta_ouro.png',
        ico: '🍎' 
    }, // Peça 3 - Fruta
    { 
        name: 'leite', 
        img: 'leite.png', 
        imgh: 'leite_h.png', 
        imgv: 'leite_v.png',
        imggold: 'leite_ouro.png',
        ico: '🥛'
    }, // Peça 4 - Leite
    { 
        name: 'suco', 
        img: 'suco.png', 
        imgh: 'suco_h.png', 
        imgv: 'suco_v.png',
        imggold: 'suco_ouro.png',
        ico: '🍹'
    }, // Peça 5 - Suco
    { 
        name: 'recheado', 
        img: 'recheado.png', 
        imgh: 'recheado_h.png', 
        imgv: 'recheado_v.png',
        imggold: 'recheado_ouro.png',
        ico: '🍮'
    }, // Peça 6 - Recheado
    { 
        name: '', 
        img: '', 
        imgh: '', 
        imgv: '', 
        imggold: '',
        ico: '🍮'
    } // Peça 7 - Null
];


export class Tile {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.special = 'normal';

        this.obstacle = 'none'; // Obstáculos (ex: 'ice', 'box', 'none')
        this.obstacleHealth = 0;

        this.visualX = x;
        this.visualY = y;
        this.matched = false;
        this.alpha = 1;
        this.scale = 1;
        this.flashVisible = false;
        this.flashColor = 'normal';
        this.selected = false;
        this.colorType = null; // Tipo base usado para bombas de cor
        this.img = tileTypes[type]?.img || null; // Imagem da peça.
        this.imgh = tileTypes[type]?.imgh || null; // Imagem da peça listrada horizontal.
        this.imgv = tileTypes[type]?.imgv || null; // Imagem da peça listrada vertical.
        this.imggold = tileTypes[type]?.imggold || null; // Imagem da peça dourada.
        this.ico = tileTypes[type]?.ico || ''; // Ícone da peça.
    }
}