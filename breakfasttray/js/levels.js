/*
arquivo: ./js/levels.js
Gerenciador de Fases.
------------------------------------------
Cada fase(nível) possui:
 - level : Número da fase.
 - targetScore : Pontuação alvo para vencer a fase.
 - maxTime : Tempo máximo permitido.
 - maxMoves : Número máximo de movimentos permitidos.
 - tiletypes : Tipos de peças disponíveis para este nível. 
 - objective: Descrição do objetivo da fase.
*/

// lista de fases.
export const LEVELS_CONFIG = [
    {
        level: 1,
        targettiles: 30,
        targetScore: 350,
        maxTime: 60,
        maxMoves: 100,
        tiletypes : [0, 1, 2], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 2,
        targettiles: 35,
        targetScore: 400,
        maxTime: 30,
        maxMoves: 22,
        tiletypes : [0, 1, 2, 3 ], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_2.png"
    },
    {
        level: 3,
        targettiles: 40,
        targetScore: 450,
        maxTime: 30,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_3.png"
    },
    {
        level: 4,
        targettiles: 50,
        targetScore: 550,
        maxTime: 30,
        maxMoves: 10,
        tiletypes : [0, 1, 2, 3, 4, 5], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_4.png"
    },
    {
        level: 5,
        targettiles: 60,
        targetScore: 650,
        maxTime: 40,
        maxMoves: 8,
        tiletypes : [0, 1, 2, 3, 4, 5, 6], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 200 pontos',
        icolevel: "./img/cafeterias_5.png"
    },
    {
        level: 6,
        targettiles: 70,
        targetScore: 750,
        maxTime: 25,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3 ], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_6.png"
    },
    {
        level: 7,
        targettiles: 80,
        targetScore: 850,
        maxTime: 40,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 8,
        targettiles: 80,
        targetScore: 850,
        maxTime: 40,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4, 6], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_2.png"
    },
    {
        level: 9,
        targettiles: 30,
        targetScore: 350,
        maxTime: 40,
        maxMoves: 25,
        tiletypes : [0, 1, 2], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_3.png"
    },
    {
        level: 10,
        targettiles: 30,
        targetScore: 350,
        maxTime: 35,
        maxMoves: 22,
        tiletypes : [0, 1, 2, 3 ], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_4.png"
    },
    {
        level: 11,
        targettiles: 60,
        targetScore: 650,
        maxTime: 35,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_5.png"
    },
    {
        level: 12,
        targettiles: 70,
        targetScore: 750,
        maxTime: 35,
        maxMoves: 10,
        tiletypes : [0, 1, 2, 3, 4, 5], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_6.png"
    },
    {
        level: 13,
        targettiles: 80,
        targetScore: 850,
        maxTime: 40,
        maxMoves: 8,
        tiletypes : [0, 1, 2, 3, 4, 5, 6], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 200 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 14,
        targettiles: 90,
        targetScore: 950,
        maxTime: 40,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3 ], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_2.png"
    },
    {
        level: 15,
        targettiles: 100,
        targetScore: 1050,
        maxTime: 50,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 16,
        targettiles: 110,
        targetScore: 1150,
        maxTime: 50,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4, 6], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 17,
        targettiles: 130,
        targetScore: 1350,
        maxTime: 40,
        maxMoves: 25,
        tiletypes : [0, 1, 2], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_3.png"
    },
    {
        level: 18,
        targettiles: 130,
        targetScore: 1350,
        maxTime: 35,
        maxMoves: 22,
        tiletypes : [0, 1, 2, 3 ], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_4.png"
    },
    {
        level: 18,
        targettiles: 160,
        targetScore: 1650,
        maxTime: 35,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_5.png"
    },
    {
        level: 19,
        targettiles: 170,
        targetScore: 1750,
        maxTime: 35,
        maxMoves: 10,
        tiletypes : [0, 1, 2, 3, 4, 5], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_6.png"
    },
    {
        level: 20,
        targettiles: 180,
        targetScore: 1850,
        maxTime: 40,
        maxMoves: 8,
        tiletypes : [0, 1, 2, 3, 4, 5, 6], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 200 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 21,
        targettiles: 190,
        targetScore: 1950,
        maxTime: 40,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3 ], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 100 pontos',
        icolevel: "./img/cafeterias_2.png"
    },
    {
        level: 22,
        targettiles: 200,
        targetScore: 2050,
        maxTime: 50,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
    {
        level: 23,
        targettiles: 210,
        targetScore: 2150,
        maxTime: 50,
        maxMoves: 20,
        tiletypes : [0, 1, 2, 3, 4, 6], // Tipos de peças disponíveis para este nível
        objective: 'alcançar 150 pontos',
        icolevel: "./img/cafeterias_1.png"
    },
];

// Gerenciador de fase (ou Gerenciador de níveis). 
export class LevelManager {
    constructor() {
        this.currentLevelIndex = 0;
    }

    // Retorna os dados da fase atual.
    getCurrentLevelData() {
        return LEVELS_CONFIG[this.currentLevelIndex] || LEVELS_CONFIG[LEVELS_CONFIG.length - 1];
    }

    // Avança para a próxima fase, se houver.
    nextLevel() {
        if (this.currentLevelIndex < LEVELS_CONFIG.length - 1) {
            this.currentLevelIndex++;
            return true;
        }
        return false;
    }

    // Voltar a fase inicial. 
    reset() {
        this.currentLevelIndex = 0;
    }

    // Retorna a quantidade total de fases disponíveis.
    getLevelCount() {
        return LEVELS_CONFIG.length;
    }
}