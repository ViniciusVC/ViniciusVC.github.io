// Desenha chão e teto

/* =========================
   PLAYER - Definição da posição do player.
========================= */
function criarPlayer(tempctx, tempCanvas) {	
	
	return {
		x: 229,
		y: 234,
		z: 0,        // altura do chão do setor atual
		eye: 25,     // altura da câmera
		dir: -Math.PI / 2,
		sector: null,
		eyeZ: function(){
			// Altura dos olhos relativas ao chão.
		    return this.z + this.eye;
		},
		dadosChaoteto: function(){
			// Informações para gerar o chão com textura.
		    return {
				x: this.x,
				y: this.y,
				dir: this.dir,
				eyeZ: this.eyeZ()
			}
		},
		teste: function(){
			console.log("x:" + this.x + " y:" + this.y)
		}
	}
}



export {criarPlayer};