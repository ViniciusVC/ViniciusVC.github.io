
/*
Arquivo: /js/ui.js
Interface do Usuário (UI) para o jogo Breakfast Tray (ui.js)
Permite que os jogadores vejam informações importantes como pontuação, movimentos restantes e nível atual. 
Também adicionaremos botões para reiniciar o jogo, embaralhar o tabuleiro e pausar o jogo.
A UI será atualizada dinamicamente com base no estado do jogo.
*/

export class UI {

    // Construtor da classe UI, recebe uma referência ao objeto do jogo para acessar informações como pontuação, movimentos e nível.
    constructor(game) {
        this.game = game;
        
        // Elementos do DOM
        this.scoreDisplay = document.getElementById('score-display');
        this.piecesRemovedDisplay = document.getElementById('pieces-removed-display');
        this.movesDisplay = document.getElementById('moves-display');
        this.levelDisplay = document.getElementById('level-display');
        this.timeDisplay = document.getElementById('time-display');
        this.restartBtn = document.getElementById('restart-btn');
        this.shuffleBtn = document.getElementById('shuffle-btn');
        this.pauseBtn = document.getElementById('pause-btn');
        this.soundBtn = document.getElementById('sound-btn');
        this.quitBtn = document.getElementById('quit-btn');

        this.bindEvents();
    }

    // Vincula eventos aos botões da interface do usuário
    bindEvents() {

        // botão de reiníar
        this.restartBtn.addEventListener('click', () => {
            if (this.game && typeof this.game.restart === 'function') {
                this.game.restart();
            }
        });

        // botão de embaralhar
        this.shuffleBtn.addEventListener('click', () => {
            if (this.game && typeof this.game.shuffleBoard === 'function') {
                this.game.shuffleBoard();
            }
        });

        // botão de pausar
        this.pauseBtn.addEventListener('click', () => {
            if (this.game && typeof this.game.togglePause === 'function') {
                this.game.togglePause();
            }
        });

        // botão de som
        this.soundBtn.addEventListener('click', () => {
            if (this.game && typeof this.game.toggleSound === 'function') {
                this.game.toggleSound();
            }
        });

        // botão de desistir
        if (this.quitBtn) {
            this.quitBtn.addEventListener('click', () => {
                if (this.game && typeof this.game.quitToSelection === 'function') {
                    this.game.quitToSelection();
                }
            });
        }
    }

    // Atualiza os elementos da interface com as informações atuais do jogo
    updateStats(score, moves, level, piecesRemoved = 0) {
        if (this.scoreDisplay) this.scoreDisplay.textContent = `Pontos: ${score}`;
        if (this.piecesRemovedDisplay) this.piecesRemovedDisplay.textContent = `Eliminadas: ${piecesRemoved}`;
        if (this.movesDisplay) this.movesDisplay.textContent = `Movimentos: ${moves}`;
        if (this.levelDisplay) this.levelDisplay.textContent = `Nível: ${level}`;
    }

    updateTime(seconds) {
        if (!this.timeDisplay) return;
        const timeLeft = Math.max(0, Math.ceil(seconds));
        this.timeDisplay.textContent = `Tempo: ${timeLeft}`;
    }
}