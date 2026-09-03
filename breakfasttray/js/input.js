


/* 
arquivo: input.js
Gerenciador de Entrada do Usuário (Input Handler)
- Permite a interação do jogador com o tabuleiro.
- Detecta cliques ou toques em peças para seleção e troca.
- Notifica o jogo sobre as ações do jogador.

implementarei o sistema de interação do usuário, 
permitindo clicar ou tocar em uma peça para selecioná-la e, 
em seguida, clicar em uma peça adjacente para realizar a troca. 

Também adicionaremos a lógica básica de seleção 
e destaque visual no Renderer.
*/

import { tileTypes } from './tile.js';

export class InputHandler {

    // Construtor do InputHandler, recebe o canvas, o tabuleiro e uma função de callback para notificar a seleção de peças.
    constructor(canvas, board, onTileSelect, canInteract = () => true) {
        this.canvas = canvas;
        this.board = board;
        this.onTileSelect = onTileSelect; // Callback para notificar a seleção de peças
        this.canInteract = canInteract;
        this.selectedTile = null;
        this.bindEvents();
    }

    // Vincula eventos de clique no canvas para detectar a seleção de peças.
    bindEvents() {
        this.canvas.addEventListener('click', (event) => {
            if (!this.canInteract()) {
                this.clearSelection();
                return;
            }

            const rect = this.canvas.getBoundingClientRect();
            const scaleX = this.canvas.width / rect.width;
            const scaleY = this.canvas.height / rect.height;
            const clickX = (event.clientX - rect.left) * scaleX;
            const clickY = (event.clientY - rect.top) * scaleY;
            const tileSize = this.canvas.width / this.board.width;
            const x = Math.floor(clickX / tileSize);
            const y = Math.floor(clickY / tileSize);

            if (x >= 0 && x < this.board.width && y >= 0 && y < this.board.height) {
                this.handleTileClick(x, y);
            }
        });
    }

    clearSelection() {
        if (this.selectedTile) {
            this.selectedTile.selected = false;
            this.selectedTile = null;
        }
    }

    // Lida com o clique em uma peça, selecionando-a ou tentando trocá-la com outra peça adjacente.
    handleTileClick(x, y) {
        
        const clickedTile = this.board.grid[y][x];
        
        // Se não houver peça clicada, retorna
        if (!clickedTile) return;

        const displayTypeIndex = (Number.isInteger(clickedTile.type) && clickedTile.type >= 0)
            ? clickedTile.type
            : (clickedTile.colorType ?? clickedTile.type);
        const displayName = tileTypes[displayTypeIndex]?.name ?? displayTypeIndex;
        console.log(`Peça selecionada: tipo ${clickedTile.type} [${displayName}] ${clickedTile.ico}`);

        // Se não houver peça selecionada, seleciona a peça clicada
        if (!this.selectedTile) {
            this.selectedTile = clickedTile;
            clickedTile.selected = true;
        } else {
            
            // Se clicar na mesma peça, desmarca
            if (this.selectedTile.x === x && this.selectedTile.y === y) {    
                this.selectedTile.selected = false;
                this.selectedTile = null;
                return;
            }

            // Verifica se é adjacente
            const dx = Math.abs(this.selectedTile.x - x);
            const dy = Math.abs(this.selectedTile.y - y);
            const isAdjacent = (dx === 1 && dy === 0) || (dx === 0 && dy === 1);

            if (isAdjacent) {
                // Notifica o jogo/tabuleiro para tentar a troca
                if (this.onTileSelect) {
                    this.onTileSelect(this.selectedTile, clickedTile);
                }
            }

            // Reseta a seleção anterior
            this.selectedTile.selected = false;
            this.selectedTile = null;
        }
    }
}