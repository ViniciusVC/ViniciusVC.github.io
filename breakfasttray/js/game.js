/*
 arquivo: ./js/game.js
 Ponto de entrada do jogo e controlador principal do loop.
*/


import { Board } from './board.js';
import { Renderer } from './renderer.js';
import { InputHandler } from './input.js';
import { UI } from './ui.js';
import { EffectsManager } from './effects.js';
import { LevelManager, LEVELS_CONFIG } from './levels.js';
import { AudioManager } from './audio.js';

class Game {

    // Inicializa o jogo, configurando o canvas, o tabuleiro, o gerenciador de níveis, a interface do usuário, os efeitos e o áudio.
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvasContainer = document.getElementById('canvas-container');
        
        this.levelManager = new LevelManager();
        this.board = new Board(8, 8);
        this.timeRemaining = 0;
        this.piecesRemoved = 0;
        this.isLevelFinished = false;
        this.loadLevelSettings();

        this.renderer = new Renderer(this.ctx, this.board);
        this.ui = new UI(this); // Cria a interface do usuário, passando a instância do jogo para permitir interações com o jogo
        this.effects = new EffectsManager(); // Cria o gerenciador de efeitos visuais para animações e transições
        this.audio = new AudioManager(); // Cria o gerenciador de áudio para sons do jogo

        // Configura o manipulador de entrada, passando o canvas, o tabuleiro e uma função de callback para lidar com a troca de peças.
        this.inputHandler = new InputHandler(this.canvas, this.board, async (tile1, tile2) => {
            if (this.isPaused || this.moves <= 0 || this.isLevelFinished) return;

            this.audio.playSwapSound();
            this.board.swapTiles(tile1, tile2);
            let matches = this.board.checkMatches();

            if (matches.length > 0) {
                this.moves--;
                this.ui.updateStats(this.score, this.moves, this.level, this.piecesRemoved);
                this.audio.playMatchSound();

                let comboCount = 0;
                await this.board.processCascade((foundMatches, removedCount = 0) => {
                    comboCount++;
                    let matchScore = 0;
                    
                    foundMatches.forEach(m => {
                        matchScore += this.effects.calculateScore(m.tiles.length, comboCount);
                    });

                    this.score += matchScore;
                    this.piecesRemoved += removedCount;

                    if (removedCount > 5) {
                        this.renderer.triggerExplosion(700);
                    }

                    this.ui.updateStats(this.score, this.moves, this.level, this.piecesRemoved);
                    this.audio.playCascadeSound();
                    this.checkWinCondition();
                }, () => !this.isLevelFinished);

                this.checkGameOverCondition();
            } else {
                this.board.swapTiles(tile1, tile2);
            }
        }, () => this.canInteractWithBoard());
        
        this.lastTime = 0;
        this.isRunning = true;
        this.isModalVisible = false;
        this.previousPausedState = false;
        this.modal = document.getElementById('game-modal');
        this.modalText = document.getElementById('game-modal-text');
        this.modalImage = document.getElementById('game-modal-image');
        this.modalOkBtn = document.getElementById('game-modal-ok');

        if (this.modalOkBtn) {
            this.modalOkBtn.addEventListener('click', () => {
                this.hideModal();
            });
        }

