// arma.js
// Define regras da arma em uso pelo jogador.

//import { armas } from "./armas.js";
import { armas_Wolf } from "./armas_wolf.js";
import { armas_PlayTime } from "./armas_playtime.js";
import { armas_Doom } from "./armas_doom.js";

//--gera-inimigo--------------------------------------- 
function criaArma(nuverso) {

	//function criaArma(tempLargura, tempAltura, nuverso) {

	console.log("Carregar armas_"+nuverso+".js");
	let armas;
	if(nuverso=="Wolf"){
		armas = armas_Wolf;
	}else if(nuverso=="PlayTime"){
		armas = armas_PlayTime;
	}else if(nuverso=="Doom"){
		armas = armas_Doom;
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
        estado:"parado", // parado, atirando, recarregando
		gatilho: false,
		time: 0,
        img: function(){
			if(this.time<3){
				this.time++;
			}else{
				this.time=0;
			}
			let tempimg = this.armas[this.armaAtual].parada[this.frame];
            try{
				if(tempimg==undefined){
					console.log("armaAtual:"+this.armaAtual);
					console.log("estado:"+this.estado);
					console.log("frame:"+this.frame);
				}
			}catch(e){
				console.error(e);
			}
			if(this.estado==="parado") {
				//tempimg = this.armas[this.armaAtual].parada[this.frame];
				if(this.time==0){
					if(this.frame>=this.armas[this.armaAtual].parada.length-1){
						this.frame=0;
					}else{
						this.frame = this.frame+1;
					}
				}
				return tempimg
            }else if(this.estado==="atirando") {
                tempimg = this.armas[this.armaAtual].atirando[this.frame];
				if(this.time==0){
					if(this.frame>=this.armas[this.armaAtual].atirando.length-1){
						this.frame=0;
						this.estado="parado";
					}else{
						this.estado="atirando"
						this.frame = this.frame+1;
					}
				}
				return tempimg
            }else{
				//(this.estado==="recarregando")
				tempimg = this.armas[this.armaAtual].recarga[this.frame];
				if(this.time==0){
					if(this.frame>=this.armas[this.armaAtual].recarga.length-1){
						this.frame=0;
						this.estado="parado";
					}else{
						this.estado="recarregando"
						this.frame = this.frame+1;
					}
				}
				return tempimg
			}
        },
		interface:function(){
			const tempImg = this.img();
			const tempNome = this.armas[this.armaAtual].nome;
			const tempBalas = this.armas[this.armaAtual].balas;
			const tempIcone = this.armas[this.armaAtual].recarga;
			const tempCapsula = this.armas[this.armaAtual].capsula;
			return{
				img: tempImg,
				nome: tempNome,
				balas: tempBalas,
				icone: tempIcone,
				//recarga: tempIcone,
				capsula: tempCapsula
			}
		},
		pegaArma: function(NovaArma){
			if(NovaArma>this.armas.length){
				NovaArma = 0;
			} else if(this.armas[NovaArma].porte==false){
				this.armas[NovaArma].porte = true;
			}
			this.mudarArma(NovaArma);
        },
		pegarMunicao: function(tempBalas){
			if(this.armas[this.armaAtual].balas>=this.armas[this.armaAtual].maxBalas || this.armas[this.armaAtual].infinita){
				// Não pode pegar mais balas se já tiver o máximo.
				return false; 
			}else{
				this.armas[this.armaAtual].balas = tempBalas + this.armas[this.armaAtual].balas;
				// Se passar do máximo, ajustar para o máximo.
				if(this.armas[this.armaAtual].balas>this.armas[this.armaAtual].maxBalas){
					this.armas[this.armaAtual].balas = this.armas[this.armaAtual].maxBalas;
				}
				return true;
			}
        },
        mudarArma: function(tempArmaAtual){
			console.log("mudou arma para "+tempArmaAtual);
			if(tempArmaAtual>=this.armas.length){
				tempArmaAtual = 0;
			}
			if(this.armaAtual !== tempArmaAtual && this.armas[tempArmaAtual].porte){
				this.armaAtual = tempArmaAtual;
				this.armas[this.armaAtual].cartucho = this.armas[this.armaAtual].limiterecarga;
				this.estado="recarregando"
				this.frame=0;
				this.gatilho=false;	
			}
        },
		alcance: function(distancia){
			if(this.armaAtual===0||this.armaAtual===1){
				if(distancia>80){
					return false;
				}
			}
			return true;
		},
		atirou: function(){	 // Função responde a pergunta "Atirou?"
			
			if(this.gatilho && this.contWaitNextFire<1){

				if(this.armas[this.armaAtual].cartucho<=0 && this.armas[this.armaAtual].balas>0){
					this.armas[this.armaAtual].cartucho = this.armas[this.armaAtual].limiterecarga;
					this.estado="recarregando"
					this.frame=0;
					return false; // Não Atirou
				}
				if (this.armas[this.armaAtual].balas>0 || this.armas[this.armaAtual].infinita) {
					// tem balas
					this.estado="atirando"
					this.frame=0;
					if (!this.armas[this.armaAtual].infinita) {
						// Esta arma não tem balas infinitas.
						this.armas[this.armaAtual].balas = this.armas[this.armaAtual].balas-1;
						this.armas[this.armaAtual].cartucho = this.armas[this.armaAtual].cartucho-1;
					}
					if(this.armas[this.armaAtual].repeticao){
						this.contWaitNextFire = this.armas[this.armaAtual].intervalo;
					}else{
						this.gatilho=false;	
						this.contWaitNextFire = 0;
					}
					return true; // Atirou
				}else{
					this.estado="parado"
					this.frame=0;
					this.gatilho=false;	
					this.contWaitNextFire = 0;
					this.armaAtual=this.armaAtual-1;
					if(this.armaAtual<0){
						this.armaAtual=0;
					}
					console.log()
					if(!this.armas[this.armaAtual].porte){
						this.armaAtual = 0;
					}	
					return false; // Não Atirou
				}
			}else{
				this.contWaitNextFire=this.contWaitNextFire-1;
				return false;
			}

		},
		apertaGatilho(varGatilho){
			//console.log("Apertou gatilho "+varGatilho);
			if(varGatilho===true && this.estado!=="atirando"){
				this.gatilho = true;
			}else if(varGatilho===false){
				this.gatilho = false;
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
		},
		capsula: function(){
			return this.armas[this.armaAtual].capsula;
		}
    }
    return actionArma;
}

export {criaArma};
// export default criaArma;