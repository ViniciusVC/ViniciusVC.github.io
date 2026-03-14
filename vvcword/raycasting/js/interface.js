// Interface.js
// Define regras e funções para a interface do jogo

//--gera-inimigo--------------------------------------- 
function criaInterface(tempLargura,tempAltura, ctxtemp, tempUniverso) {
/*
    //Criar um segundo <canvas> 2D em cima para interface:
    const canvas2d = document.createElement("canvas");
    canvas2d.width = tempLargura;
    canvas2d.height = tempAltura;
    canvas2d.style.position = "absolute";
    canvas2d.style.left = "0";
    canvas2d.style.top = "0";
    DivCanvasID.appendChild(canvas2d);
    const ctx = canvas2d.getContext("2d");
*/
    
    let imgRosto = []
    imgRosto[0] = new Image();
    imgRosto[0].src ="img/interface/"+tempUniverso.toLowerCase()+"/rosto_personagem1.jpg";
    imgRosto[1] = new Image();
    imgRosto[1].src = "img/interface/"+tempUniverso.toLowerCase()+"/rosto_personagem_2_1.jpg";
    imgRosto[2] = new Image();
    imgRosto[2].src = "img/interface/"+tempUniverso.toLowerCase()+"/rosto_personagem_3_1.jpg";
    imgRosto[3] = new Image();
    imgRosto[3].src = "img/interface/"+tempUniverso.toLowerCase()+"/rosto_personagem_4_1.jpg";
    imgRosto[4] = new Image();
    imgRosto[4].src = "img/interface/"+tempUniverso.toLowerCase()+"/rosto_personagem_5_1.jpg";


    let tempCapsula = [];
    tempCapsula[0] = new Image();
    tempCapsula[0].src = "img/interface/capsulabala1.png";
    tempCapsula[1] = new Image();
    tempCapsula[1].src = "img/interface/capsulabala2.png";
    tempCapsula[2] = new Image();
    tempCapsula[2].src = "img/interface/capsulabala3.png";
    tempCapsula[3] = new Image();
    tempCapsula[3].src = "img/interface/capsulabala4.png";
    tempCapsula[4] = new Image();
    tempCapsula[4].src = "img/interface/capsulabala5.png";
    // repete.
    tempCapsula[5] = new Image();
    tempCapsula[5].src = "img/interface/capsulabala1.png";
    tempCapsula[6] = new Image();
    tempCapsula[6].src = "img/interface/capsulabala2.png";
    
    let tempAlturaArma;
    let tempLarguraArma;
    if(tempUniverso.toLowerCase() === "doom"){
        tempAlturaArma = parseInt(tempAltura/2)
        tempLarguraArma = parseInt(tempLargura-tempLargura/3)
    }else{
        tempAlturaArma = parseInt(tempAltura)

        tempLarguraArma = parseInt(tempLargura/3)
    }

    let actionInterface = {
        imgRosto: imgRosto,
        universo: tempUniverso,
        ctx: ctxtemp, //canvas2d.getContext("2d"),
        largura: tempLargura, // Largura da tela.
        altura: tempAltura, // Atura da tela.
        alturaArma: tempAlturaArma, // 300
        larguraArma: tempLarguraArma,
        frame: 0, // Sempre inicia com a primeira textura.
        armaAtual: 0,
        estado:"parado",
        capsulaimg: tempCapsula,
        animaCapsula: [true,false,false,false,false,],
        desenharInterface: function(ArmaInterface, vida, pontos, tempInfo){

            // -Moldura----------------------------------
            if(vida>50){
                this.ctx.fillStyle = "blue"; // Cor usada no desenho.
            }else{
                this.ctx.fillStyle = "red"; // Cor usada no desenho.
            }

            // Contorno.
            this.ctx.fillRect(0,0,this.largura,2); // Retangulo
            this.ctx.fillRect(0,this.altura-2,this.largura,2); // Retangulo
            this.ctx.fillRect(0,0,2,this.altura); // Retangulo
            this.ctx.fillRect(this.largura-2,0,2,this.altura); // Retangulo


            // -Mira----------------------------------
            this.ctx.fillRect((this.largura/2)-4,this.altura/2,10,2); // Retangulo
            this.ctx.fillRect(this.largura/2,(this.altura/2)-4,2,10); // Retangulo


            // -Info----------------------------------
            this.ctx.fillStyle = "white";
            this.ctx.font = "40px Arial";
            this.ctx.fillText(this.universo, 20, 50);
            this.ctx.font = "20px Arial";
            this.ctx.fillText(tempInfo.nomeDaFase, 25, 70);

            
            // -Vida----------------------------------
            let numImgRosto
            if(vida>90){
                numImgRosto=0;
            }else if(vida>70){
                numImgRosto=1;
            }else if(vida>60){
                numImgRosto=2;
            }else if(vida>20){
                numImgRosto=3;
            }else{
                numImgRosto=4;
            }
            
            this.ctx.drawImage(this.imgRosto[numImgRosto], 10,this.altura-70, 30, 50); // Rosto (imagem, x, y, largura, altura)
            this.ctx.fillStyle = "white";
            this.ctx.font = "20px Arial";
            this.ctx.fillText("VIDA", 45, this.altura-60);
            this.ctx.font = "40px Arial"; // Estilo da fonte.
            this.ctx.fillText(vida, 45, this.altura-20);

            // -Pontos--------------------------------
            this.ctx.fillStyle = "white";
            this.ctx.font = "20px Arial";
            this.ctx.fillText("pontos", this.largura-80, this.altura-60);
            this.ctx.font = "40px Arial"; // Estilo da fonte.
            let complementoPontos = "";
            if (pontos<10){
                complementoPontos = "000";
            }else if (pontos<100){
                complementoPontos = "00";
            }else if (pontos<1000){
                complementoPontos = "0";
            }
            this.ctx.fillText(complementoPontos+pontos, this.largura-100, this.altura-20);

            // FPS - DEBUG
            this.ctx.font = "15px Arial";
            if (this.frame>999){
                this.frame=0;
            }
            this.ctx.fillText("FPS: " + this.frame, this.largura-130, this.altura-5);
            this.frame++

            //this.ctx.fillText(ArmaInterface.img, 10, this.altura-5);

            // info : Arma e munição:
            const imgArmaIco = new Image();
            imgArmaIco.src = ArmaInterface.icone;
            this.ctx.drawImage(imgArmaIco, this.largura-150,0, 150, 50); // (imagem, x, y, largura, altura)
            this.ctx.fillStyle = "white"; // Cor do texto.
            this.ctx.font = "20px Arial"; // Estilo da fonte.
            this.ctx.fillText(ArmaInterface.nome, this.largura-150, 75); // Incluindo um texto no canvas.
            this.ctx.font = "40px Arial"; // Estilo da fonte.
            this.ctx.fillText(ArmaInterface.balas, this.largura-200, 50); // Incluindo um texto no canvas.

            // Desenhar arma no centro:
            const imgArma = new Image();
            imgArma.src = ArmaInterface.img;
            this.ctx.drawImage(imgArma, (this.largura/2)-(this.larguraArma/2),this.altura-this.alturaArma, this.larguraArma, this.alturaArma); // (imagem, x, y, largura, altura)

            // Desenhar capsula de bala apóis o tiro.
            if(this.estado=="atirando"){
                this.animaCapsula[0]=true;
                this.animaCapsula[1]=true;
                this.estado="parado";
            }
            if(ArmaInterface.capsula){
                for (let i = 6; i >= 0; i--) {
                    if(this.animaCapsula[i]){
                        this.animaCapsula[i]=false;
                        this.animaCapsula[i+1]=true;
                        this.ctx.drawImage(
                            this.capsulaimg[i], 
                            (this.largura/2)+(i*42)+110,
                            this.altura-(i*10)-80, 
                            60, // largura 
                            51 // altura
                        );
                    } 
                }
            }
            
	                

        },
        atingido: function(){
            this.ctx.fillStyle = "red";
            this.ctx.fillRect(0,0,this.largura,this.altura); // Retangulo
        },
        claraoTiro: function(){
            this.ctx.fillStyle = "white";
            this.ctx.fillRect(0,0,this.largura,this.altura); // Retangulo
            this.estado="atirando";
        }

    }
    return actionInterface;
}

export {criaInterface};
// export default criaInterface