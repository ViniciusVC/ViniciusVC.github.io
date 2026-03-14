// Arquivo fase1.js
export function fase_modelo1(Line, BSPNode) {
    // 1. Definição dos Setores (Alturas)
    const sectors = [
        { floor: 0,  ceil: 80 }, // Chão no nível 0, Teto no 80 (Altura total = 80)
        { floor: 20, ceil: 100 }, // Chão no nível 20, Teto no 100 (Altura total = 80, mas elevada) Sala verde um pouco mais alta
        { floor: 10,  ceil: 70 }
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
        new Line(535, 133, 394, 134, "green", 9, sectors[1]),
        new Line(602, 233, 536, 131, "green", 9, sectors[1]),
        new Line(395, 336, 602, 233, "green", 10, sectors[1]), // unica parede que aparece
        new Line(395, 264, 395, 336, "green", 10, sectors[1]), // parede lateral a porta
        new Line(395, 134, 395, 203, "green", 1, sectors[1]), // parede lateral a porta
        //new Line(395, 203, 395, 264, "green", 10, sectors[1],true), // Portal sala maior para o corredor.
        new Line(395, 203, 395, 264, "green", 1, sectors[1], true, sectors[2]), // Portal para o corredor.
    ];

    // Corredor
    const salaBlueWalls = [
        new Line( 320, 264, 395, 264, "blue", 10, sectors[2]),
        new Line( 393, 204, 316, 203, "blue", 10, sectors[2]),

        //new Line(316, 281, 316, 203, "blue", -1, sectors[2],true), // Portal da sala menor para o corredor.
        new Line( 316, 203, 316, 281, "blue", 10, sectors[2], true, sectors[0]), // Portal da sala menor.

        //new Line(395, 203, 395, 264, "blue", -1, sectors[2],true),// Portal para a sala grande para o corredor.
        new Line( 395, 264, 395, 203, "blue", 10, sectors[2], true, sectors[1]),// Portal para a sala grande.
    ];

    // 3. Montagem da Árvore BSP Manual
   // Partição 1: Exatamente no portal da Sala Vermelha (X=316)
const part1 = new Line(316, 0, 316, 1000); 
const root = new BSPNode(part1);

// Partição 2: Exatamente no portal da Sala Verde (X=395)
const part2 = new Line(395, 0, 395, 1000);
const nodeRight = new BSPNode(part2);

// Organização lógica:
// Sala Vermelha (X < 316) -> FRONT
// Resto (X > 316) -> BACK
root.front = { walls: salaRedWalls };
root.back = nodeRight;

// Dentro do BACK da Partição 1:
// Corredor (316 < X < 395) -> FRONT (em relação à part2)
// Sala Verde (X > 395) -> BACK (em relação à part2)
nodeRight.front = { walls: salaBlueWalls };
nodeRight.back = { walls: salaGreenWalls };

    return root;
}