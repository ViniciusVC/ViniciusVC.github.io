/*
arquivo: ./js/effects.js
Gerenciador de Efeitos e Pontuação
- Sistema de Pontuação
- Combos
- Multiplicadores
cálculo de pontuação (lógica de pontuação) para recompensar jogadas complexas, combos em cascata e quantidade de peças eliminadas, aplicando multiplicadores progressivos à medida que a cascata avança.
Para isolar a lógica de cálculo de pontos, bônus de combos 
e mensagens flutuantes na tela para exibir bônus visuais.
*/

export class EffectsManager {
    
    // Inicializa o gerenciador de efeitos, incluindo a lista de textos flutuantes.
    constructor() {
        this.floatingTexts = [];
    }

    // Calcula os pontos obtidos com base no tamanho do match e no multiplicador de combo.
    calculateScore(matchLength, comboCount, isSpecial = false) {
        let basePoints = matchLength * 10;
        if (matchLength === 4) basePoints = 60;
        if (matchLength >= 5) basePoints = 120;
        if (isSpecial) basePoints *= 2;

        const multiplier = Math.min(comboCount, 5); // Multiplicador máximo de 5x
        return basePoints * multiplier;
    }

    // Adiciona um texto flutuante na tela, que se move para cima e desaparece gradualmente.
    addFloatingText(text, x, y) {
        this.floatingTexts.push({
            text,
            x,
            y,
            alpha: 1,
            life: 1.0 // Duração em segundos
        });
    }

    // Atualiza a posição e a opacidade dos textos flutuantes, removendo-os quando sua vida expira.
    update(deltaTime) {
        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            const ft = this.floatingTexts[i];
            ft.y -= 20 * deltaTime; // Move para cima
            ft.alpha -= deltaTime;  // Desaparece gradualmente
            if (ft.alpha <= 0 || ft.life <= 0) {
                this.floatingTexts.splice(i, 1);
            }
        }
    }
}