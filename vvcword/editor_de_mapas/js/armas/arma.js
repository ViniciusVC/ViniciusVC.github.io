// arma.js
// Define regras da arma em uso pelo jogador.

//import { armas } from "./armas.js";
import { armas_Wolf } from "./armas_wolf.js";
import { armas_PlayTime } from "./armas_playtime.js";

//--gera-inimigo--------------------------------------- 
function criaArma(nuverso) {

	//function criaArma(tempLargura, tempAltura, nuverso) {

	console.log("Carregar armas_"+nuverso+".js");
	let armas;
	if(nuverso=="Wolf"){
		armas = armas_Wolf;
	}else if(nuverso=="PlayTime"){
		armas = armas_PlayTime;
	}else{
		armas = armas_Wolf;
	}

    let actionArma = {
		armas: armas,
        //largura: tempLargura,
        //altura: tempAltura,
        frame: 0, // Sempre inicia com a primeira textura.
        armaAtual: 0,
		contWaitNextFire: 0,
        estado:"parado",
		gatilho: false,
        img: function(){
            if(this.estado=="parado") {
                this.frame=0;
                return this.armas[this.armaAtual].parada[this.frame];
            }else if(this.estado=="andando") {
                this.frame = this.frame+1;
                if(this.frame>1){
                    this.frame=0;
                }
                return this.armas[this.armaAtual].parada[this.frame];
            }else if(this.estado=="atirando") {
                let tempimg = this.armas[this.armaAtual].atirando[this.frame];
				if(this.frame>2){
                    this.frame=0;
                    this.estado="parado";
                }
                this.frame = this.frame+1;
				return tempimg
            }else{
				return this.armas[this.armaAtual].recarga[0];
			}
        },
		pegaArma: function(tempNovaArma){
            this.armaAtual = tempNovaArma;
			this.armas[tempNovaArma].porte = true;
        },
		pegarMunicao: function(tempBalas){
			this.armas[this.armaAtual].balas = tempBalas + this.armas[this.armaAtual].balas;
			if(this.armas[this.armaAtual].balas>this.armas[this.armaAtual].maxBalas){
				this.armas[this.armaAtual].balas = this.armas[this.armaAtual].maxBalas;
			}
        },
        mudarArma: function(tempArmaAtual){
			console.log("mudou arma para "+tempArmaAtual);
			if(this.armas[tempArmaAtual].porte){
				this.armaAtual = tempArmaAtual;
			}
        },
		atirou: function(){
			if(this.gatilho && this.contWaitNextFire<1){
				if (this.armas[this.armaAtual].balas>0) {
					this.estado="atirando";
					this.armas[this.armaAtual].balas = this.armas[this.armaAtual].balas-1;				
					if(this.armas[this.armaAtual].repeticao){
						this.contWaitNextFire = this.armas[this.armaAtual].intervalo;
					}else{
						this.gatilho=false;	
						this.contWaitNextFire = 0;
					}
					return true	
				}else{
					this.armaAtual=this.armaAtual-1;
					//if(this.armas[tempArmaAtual].porte==false){
					//	this.armaAtual = 0;
					//}	
					return false;
				}
			}else{
				this.contWaitNextFire=this.contWaitNextFire-1;
				return false;
			}
		},
		nome: function(){
			return this.armas[this.armaAtual].nome;
		},
		icone: function(){
			return this.armas[this.armaAtual].icone;
		},
		recarga: function(){
			return this.armas[this.armaAtual].recarga;
		},
		repeticao: function(){
			return this.armas[this.armaAtual].repeticao;
		},
		balas: function(){
			return this.armas[this.armaAtual].balas;
		}
    }
    return actionArma;
}

export {criaArma};
// export default criaArma;