        this.bindScreenNavigation();
    }

    bindScreenNavigation() {
        const screens = {
            initial: document.getElementById('initial-screen'),
            info: document.getElementById('info-screen'),
            help: document.getElementById('help-screen'),
            levelSelection: document.getElementById('level-selection')
        };

        const showScreen = (screenName) => {
            Object.entries(screens).forEach(([key, element]) => {
                if (!element) return;
                element.style.display = key === screenName ? 'flex' : 'none';
            });

            const gamePlay = document.getElementById('game-play');
            if (gamePlay) {
                gamePlay.style.display = 'none';
            }
        };

        const playBtn = document.getElementById('play-btn');
        const helpBtn = document.getElementById('help-btn');
        const infoBtn = document.getElementById('info-btn');
        const infoBackBtn = document.getElementById('info-back-btn');
        const helpBackBtn = document.getElementById('help-back-btn');
        const levelBackBtn = document.getElementById('level-back-btn');

        if (playBtn) {
            playBtn.addEventListener('click', () => showScreen('levelSelection'));
        }

        if (helpBtn) {
            helpBtn.addEventListener('click', () => showScreen('help'));
        }

        if (infoBtn) {
            infoBtn.addEventListener('click', () => showScreen('info'));
        }

        if (infoBackBtn) {
            infoBackBtn.addEventListener('click', () => showScreen('initial'));
        }

        if (helpBackBtn) {
            helpBackBtn.addEventListener('click', () => showScreen('initial'));
        }

        if (levelBackBtn) {
            levelBackBtn.addEventListener('click', () => showScreen('initial'));
        }
    }

    // Carrega as configurações do nível atual, 
    // incluindo o número de movimentos, 
    // a pontuação alvo e o nível.
    loadLevelSettings() {
        const levelData = this.levelManager.getCurrentLevelData();
        this.level = levelData.level;
        this.moves = levelData.maxMoves;
        this.targetScore = levelData.targetScore;
        this.targetTiles = Number(levelData.targettiles) || 0;
        this.score = 0;
        this.piecesRemoved = 0;
        this.isPaused = false;
        this.isLevelFinished = false;
        this.timeRemaining = Number.isFinite(levelData.maxTime) ? levelData.maxTime : 0;

        if (this.board) {
            this.board.setAllowedTypes(levelData.tiletypes);
        }

        this.updateCanvasContainerState();
        this.updateTimeDisplay();
    }

    // Inicia o jogo, 
    // inicializando o tabuleiro, 
    // atualizando a interface do usuário e
    // iniciando o loop principal.
    init(levelNumber = null) {
        if (levelNumber !== null) {
            this.setLevel(levelNumber);
        }

        this.showGameScreen();
        console.log(`Iniciando Nível ${this.level} - Alvo: ${this.targetScore} pontos`);
        this.board.init();
        this.ui.updateStats(this.score, this.moves, this.level, this.piecesRemoved);

        if (!this.loopStarted) {
            this.startLoop();
            this.loopStarted = true;
        }
    }

    setLevel(levelNumber) {
        const normalizedLevel = Math.max(1, Math.min(levelNumber, this.levelManager.getLevelCount()));
        const levelIndex = normalizedLevel - 1;
        this.levelManager.currentLevelIndex = levelIndex;
        this.loadLevelSettings();
    }

    showGameScreen() {
        const levelSelection = document.getElementById('level-selection');
        const gamePlay = document.getElementById('game-play');

        if (levelSelection) {
            levelSelection.style.display = 'none';
        }

        if (gamePlay) {
            gamePlay.style.display = 'block';
        }
    }

    // Reinicia o jogo, 
    // recarregando as configurações do nível, 
    // reinicializando o tabuleiro e 
    // atualizando a interface do usuário.
    restart() {
        this.isLevelFinished = false;
        this.loadLevelSettings();
        this.board.init();
        this.piecesRemoved = 0;
        this.ui.updateStats(this.score, this.moves, this.level, this.piecesRemoved);
    }

    updateTimer(deltaTime) {
        if (this.isPaused || this.isLevelFinished || this.timeRemaining <= 0) return;

        this.timeRemaining -= deltaTime;
        this.updateCanvasContainerState();
        this.updateTimeDisplay();

        if (this.timeRemaining <= 0) {
            this.timeRemaining = 0;
            this.updateCanvasContainerState();
            this.handleTimeExpired();
        }
    }

    updateCanvasContainerState() {
        if (!this.canvasContainer) return;

        const warningColor = this.timeRemaining <= 5 ? '#ff0000' : '#c3b971';
        this.canvasContainer.style.borderColor = warningColor;
    }

    handleTimeExpired() {
        this.showModal('Tempo esgotado! Tente novamente.', './img/rosto_triste.png', () => {
            this.restart();
        });
    }

    showModal(message, imageSrc = null, onConfirm = null) {
        if (!this.modal || !this.modalText) return;

        if (typeof imageSrc === 'function') {
            onConfirm = imageSrc;
            imageSrc = null;
        }

        this.previousPausedState = this.isPaused;
        this.isPaused = true;
        this.isModalVisible = true;
        this.modalText.textContent = message;

        if (this.modalImage) {
            if (imageSrc) {
                this.modalImage.src = imageSrc;
                this.modalImage.alt = message;
                this.modalImage.hidden = false;
            } else {
                this.modalImage.removeAttribute('src');
                this.modalImage.alt = '';
                this.modalImage.hidden = true;
            }
        }

        this.modal.classList.remove('hidden');
        this.modalOkCallback = typeof onConfirm === 'function' ? onConfirm : null;
    }

    hideModal() {
        if (!this.modal) return;

        this.modal.classList.add('hidden');
        this.isModalVisible = false;
        this.isPaused = this.previousPausedState;

        if (this.modalOkCallback) {
            const callback = this.modalOkCallback;
            this.modalOkCallback = null;
            callback();
        }
    }

    updateTimeDisplay() {
        if (this.ui && typeof this.ui.updateTime === 'function') {
            this.ui.updateTime(this.timeRemaining);
        }
    }

    // Verifica se o jogador atingiu o total de peças eliminadas para vencer o nível.
    checkWinCondition() {
        if (this.isLevelFinished || this.piecesRemoved < this.targetTiles) return;

        this.isLevelFinished = true;
        const currentLevel = LEVELS_CONFIG.find((level) => Number(level.level) === Number(this.level));
        const completedImage = currentLevel?.icolevel || DEFAULT_LEVEL_IMAGE;
        updateLevelGalleryImage(this.level, completedImage);

        this.audio.playWinSound();
        let winMensagem = `Parabéns! Você completou o Nível ${this.level}!`; 
        let winImagemn = './img/medalha_do_cafe_01.png';
        if (this.score >= this.targetScore) {
            winMensagem = `INCRIVEL! Pontuação perfeita! Nível ${this.level} completo!`;
            winImagemn = './img/medalha_do_cafe_01.png';
        }
        //`Nível ${this.level} concluído! Total: ${this.piecesRemoved}/${this.targetTiles}`
        this.showModal(winMensagem, winImagemn, () => {
            const levelSelection = document.getElementById('level-selection');
            const gamePlay = document.getElementById('game-play');

            if (gamePlay) {
                gamePlay.style.display = 'none';
            }
            if (levelSelection) {
                levelSelection.style.display = 'block';
            }
        });
    }

    // Verifica se o jogador ficou sem movimentos 
    // e não atingiu o total de peças necessárias, 
    // indicando que o jogo acabou.
    checkGameOverCondition() {
        if (this.moves <= 0 && this.piecesRemoved < this.targetTiles) {
            this.showModal('Movimentos esgotados! Tente novamente.', './img/rosto_triste.png', () => {
                this.restart();
            });
        }
    }

    // Embaralha o tabuleiro, reinicializando-o.
    shuffleBoard() {
        this.board.init();
    }

    // Alterna o estado de pausa do jogo.
    togglePause() {
        this.isPaused = !this.isPaused;
    }

    toggleSound() {
        const isSoundEnabled = this.audio.toggleMute();
        this.showModal(
            `Áudio ${isSoundEnabled ? 'ativado' : 'desativado'}`,
            './img/ico_som.png'
        );
    }

    quitToSelection() {
        const levelSelection = document.getElementById('level-selection');
        const gamePlay = document.getElementById('game-play');

        if (levelSelection) {
            levelSelection.style.display = 'block';
        }
        if (gamePlay) {
            gamePlay.style.display = 'none';
        }

        this.isPaused = true;
    }

    canInteractWithBoard() {
        const gamePlay = document.getElementById('game-play');
        const isGamePlayVisible = gamePlay && gamePlay.style.display !== 'none';
        return !this.isPaused && !this.isModalVisible && isGamePlayVisible;
    }

    // Inicia o loop principal do jogo,
    // atualizando o estado do jogo e renderizando a tela a cada frame.
    startLoop() {
        const loop = (timestamp) => {
            if (!this.lastTime) this.lastTime = timestamp;
            const deltaTime = (timestamp - this.lastTime) / 1000;
            this.lastTime = timestamp;

            if (this.canInteractWithBoard()) {
                this.update(deltaTime);
            }
            this.render();

            if (this.isRunning) {
                requestAnimationFrame(loop);
            }
        };
        requestAnimationFrame(loop);
    }

    // Atualiza a posição visual das peças.
    update(deltaTime) {
        this.updateTimer(deltaTime);

        const speed = 15 * deltaTime;
        for (let y = 0; y < this.board.height; y++) {
            for (let x = 0; x < this.board.width; x++) {
                const tile = this.board.grid[y][x];
                if (tile) {
                    if (tile.visualX < tile.x) tile.visualX = Math.min(tile.x, tile.visualX + speed);
                    if (tile.visualX > tile.x) tile.visualX = Math.max(tile.x, tile.visualX - speed);
                    if (tile.visualY < tile.y) tile.visualY = Math.min(tile.y, tile.visualY + speed);
                    if (tile.visualY > tile.y) tile.visualY = Math.max(tile.y, tile.visualY - speed);
                }
            }
        }
        this.effects.update(deltaTime);
        this.renderer.updateExplosion();
    }

    // Renderiza o tabuleiro e os efeitos visuais na tela.
    render() {
        this.renderer.clear();
        this.renderer.draw();
    }
}

