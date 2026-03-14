import { fase_modelo1 } from "./fase1.js";
import { fase_modelo2 } from "./fase2.js";
import { fase_modelo3 } from "./fase3.js";
import { fase_modelo4 } from "./fase4.js";
import { SubtraiTIPO, RegraTIPO} from "./regradositens.js";
import { criaInimigo } from "./inimigo.js";
import { criaObjeto } from "./objetos.js";
import { criaDecoracao } from "./decoracao.js";
import { funImgList } from "./imglist.js"; // carregar as imagens específicas de cada universo.


function fase(numFase) {
  let fazeTemp;

  console.log("Carregar fase"+numFase+".js");
  if(numFase==2){
    fazeTemp = fase_modelo2();
  }else if(numFase==3){
    fazeTemp = fase_modelo3();
  }else if(numFase==4){
    fazeTemp = fase_modelo4();
  }else{
    fazeTemp = fase_modelo1();
  }

  fazeTemp.imgList = funImgList(fazeTemp.info.universo); // Carrega lista com todas as imagens das texturas e sprits.

  // Prepara parametro solido.
  for (let L = 0; L < fazeTemp.mapa.length; L++) {
    for (let C = 0; C < fazeTemp.mapa[L].length; C++) {
      if (fazeTemp.mapa[L][C][0] === 0) {
        fazeTemp.mapa[L][C][1] = 0;

      } else if (fazeTemp.mapa[L][C][0] == 101) {
        console.log("Inicio definido("+L+","+C+")!");
        fazeTemp.mapa[L][C][1] = 0;
        fazeTemp.initialPlayer = [L,C];

      //} else if (fazeTemp.mapa[L][C][0] == 102) {
      //  console.log("Final definido("+L+","+C+")!");
      //  fazeTemp.mapa[L][C][1] = 0;
      //  fazeTemp.finalPlayer = [L,C];

      } else if (RegraTIPO(fazeTemp.mapa[L][C][0]) === "porta") {
        fazeTemp.mapa[L][C][1] = 1; // 1 = Porta fechada, 0 = porta aberta
        fazeTemp.mapa[L][C][2] = 50; // open : valor da abertura.
        
      } else if (RegraTIPO(fazeTemp.mapa[L][C][0]) === "objetos") {
        fazeTemp.mapa[L][C][1] = 0; // 1 = Parede solida, 0 = Vao aberto
        fazeTemp.sprites.push(criaObjeto(fazeTemp.mapa[L][C][0], L, C, fazeTemp.imgList.urlImgObjs.length)); // criaObjeto(CodObjeto, mapX, mapY)

      } else if (RegraTIPO(fazeTemp.mapa[L][C][0]) === "inimigo") {
        try {
          fazeTemp.mapa[L][C][1] = 0; // 1 = Parede solida, 0 = Vao aberto
          let tempImgInicial = fazeTemp.imgList.inimigo[fazeTemp.mapa[L][C][0]-200].parado.stg[0];
          console.log("Criar inimigo("+L+","+C+") código:"+fazeTemp.mapa[L][C][0] + " - " + tempImgInicial);
          fazeTemp.sprites.push(criaInimigo(fazeTemp.mapa[L][C][0], L, C, fazeTemp.imgList.inimigo[fazeTemp.mapa[L][C][0]-200], tempImgInicial)); 
          // criaInimigo(CodInimigo, mapX, mapY, infoInimigo, primeiraImg)

        } catch (error) {
          console.error(error);
          console.log("ERRO:");
          console.log("fazeTemp.mapa["+L+"]["+C+"][0]="+fazeTemp.mapa[L][C][0]);
        }

      } else if (RegraTIPO(fazeTemp.mapa[L][C][0]) === "decoracaosenario") { 

        fazeTemp.mapa[L][C][1] = 0; // 1 = Parede solida, 0 = Vao aberto
        fazeTemp.sprites.push(criaDecoracao(fazeTemp.mapa[L][C][0], L, C, fazeTemp.imgList.urlImgCenari.length)); //criaDecoracao(CodDecoracao, mapX, mapY) 

      } else if (RegraTIPO(fazeTemp.mapa[L][C][0]) === "solidos") { 
        // paredes e afins
        fazeTemp.mapa[L][C][1] = 1; // 1 = Parede solida, 0 = Vao aberto

      } else {
        fazeTemp.mapa[L][C][1] = 1; // 1 = Parede solida, 0 = Vao aberto

      }
    }
  }
  return fazeTemp;
}




/*

*/


export { fase };
//export default fase; 