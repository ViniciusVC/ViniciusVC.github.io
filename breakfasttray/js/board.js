/*
 arquivo: js/board.js
 Aqui você pode colocar o código JavaScript para a lógica do tabuleiro, 
 incluindo detecção de combinações, cascatas, geração de peças especiais e interação com obstáculos. 
*/

import { Tile } from './tile.js';

export class Board {
    
    // Inicializa o tabuleiro com largura, altura e número de tipos de peças
    constructor(width, height) {
        this.width = width; // Largura do tabuleiro (número de colunas)
        this.height = height; // Altura do tabuleiro (número de linhas)
        this.grid = []; // Matriz 2D representando o tabuleiro, onde cada célula contém uma instância de Tile ou null
        this.numTypes = 6; // Número de tipos diferentes de peças (cores ou formas) disponíveis no jogo
        this.allowedTypes = Array.from({ length: this.numTypes }, (_, index) => index);
    }

    // Define os tipos de peças permitidos para este tabuleiro.
    setAllowedTypes(tileTypes = []) {
        if (!Array.isArray(tileTypes) || tileTypes.length === 0) {
            this.allowedTypes = Array.from({ length: this.numTypes }, (_, index) => index);
            return;
        }

        const validTypes = tileTypes.filter(type => Number.isInteger(type) && type >= 0 && type < this.numTypes);
        this.allowedTypes = validTypes.length > 0
            ? Array.from(new Set(validTypes))
            : Array.from({ length: this.numTypes }, (_, index) => index);
    }

    // Inicializa o tabuleiro. 
    init() {
        this.createGrid();
    }

    // Criando a grade de peças e garantindo que não haja combinações iniciais.
    createGrid() {
        this.grid = [];
        for (let y = 0; y < this.height; y++) {
            this.grid[y] = [];
            for (let x = 0; x < this.width; x++) {
                let type;
                do {
                    const randomIndex = Math.floor(Math.random() * this.allowedTypes.length);
                    type = this.allowedTypes[randomIndex];
                } while (this.checkInitialMatch(x, y, type));

                const tile = new Tile(x, y, type);
                this.grid[y][x] = tile;
            }
        }
    }

    // Verifica se a posição inicial (x, y) com o tipo de peça fornecido cria uma combinação de 3 ou mais peças iguais.
    checkInitialMatch(x, y, type) {
        if (x >= 2 && this.grid[y][x - 1]?.type === type && this.grid[y][x - 2]?.type === type) {
            return true;
        }
        if (y >= 2 && this.grid[y - 1][x]?.type === type && this.grid[y - 2][x]?.type === type) {
            return true;
        }
        return false;
    }

    // Realiza a troca física de duas peças na matriz
    swapTiles(tile1, tile2) {
        const tempX = tile1.x;
        const tempY = tile1.y;

        // Atualiza referências na matriz
        this.grid[tile1.y][tile1.x] = tile2;
        this.grid[tile2.y][tile2.x] = tile1;

        // Atualiza coordenadas internas das peças
        tile1.x = tile2.x;
        tile1.y = tile2.y;
        tile2.x = tempX;
        tile2.y = tempY;
    }

