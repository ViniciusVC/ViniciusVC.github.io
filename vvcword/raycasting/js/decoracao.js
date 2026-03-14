// Cenografia.js
// Define regras e funções para Cenografias no jogo
//--gera-Objetos-interativo----------------------------------- 
import { PIXEL} from "./regradositens.js";

function criaDecoracao(CodDecoracao, mapX, mapY, CenariLength) {
    CodDecoracao = CodDecoracao-300;

    if(CodDecoracao >= CenariLength) {
          CodDecoracao = 1;
    }

    let textureImg = new Image();
    textureImg.src = "img/decoracao/wolf/twolfsprite06.png";
    let actionDecoracao= {
        tipo: "decoracaosenario",
        img: textureImg,
        x: (mapX + 0.5) * PIXEL,
        y: (mapY + 0.5) * PIXEL,
        alive: true,
        tipoDecoracao: CodDecoracao, // 1=Ilumicacao, 2=Racao, 3=Candelabro
        frame: 1, // Sempre inicia com a primeira textura.
        casa: [mapX, mapY],
        destroeDecoracao : function(){ 
            this.tipo = "decoracaodestroi";
            return 1;
        }
    }    
  return actionDecoracao
}

export {criaDecoracao};