const DEFAULT_LEVEL_IMAGE = './img/cafeterias_0.png';

const updateLevelGalleryImage = (levelNumber, imageSrc = DEFAULT_LEVEL_IMAGE) => {
    const gallery = document.getElementById('level-gallery');
    if (!gallery) return;

    const card = gallery.querySelector(`[data-level="${Number(levelNumber)}"]`);
    if (!card) return;

    const cardImage = card.querySelector('img');
    if (!cardImage) return;

    cardImage.src = imageSrc || DEFAULT_LEVEL_IMAGE;
    cardImage.alt = `Fase ${levelNumber}`;
};

const buildLevelGallery = () => {
    const gallery = document.getElementById('level-gallery');
    if (!gallery || !Array.isArray(LEVELS_CONFIG)) return;

    gallery.innerHTML = '';

    LEVELS_CONFIG.forEach((levelData) => {
        const item = document.createElement('div');
        item.className = 'item';
        item.dataset.level = String(levelData.level);
        item.setAttribute('role', 'button');
        item.tabIndex = 0;
        item.innerHTML = `
            <img src="${DEFAULT_LEVEL_IMAGE}" alt="Fase ${levelData.level}" />
            Fase ${levelData.level}
        `;

        const levelNumber = Number(levelData.level);
        item.addEventListener('click', () => window.startLevel(levelNumber));
        item.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                window.startLevel(levelNumber);
            }
        });

        gallery.appendChild(item);
    });
};

// Inicializa o jogo quando o DOM estiver totalmente carregado.
window.addEventListener('DOMContentLoaded', () => {
    buildLevelGallery();
    window.gameInstance = new Game();
});

window.startLevel = (levelNumber = 1) => {
    if (!window.gameInstance) {
        window.gameInstance = new Game();
    }

    const levelSelection = document.getElementById('level-selection');
    const gamePlay = document.getElementById('game-play');

    if (levelSelection) {
        levelSelection.style.display = 'none';
    }
    if (gamePlay) {
        gamePlay.style.display = 'block';
    }

    window.gameInstance.init(levelNumber);
};