    /*
    Detecção Completa de Combinações (3, 4, 5 em linha, T e L)
    Nesta etapa, aprimoraremos o algoritmo de detecção de combinações no board.js. Em vez de apenas identificar matches simples de 3 peças, o sistema agora classificará o formato exato da combinação (Match-3, Match-4 horizontal/vertical, Match-5 ou bombas especiais em formato de T e L), preparando o terreno para a criação de peças especiais nas próximas etapas.
    Verifica se existe alguma combinação (match) envolvendo uma dada posição ou o tabuleiro todo
    */
    checkMatches() {
        const matches = [];
        const grid = this.grid;
        const width = this.width;
        const height = this.height;

        // Matriz de marcação para evitar duplicatas na mesma verificação
        let visited = Array.from({ length: height }, () => Array(width).fill(false));

        // 1. Detectar linhas horizontais (3, 4 ou 5+)
        for (let y = 0; y < height; y++) {
            let x = 0;
            while (x < width) {
                let currentTile = grid[y][x];
                if (!currentTile) {
                    x++;
                    continue;
                }

                let matchLength = 1;
                while (x + matchLength < width && grid[y][x + matchLength] && grid[y][x + matchLength].type === currentTile.type) {
                    matchLength++;
                }

                if (matchLength >= 3) {
                    let matchedGroup = [];
                    for (let i = 0; i < matchLength; i++) {
                        matchedGroup.push(grid[y][x + i]);
                        visited[y][x + i] = true;
                    }
                    matches.push({ type: 'horizontal', tiles: matchedGroup, length: matchLength });
                }
                x += matchLength;
            }
        }

        // 2. Detectar linhas verticais (3, 4 ou 5+)
        for (let x = 0; x < width; x++) {
            let y = 0;
            while (y < height) {
                let currentTile = grid[y][x];
                if (!currentTile) {
                    y++;
                    continue;
                }

                let matchLength = 1;
                while (y + matchLength < height && grid[y + matchLength][x] && grid[y + matchLength][x].type === currentTile.type) {
                    matchLength++;
                }

                if (matchLength >= 3) {
                    let matchedGroup = [];
                    for (let i = 0; i < matchLength; i++) {
                        matchedGroup.push(grid[y + i][x]);
                    }
                    matches.push({ type: 'vertical', tiles: matchedGroup, length: matchLength });
                }
                y += matchLength;
            }
        }

        return this.classifyMatches(matches);
    }

    // Classifica combinações complexas (Cruzamentos T, L, Linhas de 4/5)
    classifyMatches(rawMatches) {
        // Achatamos todas as peças combinadas únicas para remover redundâncias básicas,
        // mas identificamos interseções (T e L)
        let tileMap = new Map();

        // Primeiro, mapeamos todas as peças envolvidas em matches e suas contagens horizontais/verticais
        rawMatches.forEach(match => {
            match.tiles.forEach(tile => {
                if (!tileMap.has(tile)) {
                    tileMap.set(tile, { tile, horizontalCount: 0, verticalCount: 0, groups: [] });
                }
                const entry = tileMap.get(tile);
                entry.groups.push(match);

                if (match.type === 'horizontal') {
                    entry.horizontalCount = match.length;
                }
                if (match.type === 'vertical') {
                    entry.verticalCount = match.length;
                }
            });
        });

        let processedMatches = [];
        let handledTiles = new Set();

        tileMap.forEach((entry, tile) => {
            if (handledTiles.has(tile)) return;

            // Verifica se forma T ou L (interseção de match horizontal e vertical)
            if (entry.horizontalCount >= 3 && entry.verticalCount >= 3) {
                let combinedTiles = [];
                entry.groups.forEach(g => {
                    g.tiles.forEach(t => {
                        combinedTiles.push(t);
                        handledTiles.add(t);
                    });
                });
                console.log(`Match T/L detectado envolvendo ${combinedTiles.length} peças. Gerar bomba de ouro. 🟡`);
                processedMatches.push({ pattern: 'gold_bomb', tiles: [...new Set(combinedTiles)] });
                return;
            }
        });

        // Processa os demais matches lineares que não foram absorvidos em T/L
        rawMatches.forEach(match => {
            let unhandledTiles = match.tiles.filter(t => !handledTiles.has(t));
            if (unhandledTiles.length >= 3) {
                unhandledTiles.forEach(t => handledTiles.add(t));
                
                let pattern = 'normal';
                if (match.length >= 5) {
                    console.log(`Match-${match.length} detectado em ${match.type} envolvendo ${unhandledTiles.length} peças. Gerar bomba especial.`);
                    pattern = 'color_bomb';
                } else if (match.length === 4) {
                    console.log(`Match-4 detectado em ${match.type} envolvendo ${unhandledTiles.length} peças.`);
                    // Em um match-4, a bomba deve ser perpendicular à direção do match.
                    pattern = match.type === 'horizontal' ? 'v_stripe' : 'h_stripe';
                }
                processedMatches.push({ pattern, tiles: unhandledTiles });
            }
        });

        return processedMatches;
    }

