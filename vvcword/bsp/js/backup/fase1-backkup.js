
function fase_modelo1(Line, BSPNode){
    // 1. Definindo as paredes das duas salas (2 quadrados)
    const salaRed = []; // Sala 1
    salaRed[0] = new Line(150, 20, 20, 20,"red", 0);    
    salaRed[1] = new Line(150, 150, 150, 20,"red", 0);
    salaRed[2] = new Line(100, 50, 50, 50,"green", 2);    
    salaRed[3] = new Line(100, 100, 100, 50,"green", 2);

    const salaGreen = [];
    salaGreen[0] = new Line(50, 50, 100, 50, "green", 2);    
    salaGreen[1] = new Line(100, 50, 100, 100, "green", 2);
    salaGreen[2] = new Line(150, 150, 20, 150, "red", 0);
    salaGreen[3] = new Line(20, 20, 20, 150, "red", 0);

    const salaBlue = []; // Sala 2
    salaBlue[0] = new Line(270, 50, 170, 50,  "blue", 1);   
    salaBlue[1] = new Line(270, 150, 270, 50,  "blue", 1);
    salaBlue[2] = new Line(170, 150, 270, 150,  "blue", 1);
    salaBlue[3] = new Line(170, 50, 170, 150,  "blue", 1);


    //---setores------------------------------------
    const sectors = {
        redRoom:   { floor: 0,   ceil: 64,  tex: 3 },
        blueRoom:  { floor: 10,  ceil: 80,  tex: 2 },
        greenBox:  { floor: 0,   ceil: 120, tex: 1 }
    };
    // Adicione a referência do setor às suas linhas
    salaRed.forEach(w => w.sector = sectors.redRoom);
    salaBlue.forEach(w => w.sector = sectors.blueRoom);
    salaGreen.forEach(w => w.sector = sectors.greenBox);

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