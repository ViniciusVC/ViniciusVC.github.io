// Interface.js
// Define regras e funções para a interface do jogo

//--gera-inimigo--------------------------------------- 
function criaInterface(tempLargura,tempAltura) {

    //Criar um segundo <canvas> 2D em cima para interface:
    const canvas2d = document.createElement("canvas");
    canvas2d.width = tempLargura;
    canvas2d.height = tempAltura;
    canvas2d.style.position = "absolute";
    canvas2d.style.left = "0";
    canvas2d.style.top = "0";
    DivCanvasID.appendChild(canvas2d);
    const ctx = canvas2d.getContext("2d");

    let actionInterface = {
        ctx: canvas2d.getContext("2d"),
        largura: tempLargura,
        altura: tempAltura,
        tamanhoArma: parseInt(tempLargura/3), // 300
        frame: 0, // Sempre inicia com a primeira textura.
        armaAtual: 3,
        estado:"parado",
        desenharInterface: function(tempImgArma, nomeArma, balas, tempImgArmaIco, vida, pontos, tempInfo){
            
            this.ctx.clearRect(0,0,this.largura,this.altura)
            //const ctx = renderer.getContext("2d"); // Iniciando 2D.
            
            // -Muldura----------------------------------
            if(vida>50){
                this.ctx.fillStyle = "blue"; // Cor usada no desenho.
            }else{
                this.ctx.fillStyle = "red"; // Cor usada no desenho.
            }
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
            this.ctx.fillText(tempInfo.universo, 20, 50);
            this.ctx.font = "20px Arial";
            this.ctx.fillText(tempInfo.nomeDaFase, 25, 70);

            
            // -Vida----------------------------------
            const img = new Image();
            img.src = "img/interface/"+tempInfo.universo.toLowerCase()+"/rosto_personagem1.jpg";
            //img.onload = () => {
            this.ctx.drawImage(img, 10,this.altura-70, 30, 50); // Rosto (imagem, x, y, largura, altura)
            //};
            this.ctx.fillStyle = "white";
            this.ctx.font = "20px Arial";
            this.ctx.fillText("VIDA", 45, this.altura-60);
            this.ctx.font = "40px Arial"; // Estilo da fonte.
            this.ctx.fillText(vida, 45, this.altura-20);

            // -Pontos----------------------------------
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


            
            // Arma e munição:
            const imgArmaIco = new Image();
            imgArmaIco.src = tempImgArmaIco;
            this.ctx.drawImage(imgArmaIco, this.largura-150,0, 150, 50); // (imagem, x, y, largura, altura)
            this.ctx.fillStyle = "white"; // Cor do texto.
            this.ctx.font = "20px Arial"; // Estilo da fonte.
            this.ctx.fillText(nomeArma, this.largura-150, 75); // Incluindo um texto no canvas.
            this.ctx.font = "40px Arial"; // Estilo da fonte.
            this.ctx.fillText(balas, this.largura-200, 50); // Incluindo um texto no canvas.

            // Desenhar arma:
            const imgArma = new Image();
            console.log("tempImgArma==>"+tempImgArma);
            if(tempImgArma){
                imgArma.src = tempImgArma;
                this.ctx.drawImage(imgArma, (this.largura/2)-(this.tamanhoArma/2),this.altura-this.tamanhoArma, this.tamanhoArma, this.tamanhoArma); // (imagem, x, y, largura, altura)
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