    // Tenta executar uma jogada de troca entre duas peças.
    async trySwap(tile1, tile2) {
        // Troca as peças
        this.swapTiles(tile1, tile2);

        // Verifica se gerou combinação
        const matches = this.checkMatches();

        if (matches.length > 0) {
            console.log("Movimento válido! Combinações encontradas:", matches.length);
            // Aqui as próximas etapas processarão a remoção e cascatas
            return true;
        } else {
            console.log("Movimento inválido. Revertendo troca.");
            // Reverte a troca caso não haja match
            this.swapTiles(tile1, tile2);
            return false;
        }
    }

    // Pisca as peças afetadas antes da remoção.
    async flashTilesBeforeRemoval(matches) {
        const tilesToFlash = new Set();

        (matches || []).forEach(match => {
            const tiles = match?.tiles || [];
            if (!tiles.length) return;

            tiles.forEach(tile => {
                if (!tile) return;
                if (tile.special === 'h_stripe') {
                    for (let x = 0; x < this.width; x++) {
                        const target = this.grid[tile.y]?.[x];
                        if (target) tilesToFlash.add(target);
                    }
                } else if (tile.special === 'v_stripe') {
                    for (let y = 0; y < this.height; y++) {
                        const target = this.grid[y]?.[tile.x];
                        if (target) tilesToFlash.add(target);
                    }
                } else {
                    tilesToFlash.add(tile);
                }
            });
        });

        const flashList = [...tilesToFlash];
        if (!flashList.length) return;

        for (let blink = 0; blink < 3; blink++) {
            flashList.forEach(tile => {
                tile.flashVisible = true;
                tile.flashColor = tile.special === 'h_stripe' || tile.special === 'v_stripe' ? 'red' : 'normal';
            });
            await new Promise(resolve => setTimeout(resolve, 120));

            flashList.forEach(tile => {
                tile.flashVisible = false;
                tile.flashColor = 'normal';
            });
            await new Promise(resolve => setTimeout(resolve, 120));
        }
    }

    // Remove as peças combinadas da matriz do tabuleiro
    removeMatches(processedMatches) {
        let removedTiles = [];
        let extraRemovalTiles = new Set();

        processedMatches.forEach(match => {
            if (!match?.tiles?.length) return;

            const hasSpecialTile = match.tiles.some(tile => tile?.special && tile.special !== 'normal');
            match.tiles.forEach(tile => {
                if (tile.special && tile.special !== 'normal') {
                    const effectTiles = this.triggerSpecialEffect(tile, match.tiles);
                    effectTiles.forEach(t => {
                        if (t) extraRemovalTiles.add(t);
                    });
                }
            });

            if (match.tiles.length > 3 && !hasSpecialTile) {
                this.createSpecialTile(match);
            }

            match.tiles.forEach((tile, index) => {
                const shouldPreserveLast = match.tiles.length > 3 && index === match.tiles.length - 1;
                if (shouldPreserveLast) return;

                if (this.grid[tile.y][tile.x] === tile) {
                    this.grid[tile.y][tile.x] = null;
                    removedTiles.push(tile);
                }
            });
        });

        extraRemovalTiles.forEach(tile => {
            if (!tile) return;
            if (removedTiles.includes(tile)) return;
            if (this.grid[tile.y][tile.x] === tile) {
                this.grid[tile.y][tile.x] = null;
                removedTiles.push(tile);
            }
        });

        return removedTiles;
    }

