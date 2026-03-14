
function fase_modelo1(Line, BSPNode){
    // 1. Definindo as paredes das duas salas (2 quadrados)
    const salaRed = []; // Sala 1
    salaRed[0] = new Line(20, 20, 150, 20, "red",3);    
    salaRed[1] = new Line(150, 20, 150, 150, "red",3);
    salaRed[2] = new Line(50, 50, 100, 50, "green",3);    
    salaRed[3] = new Line(100, 50, 100, 100, "green",3);

    const salaGreen = [];
    salaGreen[0] = new Line(50, 50, 100, 50, "green",9);    
    salaGreen[1] = new Line(100, 50, 100, 100, "green",9);
    salaGreen[2] = new Line(150, 150, 20, 150, "red",9);
    salaGreen[3] = new Line(20, 20, 20, 150, "red",9);

    const salaBlue = []; // Sala 2
    salaBlue[0] = new Line(170, 50, 270, 50, "blue",10);   
    salaBlue[1] = new Line(270, 50, 270, 150, "blue",10);
    salaBlue[2] = new Line(270, 150, 170, 150, "blue",32);
    salaBlue[3] = new Line(170, 150, 170, 50, "blue",32);

    // 2. Criando uma árvore BSP manual e simples
    // Vamos usar uma linha vertical imaginária em x=160 para dividir as duas salas
    const partition = new Line(160, 0, 160, 200); 
    const tempRoot = new BSPNode(partition);

    //============================================================//
    // Partição extra para separar a sala vermelha do bloco verde (ex: linha horizontal em y=120)
    const subPartition = new Line(50, 50, 270, 150);
    const nodeFront = new BSPNode(subPartition);

    // Separando o que está acima e abaixo da sub-partição dentro da área esquerda
    nodeFront.front = { walls: [salaGreen[0], salaGreen[1],salaGreen[2],salaGreen[3]] };
    nodeFront.back = { walls: [salaRed[0], salaRed[1], salaRed[2], salaRed[3]] };
 

    // Atualiza a árvore principal
    tempRoot.front = nodeFront;
    tempRoot.back = { walls: [salaBlue[0], salaBlue[1], salaBlue[2], salaBlue[3]] };  // Lado direito

    return tempRoot;
}

export { fase_modelo1 };

//Matrix 50 x 50