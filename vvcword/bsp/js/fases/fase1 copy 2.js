// Arquivo fase1.js
export function fase_modelo1(Line, BSPNode) {
    // 1. Definição dos Setores (Alturas)
    const sectors = [
        { floor: 0,  ceil: 80 }, // Chão no nível 0, Teto no 80 (Altura total = 80)
        { floor: 20, ceil: 100 }, // Chão no nível 20, Teto no 100 (Altura total = 80, mas elevada) Sala verde um pouco mais alta
        { floor: 10,  ceil: 80 }
    ];

    // Criação das Paredes baseadas no JSON

    // Sala menor
    const salaRedWalls = [
        new Line(316, 186, 203, 187, "red", 3, sectors[0]),
        new Line(203, 187, 203, 278, "red", 3, sectors[0]),
        new Line(203, 278, 316, 281, "red", 3, sectors[0]),       
        new Line(316, 203, 316, 186, "red", 1, sectors[0]), //paredes ao lado do portal
        new Line(316, 281, 316, 259, "red", 1, sectors[0]), //paredes ao lado do portal
        new Line(316, 281, 316, 203, "red", 3, sectors[0], true, sectors[2]) // Portal da sala menor para o corredor
    ];

    // Sala maior
    const salaGreenWalls = [
        new Line(394, 134, 535, 133, "green", 9, sectors[1]),
        new Line(536, 131, 602, 233, "green", 9, sectors[1]),
        new Line(395, 336, 602, 233, "green", 10, sectors[1]), // unica parede que aparece
        new Line(395, 264, 395, 336, "green", 10, sectors[1]), // parede lateral a porta
        new Line(395, 134, 395, 203, "green", 1, sectors[1]), // parede lateral a porta
        //new Line(395, 203, 395, 264, "green", 10, sectors[1],true), // Portal sala maior para o corredor.
        new Line(395, 203, 395, 264, "green", 1, sectors[1], true, sectors[2]), // Portal para o corredor.
    ];

    // Corredor
    const salaBlueWalls = [
        new Line(395, 264, 320, 264, "blue", 10, sectors[2]),
        new Line(316, 203, 393, 204, "blue", 10, sectors[2]),

        //new Line(316, 281, 316, 203, "blue", -1, sectors[2],true), // Portal da sala menor para o corredor.
        new Line(316, 281, 316, 203, "blue", 10, sectors[2], true, sectors[0]), // Portal da sala menor.

        //new Line(395, 203, 395, 264, "blue", -1, sectors[2],true),// Portal para a sala grande para o corredor.
        new Line(395, 203, 395, 264, "blue", 10, sectors[2], true, sectors[1]),// Portal para a sala grande.
    ];

    // 3. Montagem da Árvore BSP Manual
    // Partição 1 (x=313) divide a Sala Vermelha do resto
    const part1 = new Line(313, 106, 314, 393);
    const root = new BSPNode(part1);

    // Partição 2 (x=403) divide a Sala Azul da Sala Verde
    const part2 = new Line(403, 58, 403, 394);
    const nodeRight = new BSPNode(part2);

    // Lado esquerdo da Partição 1 (Sala Vermelha)
    root.front = { walls: salaRedWalls }; 

    // Lado direito da Partição 1 contém a Partição 2
    root.back = nodeRight;

    // Lado esquerdo da Partição 2 (Sala Azul)
    nodeRight.front = { walls: salaBlueWalls };

    // Lado direito da Partição 2 (Sala Verde)
    nodeRight.back = { walls: salaGreenWalls };

    return root;
}