    // Aplica a gravidade fazendo as peças caírem para os espaços vazios e gerando novas no topo
    applyGravity() {
        let fallingAnimations = [];

        for (let x = 0; x < this.width; x++) {
            let emptySpaces = 0;

            // Percorre a coluna de baixo para cima
            for (let y = this.height - 1; y >= 0; y--) {
                if (this.grid[y][x] === null) {
                    emptySpaces++;
                } else if (emptySpaces > 0) {
                    const tile = this.grid[y][x];
                    const targetY = y + emptySpaces;

                    // Move a peça na matriz
                    this.grid[targetY][x] = tile;
                    this.grid[y][x] = null;

                    // Atualiza a coordenada interna e define posição visual inicial para animação de queda
                    tile.y = targetY;
                    tile.visualY = y; // Começa de cima para animar descendo
                    
                    fallingAnimations.push({ tile, targetY });
                }
            }

            // Preenche os espaços restantes no topo com novas peças
            for (let y = 0; y < emptySpaces; y++) {
                const randomIndex = Math.floor(Math.random() * this.allowedTypes.length);
                const newType = this.allowedTypes[randomIndex];
                // Cria a nova peça acima do tabuleiro para que ela caia suavemente
                const newTile = new Tile(x, y, newType);
                newTile.visualY = y - emptySpaces; // Inicia fora da tela acima
                newTile.alpha = 1;
                newTile.scale = 1;

                this.grid[y][x] = newTile;
                fallingAnimations.push({ tile: newTile, targetY: y });
            }
        }

        return fallingAnimations;
    }


    /*
    Sistema de Cascatas (Processamento Contínuo de Novas Combinações)
    Nesta etapa, implementaremos o ciclo completo de cascatas. Quando peças caem e preenchem o tabuleiro após uma remoção, o jogo deve verificar automaticamente se novas combinações foram formadas. Se houver, o processo de remoção e queda se repete em cadeia até que não restem mais combinações possíveis, criando o efeito de combo típico de jogos Match-3.
    Implementação da Cascata em /js/board.js
    Adicionaremos um método unificado para processar o ciclo de checagem, remoção e gravidade de forma assíncrona e recursiva (ou em loop controlado).
    Executa um ciclo completo de processamento de match, remoção e gravidade
    */

    async processCascade(onMatchProcessed, shouldContinue = () => true) {
        let totalMatchesFound = false;

        let matches = this.checkMatches();
        while (matches.length > 0 && shouldContinue()) {
            totalMatchesFound = true;

            // Pisca as peças afetadas antes da remoção.
            await this.flashTilesBeforeRemoval(matches);

            // Remove as peças combinadas e informa quantas foram eliminadas.
            const removedTiles = this.removeMatches(matches);
            const preservedSpecialTiles = matches.reduce((count, match) => {
                
                // Se não houver peças no match, retorna o contador atual
                if (!match?.tiles?.length) return count;

                const hasSpecialTile = match.tiles.some(tile => tile?.special && tile.special !== 'normal');
                const isComboThatCreatesSpecial = match.tiles.length > 3 && !hasSpecialTile;
                if (!isComboThatCreatesSpecial) return count;

                const preservedTile = match.tiles[match.tiles.length - 1];
                if (!preservedTile) return count;
                if (removedTiles.includes(preservedTile)) return count;

                return count + 1;
            }, 0);

            const totalRemovedInCycle = removedTiles.length + preservedSpecialTiles;
            if (onMatchProcessed) onMatchProcessed(matches, totalRemovedInCycle);
            if (!shouldContinue()) break;

            // Aguarda um instante para a animação visual de desaparecimento.
            await new Promise(resolve => setTimeout(resolve, 250));

            // Aplica a gravidade e gera novas peças.
            this.applyGravity();

            // Aguarda a queda das peças estabilizar.
            await new Promise(resolve => setTimeout(resolve, 300));

            // Verifica novamente se surgiram novas combinações (cascata).
            matches = this.checkMatches();
        }

        return totalMatchesFound;
    }

    /*
    (Geração e Ativação de Peças Especiais)
    Modificaremos o método de remoção ou processamento de matches para gerar peças especiais quando o jogador fizer combinações de 4 ou 5 peças, além de implementar o efeito de explosão dessas peças.
    */
    
