import {pixel} from "./regradositens.js";

// Cenografia.js
// Define regras e funções para Cenografias no jogo
//--gera-Objetos-interativo----------------------------------- 
function criaDecoracao(tipoCenografia, CamadaTemp, linha, coluna, totalObjetos, THREE, material, debug) {
    
    if (material.cenario.length<tipoCenografia || tipoCenografia<1) {
        tipoCenografia=1; // Se não tiver material, usar o primeiro.
    }
    let objObjetos = new THREE.Sprite(material.cenario[tipoCenografia]); // Textura do objeto.  
    objObjetos.scale.set(pixel, pixel, 0); // (pixel / 1.5, pixel / 1.5, 0);
    //objObjetos.geometry.parameters = { width: pixel / 3, height: pixel / 3, depth: pixel / 3 };
    objObjetos.position.y =  CamadaTemp * pixel; // -15;  // Altura do objeto.
    objObjetos.position.x = (linha * pixel); // Posisão x do obbjeto
    objObjetos.position.z = (coluna * pixel) * -1; // Posisão y do objeto

    // criar box clicavel do Cenografia.
    let tempMaterial = new THREE.MeshLambertMaterial({ color: "rgb(0,0,0)", visible : false}); // Clicavel (invisivel);
    if(debug){
        tempMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });        
    }
    let larguraCenografia = 20;
    let alturaCenografia = 100;
    let geometryTemp = new THREE.BoxGeometry(larguraCenografia, alturaCenografia, larguraCenografia);
	let objClicavel = new THREE.Mesh(geometryTemp, tempMaterial);
	objClicavel.position.y = CamadaTemp * pixel; // altura.
    objClicavel.position.x = (linha * pixel);
	objClicavel.position.z = (coluna * pixel ) * -1;
	objClicavel.indexClicavel = totalObjetos; // Posição da Cenografia na lista de Cenografias.

    return  {
        obj: objObjetos,
        objClicavel: objClicavel,
        tipo: "decoracao",
        tipoCenografia: tipoCenografia,
        estado: 1, // Sempre inicia com a primeira textura.
        destroeDecoracao : function(){ 
            if(this.estado==1) {
                this.estado=2
                this.obj.material = material.cenariodestroi[tipoCenografia]
                this.objClicavel.position.y =  this.objClicavel.position.y - this.altura +20;
                return true;
            }
            return false;
        }
    }
    
}

export {criaDecoracao};