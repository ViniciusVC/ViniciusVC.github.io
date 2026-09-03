/*
arquivo: ./js/renderer.js
Renderizador do Jogo.
- Responsável por desenhar o tabuleiro, peças e efeitos visuais.
- Atualiza a tela a cada frame para refletir o estado atual do jogo.
- Fornece destaque visual para peças selecionadas e especiais.
Renderização da grade e peças geométricas.
*/

export class Renderer {
    constructor(ctx, board) {
        this.ctx = ctx;
        this.board = board; 
        this.explosion = {
            active: false,
            image: null,
            startTime: 0,
            duration: 700,
            alpha: 0
        };

        // Calcula o tamanho de cada peça com base na largura do canvas e no número de colunas do tabuleiro.
        this.tileSize = this.ctx.canvas.width / board.width; 
        
        // Paleta de cores inspirada em café da manhã
        this.colors = [
            '#d4a373', // 0: Café / Tom amadeirado
            '#faedcd', // 1: Croissant / Massa
            '#e9edc9', // 2: Fruta / Verde claro
            '#fefae0', // 3: Leite / Bege claro
            '#ccd5ae', // 4: Recheado / Pistache
            '#dda15e'  // 5: Suco / Laranja suave
        ];
        this.imageCache = {};
    }

    getImage(fileName) {
        if (!fileName) return null;
        if (!this.imageCache[fileName]) {
            const img = new Image();
            img.src = `img/${fileName}`;
            this.imageCache[fileName] = img;
        }
        return this.imageCache[fileName];
    }

    getTileImage(tile) {
        if (!tile) return null;

        if (tile.special === 'h_stripe' && tile.imgh) {
            return this.getImage(tile.imgh);
        }

        if (tile.special === 'v_stripe' && tile.imgv) {
            return this.getImage(tile.imgv);
        }

        if (tile.special === 'color_bomb' && tile.imggold) {
            return this.getImage(tile.imggold);
        }

        if (tile.special === 'bomb') {
            return this.getImage('brigadeiro.png');
        }

        if (tile.special === 'normal' && tile.img) {
            return this.getImage(tile.img);
        }

        return null;
    }