    // Cria peças especiais com base no padrão match detectado
    createSpecialTile(match) {
        const { pattern, tiles } = match;
        if (!tiles?.length) return;

        const targetTile = tiles[tiles.length - 1];
        if (!targetTile) return;

        targetTile.special = 'normal';

        if (pattern === 'h_stripe') {
            targetTile.special = 'h_stripe';
        } else if (pattern === 'v_stripe') {
            targetTile.special = 'v_stripe';
        } else if (pattern === 'gold_bomb') {
            // T/L (gold_bomb) deve gerar bomba de cor (remove todas do mesmo tipo)
            targetTile.special = 'color_bomb';
            targetTile.colorType = targetTile.type;
        } else if (pattern === 'color_bomb') {
            // Match-5 (color_bomb) deve gerar bomba comum que explode 3x3
            targetTile.special = 'bomb';
        }

        if (targetTile.special !== 'normal') {
            targetTile.img = targetTile.img || null;
            targetTile.imgh = targetTile.imgh || null;
            targetTile.imgv = targetTile.imgv || null;
            targetTile.imggold = targetTile.imggold || null;
        }
    }

    // Expande os efeitos das peças especiais quando eliminadas
    triggerSpecialEffect(tile, allMatchesTiles) {
        let extraTilesToRemove = [];

        if (tile.special === 'h_stripe') {
            // Remove toda a linha horizontal
            for (let x = 0; x < this.width; x++) {
                const t = this.grid[tile.y][x];
                if (t) extraTilesToRemove.push(t);
            }

        } else if (tile.special === 'v_stripe') {
            // Remove toda a coluna vertical
            for (let y = 0; y < this.height; y++) {
                const t = this.grid[y][tile.x];
                if (t) extraTilesToRemove.push(t);
            }

        } else if (tile.special === 'bomb') {
            // Remove uma área 3x3 ao redor
            for (let y = Math.max(0, tile.y - 1); y <= Math.min(this.height - 1, tile.y + 1); y++) {
                for (let x = Math.max(0, tile.x - 1); x <= Math.min(this.width - 1, tile.x + 1); x++) {
                    const t = this.grid[y][x];
                    if (t) extraTilesToRemove.push(t);
                }
            }

        } else if (tile.special === 'color_bomb') {
            // Remove todas as peças do mesmo tipo da peça trocada ou da própria bomba dourada.
            const targetType = Number.isInteger(tile.colorType) ? tile.colorType : ((allMatchesTiles || []).find(t => t && Number.isInteger(t.type) && t.type >= 0)?.type ?? 0);
            for (let y = 0; y < this.height; y++) {
                for (let x = 0; x < this.width; x++) {
                    const t = this.grid[y][x];
                    if (t && t.type === targetType) {
                        extraTilesToRemove.push(t);
                    }
                }
            }
        }

        return extraTilesToRemove;
    }

    // Adicionaremos métodos para verificar e danificar obstáculos adjacentes quando peças forem eliminadas:
    // Aplica dano a obstáculos adjacentes às peças removidas
    damageAdjacentObstacles(removedTiles) {
        const directions = [
            { x: 0, y: -1 },
            { x: 0, y: 1 },
            { x: -1, y: 0 },
            { x: 1, y: 0 }
        ];

        let affectedTiles = new Set();

        removedTiles.forEach(rt => {
            directions.forEach(dir => {
                const nx = rt.x + dir.x;
                const ny = rt.y + dir.y;

                if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height) {
                    const neighbor = this.grid[ny][nx];
                    if (neighbor && neighbor.obstacle !== 'none' && !affectedTiles.has(neighbor)) {
                        affectedTiles.add(neighbor);
                        neighbor.obstacleHealth--;
                        
                        if (neighbor.obstacleHealth <= 0) {
                            neighbor.obstacle = 'none';
                            console.log(`Obstáculo destruído em (${nx}, ${ny})`);
                        }
                    }
                }
            });
        });
    }
}