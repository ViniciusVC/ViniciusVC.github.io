// --- Estrutura da Árvore BSP ---
export class BSPNode {
    constructor(partitionLine) {
        this.partitionLine = partitionLine; // A linha que divide o espaço
        this.front = null;  // Lado "frente" da linha
        this.back = null;   // Lado "trás" da linha
        this.walls = [];    // Paredes contidas neste nó
    }
}
