// inimigo.js
// Define regras e funções para inimigos no jogo

import { pixel} from "./regradositens.js";

//--gera-Objetos-interativo----------------------------------- 
function criaObjeto(tipoObjeto, CamadaTemp, linha, coluna, totalObjetos, THREE, material) {
    if (material.objetos.length<tipoObjeto || tipoObjeto<1) {
        tipoObjeto=1; // Se não tiver material, usar o primeiro.
    }
    let objObjetos = new THREE.Sprite(material.objetos[tipoObjeto]); // Textura do objeto.  
    objObjetos.scale.set(pixel / 1.5, pixel / 1.5, 0);
    objObjetos.geometry.parameters = { width: pixel / 3, height: pixel / 3, depth: pixel / 3 };
    objObjetos.position.y = CamadaTemp * pixel -15;  //35; // Altura do objeto.
    objObjetos.position.x = (linha * pixel); // Posisão x do obbjeto
    objObjetos.position.z = (coluna * pixel) * -1; // Posisão y do objeto
    let game = "nada";
    if (tipoObjeto==1||tipoObjeto ==2) {
        // Comida
        // objObjetos.scale.set(pixel, pixel, 0); 
        // listObjEmCena[totalObjetos].position.y = 45;
        game = "energia";
    } else if (tipoObjeto==3||tipoObjeto==4) {
        // metralhadora, giratoria
        game = "arma";
    } else if (tipoObjeto==5) {
        // Municao
        game = "municao";
    } else if (tipoObjeto==6||tipoObjeto==7|| tipoObjeto==8||tipoObjeto==9||tipoObjeto==12) {
        // Cruz, coroa, calice, bau
        game = "pontos";
    } else if (tipoObjeto==10||tipoObjeto==11) {
        // chave azul e amarela
        game = "chave";
    }
    // objObjetos.scale.set(pixel, pixel, 0); 
    // listObjEmCena[totalObjetos].position.y = 45;
    

    return  {
        obj: objObjetos,
        tipo: "Objeto",
        game: game,
        estado: 1, // Sempre inicia com a primeira textura.
        anima: function () {
            this.estado = this.estado + 1;
            if(this.estado>3){
                this.estado = 1
            }
        },
        tocouObjeto: function () {
            if (this.game == "energia") {
                console.log("Pegou mais energia.");
                this.obj.position.y = -40;
                this.game = "nada"; 
                return [true,"energia",20]; // Aumentar energia
            } else if (this.game == "arma"){
                console.log("Pegou um arma.");
                //funPontos(1); // Acertar pontuacao
                //funMunicao(11);
                this.obj.position.y = -40;
                this.game = "nada";
                return [true,"Municao",11]; // Aumentar energia
            } else if (this.game == "municao"){
                console.log("Pegou munição para arma.");
                //funPontos(1); // Acertar pontuacao
                //funMunicao(11);
                this.obj.position.y = -40;
                this.game = "nada";
                return [true,"municao",11]; // Aumentar energia
            } else if (this.game ==  "pontos"){
                console.log("Pegou mais pontos.");
                //funPontos(3); // Acertar pontuacao
                this.obj.position.y = -40;
                this.game = "nada";
                return [true,"pontos",3]; // Aumentar energia
            } else if (true,this.game ==  "chave"){
                console.log("Pegou uma chave.");
                //funPontos(1); // Acertar pontuacao
                this.obj.position.y = -40;
                this.game = "nada";
                return [true,"pontos",1]; // Aumentar energia
            } else {
                this.obj.position.y = -40;
                this.game = "nada";
                return [false]; // Aumentar energia
            }
        } 
    }
    
}

export {criaObjeto};
//export default initObjetos;