// inimigo.js
// Define regras e funções para inimigos no jogo

import { pixel} from "../regradositens.js";

//--gera-inimigo--------------------------------------- 
function criaInimigo(tipoInimigo, CamadaTemp, linha, coluna, THREE, DadosInimigo, totalObjetos, listaDeInimigosindex, debug) {
    //console.log(DadosInimigo);
    // Cria sprite do inimigo.
    let objInimigo
    objInimigo = new THREE.Sprite(DadosInimigo.parado.material[0]); // textura Soldado andando
    objInimigo.scale.set(DadosInimigo.info.scala, DadosInimigo.info.scala, 0);
    objInimigo.position.y = (CamadaTemp * pixel) + DadosInimigo.info.positiony; // Altura do Soldado.
    objInimigo.position.x = (linha * pixel); // Posisão x do soldado
	objInimigo.position.z = (coluna * pixel ) * -1; // Posisão y do soldado
    
    // criar box clicavel do inimigo.
    let tempMaterial = new THREE.MeshLambertMaterial({ color: "rgb(0,0,0)", visible : false}); // Clicavel (invisivel);
    if(debug){
        tempMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });        
    }
    let larguraInimigo = DadosInimigo.info.largura; //20;
    let alturaInimigo = DadosInimigo.info.altura; //50;
    let larguraHead = DadosInimigo.info.larguraHead; //15;
    let alturaHead = DadosInimigo.info.alturaHead; //10;

    //if(tipoInimigo==2){
    //    // cão
    //    larguraInimigo = 30;
    //    alturaInimigo = 40;
    //}

    let geometryTemp = new THREE.BoxGeometry(larguraInimigo, alturaInimigo, larguraInimigo);
	let objClicavel = new THREE.Mesh(geometryTemp, tempMaterial);

    
    objClicavel.position.y = ((CamadaTemp * pixel) - pixel/2)+(alturaInimigo/2)
    //objClicavel.position.y = (CamadaTemp * pixel) - (alturaInimigo/2)  //objInimigo.position.y-alturaHead //alturaInimigo-25; // altura.
    objClicavel.position.x = (linha * pixel);
	objClicavel.position.z = (coluna * pixel ) * -1;
	objClicavel.indexClicavel = totalObjetos; // Posição do inimigo na lista de inimigos.
    objClicavel.ClicavelHead = false; 

    let geometryHeadTemp = new THREE.BoxGeometry(larguraHead, alturaHead, larguraHead);
	let objClicavelHead = new THREE.Mesh(geometryHeadTemp, tempMaterial);
	objClicavelHead.position.y = ((CamadaTemp * pixel) - pixel/2)+alturaInimigo + (alturaHead/2)  //objInimigo.position.y+alturaHead+alturaHead; // (CamadaTemp * pixel)+alturaInimigo-alturaHead // alturaInimigo+5; // altura.
    objClicavelHead.position.x = (linha * pixel);
	objClicavelHead.position.z = (coluna * pixel ) * -1;
	objClicavelHead.indexClicavel = totalObjetos; // Posição do inimigo na lista de inimigos.
    objClicavelHead.ClicavelHead = true; 

    let actionInimigo = {
        obj: objInimigo, 
        objClicavel: objClicavel,
        objClicavelHead: objClicavelHead,
        tipo: "inimigo", 
        altura: alturaInimigo,
        //game: game,
        tipoInimigo: tipoInimigo, // 1==soldado,2==cão,3,4
        estado: "parado", // "parado", "atacando", "morrendo", morto
        frame: 1, // Sempre inicia com a primeira textura.
        energia: 2,
        listaDeInimigos: listaDeInimigosindex, // Posição do inimigo na lista de inimigos.
        casa:[linha, coluna],
        ativa: function(){
            if(this.estado=="parado") {
                this.estado="atacando";
                this.frame=4;
            }
        },
        morrendo: function(){
            this.estado="morrendo";
        },

        anima: function(casaPlayer){

            if(this.estado=="morto") {
                return ["",0]; 

            }else if(this.estado=="parado") {
                this.obj.material = DadosInimigo.parado.material[this.frame] // Sprite andando	
                this.frame=this.frame+1;
                if(this.frame>3){
                    this.frame=0;
                }

            } else if(this.estado=="headshot"){
                this.obj.material = DadosInimigo.headshot.material[0] // Sprite andando
                this.estado="morrendo"
                this.frame=1; // Mantem prado.

            } else if(this.estado=="morrendo"){
                this.obj.material = DadosInimigo.morrendo.material[this.frame] // Sprite andando
                this.frame=this.frame+1;
                if(this.frame>3){
                    this.estado="morto";
                    this.frame=3; // Mantem prado.
                }
            }else if(this.estado=="machucou"){                
                this.obj.material = DadosInimigo.morrendo.material[0] // Sprite andando
                this.estado="atacando"
                this.frame=0;
            }else if(this.estado=="atacando"){                
                
                if(this.frame<4){
                    this.obj.material = DadosInimigo.atacando.material[this.frame] // 38 - Sprite Soldado andando
                }else{
                    this.obj.material = DadosInimigo.parado.material[this.frame-3] // Sprite andando
                }
                this.frame=this.frame+1;
                if(this.frame>6){
                    this.frame=0;

                }

                // 5 , 6 , 7 - Sprite Soldado atirando
                // 8 , 9 , 10 , 11 - Sprite Soldado morrendo
                //console.log("inimigo atacando frame "+this.frame);    

                if(this.frame==3){

                    //tirar ponto do player.
                    if(this.casa[0]==casaPlayer[0]){
                        return ["EnergiaPlayer",-3];
                    }else if(tipoInimigo==1){
                        return ["tiro",1];
                    }

                }else if(this.frame==4){

                    //Movendo soldado
                    if(this.casa[0] > casaPlayer[0]){
                        this.obj.position.x = this.obj.position.x - 3;
                        if(this.obj.position.x == this.casa[0]*pixel-pixel){
                            this.casa[0] = this.casa[0]-1;
                            return["mudouDeCasa",0]
                        }	
                    }else if(this.casa[0] < casaPlayer[0]){
                        this.obj.position.x = this.obj.position.x + 3;
                        if(this.obj.position.x == this.casa[0]*pixel+pixel){
                            this.casa[0] = this.casa[0]+1;
                            return["mudouDeCasa",0]
                        }	
                    }
                    this.objClicavelHead.position.x =  this.obj.position.x;
                    this.objClicavel.position.x =  this.obj.position.x;

                }else if(this.frame==5){
                    if(this.casa[1] > casaPlayer[1]){
                        this.obj.position.z = this.obj.position.z + 3;	
                        if(this.obj.position.z == this.casa[1]*pixel+pixel){
                            this.casa[1] = this.casa[1]+1;
                            return["mudouDeCasa",0]
                        }
                    }else if(this.casa[1] < casaPlayer[1]){
                        this.obj.position.z = this.obj.position.z - 3;
                        if(this.obj.position.z == this.casa[1]*pixel-pixel){
                            this.casa[1] = this.casa[1]-1;
                            return["mudouDeCasa",0]
                        }	
                    }
                    this.objClicavelHead.position.z =  this.obj.position.z;
                    this.objClicavel.position.z =  this.obj.position.z;
                    
                }
            }// No estado morto não fazer nada.
            return["",0]
        },
        colidBox3d : function(rect2){ 
            let rect1 = {
					"x":this.obj.position.x,
					"y":this.obj.position.y,
					"z":this.obj.position.z, 
					"width":this.obj.geometry.parameters.width, 
					"height":this.obj.geometry.parameters.height,
					"depth":this.obj.geometry.parameters.depth
					};
            //console.log("inimiog colidBox3d "+rect1.x);
            if(rect1.x+rect1.width/2 > rect2.x-rect2.width/2 &&
            rect1.x-rect1.width/2 < rect2.x+rect2.width/2 &&
            rect1.y+rect1.height/2 > rect2.y-rect2.height/2 &&
            rect1.y-rect1.height/2 < rect2.y+rect2.height/2 &&
            rect1.z+rect1.depth/2 > rect2.z-rect2.depth/2 &&
            rect1.z-rect1.depth/2 < rect2.z+rect2.depth/2
            ){
                //tocou
                return true;
            } 
            //não tocou
            return false;
        },
        inimigoAtingido : function(Head,potencia){ 
            // potencia: capacidade destrutiva da arma usada
            // Head: Tirop na cabeça (true/false)
            console.log("Inimigo atingido.");
            if(this.estado=="parado"||this.estado=="atacando") {
                this.energia = this.energia-potencia;
                if(Head){
                    //if(Head && this.energia<potencia*2){
                    console.log("headshot!!");
                    this.objClicavel.position.y =  this.objClicavel.position.y - this.altura +20;
                    this.objClicavelHead.position.y =  this.objClicavel.position.y - this.altura;
                    this.estado="headshot"
                    this.energia = 0;
                    this.frame = 0;
                    return this.tipoInimigo*4
                }else if(this.energia<1){
                    console.log("matou o inimigo.");
                    this.objClicavel.position.y =  this.objClicavel.position.y - this.altura +20;
                    this.objClicavelHead.position.y =  this.objClicavel.position.y - this.altura;
                    this.estado="morrendo"
                    this.energia = 0;
                    this.frame = 0;
                    //funPontos(this.tipoInimigo*3); // Acertar pontuacao
                    return this.tipoInimigo*3
                }else{
                    this.estado="machucou"
                    this.frame = 0;
                }
            } else if(this.estado=="morrendo"){
                console.log("Já está morrendo.");
            }else if(this.estado=="morto") {
                this.estado="morrendo"
                this.frame=2;
            }
            this.anima();
            return 0;
        },
        tocouInimigo: function(){
            if(this.estado=="atacando") {
                console.log("Inimigo encostou em vc.");
				//funEnergia(-1*this.tipoInimigo);
                return -1*this.tipoInimigo
            }else if(this.estado=="parado"){
                console.log("Vc acordou o inimigo.");
                this.estado="atacando";
            }
            return 0;
        }
    }
    return actionInimigo;
}

export {criaInimigo};
// export default criaInimigo;