    // Limpa o canvas antes de desenhar o próximo frame. 
    clear() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    }

    // Desenha o tabuleiro e as peças, 
    draw() {
        // Desenha a grade do tabuleiro, 
        // aplicando cores alternadas para um efeito visual agradável.
        this.drawBoardGrid();
        // Desenha as peças do tabuleiro, 
        // aplicando efeitos visuais e 
        // destaques para peças especiais ou selecionadas.
        this.drawTiles();
        this.drawExplosion();
    }

    // Desenha a grade do tabuleiro, 
    // aplicando cores alternadas para um efeito visual agradável.
    drawBoardGrid() {
        const { width, height } = this.board;
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                // Toalha de mesa chadrez, vermelho e branco.
                let cor1 = "#" + (99-y*5) + "2005";
                let cor2 = "#" + (99-y*5) + (99-y*5) + (88-y*5);
                //this.ctx.fillStyle = (x + y) % 2 === 0 ? '#2b211d' : '#231b18';
                this.ctx.fillStyle = (x + y) % 2 === 0 ? cor1 : cor2;
                this.ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
                
                /*
                // Contorno da célula
                this.ctx.strokeStyle = '#ffffff'; // '#352a25';
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
                */
            }
        }
    }

    triggerExplosion(duration = 700) {
        this.explosion = {
            active: true,
            image: this.getImage('explosao_e_cafe.png'),
            startTime: performance.now(),
            duration,
            alpha: 1
        };
    }

    updateExplosion() {
        if (!this.explosion.active) return;

        const elapsed = performance.now() - this.explosion.startTime;
        const progress = Math.min(1, elapsed / this.explosion.duration);
        this.explosion.alpha = Math.max(0, 1 - progress * 1.15);

        if (progress >= 1) {
            this.explosion.active = false;
        }
    }

    drawExplosion() {
        if (!this.explosion.active || !this.explosion.image) return;

        const image = this.explosion.image;
        if (!image || !image.complete || image.naturalWidth === 0) return;

        this.ctx.save();
        this.ctx.globalAlpha = this.explosion.alpha;
        this.ctx.drawImage(image, 0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.ctx.restore();
    }

    // Desenha as peças do tabuleiro, 
    // aplicando efeitos visuais e 
    // destaques para peças especiais ou selecionadas.
    drawTiles() {
        const { width, height } = this.board;
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {

                // Obtém a peça na posição (x, y) do tabuleiro.
                const tile = this.board.grid[y]?.[x];
                if (!tile) continue;

                const posX = tile.visualX * this.tileSize;
                const posY = tile.visualY * this.tileSize;
               

                this.ctx.save();
                // Aplica transparência e escala para animações de peças (ex: desaparecimento ou surgimento)
                this.ctx.globalAlpha = tile.alpha;
                
                // Aplica escala visual para animações (ex: desaparecimento ou surgimento)
                const cx = posX + this.tileSize / 2;
                const cy = posY + this.tileSize / 2;
                
                this.ctx.translate(cx, cy);
                this.ctx.scale(tile.scale, tile.scale);
                this.ctx.translate(-cx, -cy);

                const padding = 6;
                const size = this.tileSize - (padding * 2);

                if (tile.flashVisible) {
                    this.ctx.fillStyle = tile.flashColor === 'red'
                        ? 'rgba(255, 50, 50, 0.9)'
                        : 'rgba(255, 248, 196, 0.9)';
                    this.roundRect(posX + padding - 2, posY + padding - 2, size + 4, size + 4, 10);
                    this.ctx.fill();
                }

                const image = this.getTileImage(tile);

                if (image && image.complete && image.naturalWidth > 0) {
                    this.ctx.drawImage(image, posX + padding, posY + padding, size, size);
                } else {
                    this.ctx.fillStyle = this.colors[tile.type % this.colors.length];

                    if (tile.type === 0) {
                        this.ctx.beginPath();
                        this.ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
                        this.ctx.fill();
                    } else if (tile.type === 1) {
                        this.roundRect(posX + padding, posY + padding, size, size, 8);
                        this.ctx.fill();
                    } else if (tile.type === 2) {
                        this.ctx.beginPath();
                        this.ctx.moveTo(cx, posY + padding);
                        this.ctx.lineTo(posX + padding + size, posY + padding + size);
                        this.ctx.lineTo(posX + padding, posY + padding + size);
                        this.ctx.closePath();
                        this.ctx.fill();
                    } else {
                        this.ctx.beginPath();
                        this.ctx.moveTo(cx, posY + padding);
                        this.ctx.lineTo(posX + padding + size, cy);
                        this.ctx.lineTo(cx, posY + padding + size);
                        this.ctx.lineTo(posX + padding, cy);
                        this.ctx.closePath();
                        this.ctx.fill();
                    }
                }

                // Desenho de Obstáculo (se houver)
                if (tile.obstacle === 'ice') {
                    this.ctx.fillStyle = 'rgba(135, 206, 250, 0.4)';
                    this.roundRect(posX + padding, posY + padding, size, size, 6);
                    this.ctx.fill();
                    this.ctx.strokeStyle = '#ffffff';
                    this.ctx.lineWidth = 2;
                    this.ctx.stroke();
                } else if (tile.obstacle === 'box') {
                    this.ctx.fillStyle = 'rgba(139, 69, 19, 0.7)';
                    this.roundRect(posX + padding, posY + padding, size, size, 4);
                    this.ctx.fill();
                    this.ctx.strokeStyle = '#5c4033';
                    this.ctx.lineWidth = 2;
                    this.ctx.stroke();
                }


                /* 
                Destaque se estiver selecionada
                Em vez de um contorno amarelo na peça, o destaque passa a
                seguir o contorno visual da célula do tabuleiro.
                */
                if (tile.selected) {
                    this.ctx.strokeStyle = '#ffff00';
                    this.ctx.lineWidth = 3;
                    this.ctx.strokeRect(
                        posX + padding,
                        posY + padding,
                        size,
                        size
                    );
                }

                this.ctx.restore();

            }
        }
    }

    roundRect(x, y, width, height, radius) {
        this.ctx.beginPath();
        this.ctx.moveTo(x + radius, y);
        this.ctx.lineTo(x + width - radius, y);
        this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.ctx.lineTo(x + width, y + height - radius);
        this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.ctx.lineTo(x + radius, y + height);
        this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.ctx.lineTo(x, y + radius);
        this.ctx.quadraticCurveTo(x, y, x + radius, y);
        this.ctx.closePath();
    }
}