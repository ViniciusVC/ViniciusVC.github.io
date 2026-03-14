// inimigo.js
// Define regras e funções para inimigos no jogo
import { SubtraiTIPO, RegraTIPO, PIXEL } from "./regradositens.js";

function criaInimigo(codInimigo, mapX, mapY, infoInimigo, primeiraImg) {
    //codInimigo=codInimigo-200;

    const enemyTexture = new Image();
    enemyTexture.src = primeiraImg;

    let actionInimigo = {
        tipo: "inimigo",
        tipoInimigo: codInimigo - 200, // 1==soldado,2==cão,3,4
        img: enemyTexture,
        //img: "img/inimigos/wolf/matwolfvvc028.jpg",
        x: (mapX + 0.5) * PIXEL,
        y: (mapY + 0.5) * PIXEL,
        alive: true,
        //altura: alturaInimigo,
        estado: "parado", // "parado", "atacando", "morrendo", "headshot"
        inAction: "parado", // "parado", "atacando", "morrendo", "morto", "machucou", "headshot"
        frame: 1, // Sempre inicia com a primeira textura.
        energia: 2,
        //listaDeInimigos: listaDeInimigosindex, // Posição do inimigo na lista de inimigos.
        casa: [mapX, mapY],

        nome: infoInimigo.info.nome, // string com nome do inimogo ex.:'Soldado Marrom'
		vida: infoInimigo.info.vida, //50 - Pontos de vida do inimigo, quando chegar a 0 o inimigo morre.
		dano: infoInimigo.info.dano, //10 - Dano causado ao player ao colidir ou atacar.
		pontos: infoInimigo.info.pontos, //50 - Pontuação dada ao jogador ao matar o
		velocidade: infoInimigo.info.velocidade, // 2 - Velocidade de movimento do inimigo, quanto menor mais rápido.
		alcance: infoInimigo.info.alcance, // 100 - Não lembro porque criei este atributo, talvez para definir a distancia que o inimigo pode atacar ou perseguir o player.
		tiro: infoInimigo.info.tiro, // (true/false) se o inimigo atira ou não.
		largura: infoInimigo.info.largura, //20,
   		altura: infoInimigo.info.altura,//50,
   		larguraHead: infoInimigo.info.larguraHead,//15,
   		alturaHead: infoInimigo.info.alturaHead, //10,
		scala: infoInimigo.info.scala, //60,
		//positiony: infoInimigo.positiony//-12
        paradoLength : infoInimigo.parado.stg.length ,
        atacandoLength: infoInimigo.atacando.stg.length ,
        morrendoLength: infoInimigo.morrendo.stg.length ,

        ativa: function () {
            if (this.estado == "parado" && this.inAction !== "atacando") {
                this.inAction = "atacando";
                this.frame = 0;
            }
        },
        anima: function (tempRandom, playerX, playerY) {
            if (this.inAction == "morto") {
                this.estado = "morrendo";
                this.frame = this.morrendoLength-1;

            } else if (this.inAction == "morrendo") {
                this.estado = "morrendo";
                     
                if (this.frame <= this.morrendoLength) {
                    this.frame = this.frame + 1;
                } else {
                    this.inAction = "morto"
                }

            } else if (this.inAction == "parado") {
                
                if(tempRandom<=4){
                    this.x += 1; //this.velocidade;
                }else if(tempRandom<=8){
                    this.x = this.x - 1; //this.velocidade;
                }else if(tempRandom<=12){
                    this.y += 1; //this.velocidade;
                }else{
                    this.y = this.y - 1; //this.velocidade;
                }

                this.estado = "parado";
                if (this.frame >= this.paradoLength-1) {
                    this.frame = 0;
                }else{
                    this.frame = this.frame + 1;
                }
                //this.x += this.velocidade;
                //this.y += this.velocidade;
                
            } else if (this.inAction == "headshot") {
                if (this.estado == "headshot") {
                    this.inAction = "morrendo";
                    this.frame = 1;
                } else {
                    this.estado = "headshot"
                    this.frame = 0;
                }

            } else if (this.inAction == "machucou") {
                
                if(this.frame==0){
                    this.frame=1;
                }else{
                    this.inAction = "atacando";
                    this.frame=0;
                };
                this.estado = "morrendo"; // ?????????     
                          
            } else if (this.inAction == "atacando") {


				if(this.y<playerX){
					this.y = this.y + this.velocidade;
				}else if(this.y>playerX){
					this.y = this.y - this.velocidade;
				}

                if(this.x<playerY){
					this.x = this.x + this.velocidade;
				}else if(this.x>playerY){
					this.x = this.x - this.velocidade;
				}

                this.frame = this.frame + 1;
                if (this.estado == "parado") {
                    
                    if (this.frame >= this.paradoLength) {
                        this.estado = "atacando"
                        this.frame = 0;
                    } else {
                        this.estado = "parado";
                    }
                } else {
                    if (this.frame >= this.atacandoLength) {
                        this.estado = "parado";
                        this.frame = 0;
                    } else {
                        this.estado = "atacando";
                    }
                }

                /*
                if (this.estado == "parado") {
                    if (this.frame >= this.paradoLength-1) {
                        this.estado = "atacando"
                        this.frame = 0;
                    } else {
                        this.estado = "parado";
                        this.frame = this.frame + 1;
                    }
                } else {
                    if (this.frame >= this.atacandoLength-1) {
                        this.estado = "parado";
                        this.frame = 0;
                    } else {
                        this.estado = "atacando";
                        this.frame = this.frame + 1;
                    }
                }
                */
            }
        },
        inimigoAtingido: function (potencia) {
            // potencia: capacidade destrutiva da arma usada
            // Head: Tirop na cabeça (true/false)
            console.log("Inimigo atingido(" + potencia + ") inAction:" + this.inAction + " estado:" + this.estado);
            if (this.inAction == "parado" || this.inAction == "atacando") {
                this.energia = this.energia - potencia;
                if (this.energia < 1 && potencia >= 2) {

                    //if(Head && this.energia<potencia*2){
                    console.log("headshot!!");
                    //this.objClicavel.position.y =  this.objClicavel.position.y - this.altura +20;
                    //this.objClicavelHead.position.y =  this.objClicavel.position.y - this.altura;
                    this.inAction = "headshot";
                    this.energia = 0;
                    this.frame = 0;
                    return this.pontos*2;
                } else if (this.energia < 1) {
                    console.log("matou o inimigo.");
                    //this.objClicavel.position.y =  this.objClicavel.position.y - this.altura +20;
                    //this.objClicavelHead.position.y =  this.objClicavel.position.y - this.altura;
                    this.inAction = "morrendo";
                    this.energia = 0;
                    this.frame = 0;
                    //funPontos(this.tipoInimigo*3); // Acertar pontuacao
                    return this.pontos;
                } else {
                    console.log("machucou");
                    this.inAction = "machucou";
                    this.estado = "morrendo"
                    this.frame = 0;
                    return Math.floor(this.pontos/2); // converte em inteiro a pontuação de meio ponto, para acertar pontuação de machucado.
                }
            } else if (this.inAction == "morrendo") {
                console.log("Já está morrendo.");
                this.energia = 0;
                this.inAction = "morrendo"
                this.frame = 1;
            } else if (this.inAction == "morto") {
                console.log("Já está morto.");
                this.energia = 0;
                this.inAction = "morrendo"
                this.frame = 1;
            }
            //this.anima();
            return 0;
        },
        colide: function () {
            if (!this.tiro && this.frame == 2 && this.estado == "atacando") {
					// Apenas cão tirar ponto de energia do player.
					console.log("Cachorro pegou vc "); 
                    return this.dano; //stnUrlImg.inimigo[sprite.tipoInimigo].dano;
            }
            return 0;
      }
    }
    return actionInimigo;
}


export { criaInimigo };
// export default criaInimigo;