// inimigo.js
// Define regras e funções para inimigos no jogo
import { PIXEL} from "./regradositens.js";

function criaObjeto(CodObjeto, mapX, mapY, ObjetoLength) {
    let tipoObjeto = CodObjeto-100;
    if(tipoObjeto >= ObjetoLength) {
        tipoObjeto = 1;
    }
    let game = "nada";

    const textureImg = new Image();
    textureImg.src = "img/inimigos/wolf/azul_andando_1.png";

    if (tipoObjeto==1){
        // Posição inicial do jogador.
        game = "inicio";
    }else if(tipoObjeto==2) {
        // fim da faze.
        game = "fim";
    } else if (tipoObjeto==3||tipoObjeto==4) {
        // comida e medicamento       
        game = "energia";       
    } else if (tipoObjeto==5||tipoObjeto==6|| tipoObjeto==7||tipoObjeto==8) {
        // Cruz, coroa, calice, bau
        game = "pontos";
    } else if (tipoObjeto==9||tipoObjeto==10||tipoObjeto==11||tipoObjeto==12) {
        // chave azul e amarela
        game = "chave";
    }  else if (tipoObjeto==13 || tipoObjeto==14 || tipoObjeto==15) {
        // Municao (recarga da arma)
        game = "municao";
    } else if (tipoObjeto==16||tipoObjeto==17||tipoObjeto==18||tipoObjeto==19) {
        //5,6,7,8 armas
        game = "arma";
    }

    let actionObjeto = {
        tipo: "objetos",
        img: textureImg,
        x: (mapX + 0.5) * PIXEL,
        y: (mapY + 0.5) * PIXEL,
        alive: true,
        tipoObjeto: tipoObjeto, //intero  1==soldado,2==cão,3,4
        game: game,
        estado: "parado", // "parado", "atacando", "morrendo", morto
        frame: 1, // Sempre inicia com a primeira textura.
        //listaDeObjetos: listaDeObjetos, // Posição do inimigo na lista de oBJETOS.
        casa: [mapX, mapY],
        anima: function () {
            this.frame = this.frame + 1;
            if(this.frame>3){
                this.frame = 1
            }
        },
    } 
    return actionObjeto;
}

export {criaObjeto};
//export default initObjetos;