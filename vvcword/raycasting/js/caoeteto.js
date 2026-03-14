// caoeteto.js
// Desenha chão e teto


/* =========================
   CHAO E TETO degrade
========================= */
function criarCaoeTeto(tempctx, tempCanvas) {	
	let meiaTela = (tempCanvas.height / 2);
	const gradChao = tempctx.createLinearGradient(0, meiaTela, 0, tempCanvas.height);
	gradChao.addColorStop(0, "#000");
	gradChao.addColorStop(1, "#333");
	const gradTeto = tempctx.createLinearGradient(0, 0, 0, meiaTela);
	gradTeto.addColorStop(0, "#444");
	gradTeto.addColorStop(1, "#000");
	return {
		rctx:tempctx,
		canvas: tempCanvas,
		meiaTela : meiaTela,
		gradChao : gradChao,
		gradTeto : gradTeto,
		drawGradient: function(){
			this.meiaTela = (this.canvas.height / 2);
			this.rctx.fillStyle = this.gradChao;
			this.rctx.fillRect(0, this.meiaTela, this.canvas.width, this.canvas.height);
			this.rctx.fillStyle = this.gradTeto;
			this.rctx.fillRect(0, 0, this.canvas.width, this.meiaTela);
		},
		drawAnima: function(tempOlhar){
			this.meiaTela = (this.canvas.height / 2)+tempOlhar;

			const tempGradChao = this.rctx.createLinearGradient(0, this.meiaTela, 0, this.canvas.height);
			tempGradChao.addColorStop(0, "#000");
			tempGradChao.addColorStop(1, "#333");
			const tempGradTeto = this.rctx.createLinearGradient(0, 0, 0, this.meiaTela);
			tempGradTeto.addColorStop(0, "#444");
			tempGradTeto.addColorStop(1, "#000");

			this.rctx.fillStyle = tempGradChao;
			this.rctx.fillRect(0, this.meiaTela, this.canvas.width, this.canvas.height);
			this.rctx.fillStyle = tempGradTeto;
			this.rctx.fillRect(0, 0, this.canvas.width, this.meiaTela);
		}
	}
	
}



/*
// CHAO E TETO Textura
function drawFloorAndCeiling(rctx) {

	// Carregar texturas teto e chao.
	const floorTexture = new Image();
	floorTexture.src = "img/material/wolf/matwolfvvc028.jpg";
	const ceilingTexture = new Image();
	ceilingTexture.src = "img/material/wolf/matwolfvvc016.jpg";

	const tempPIXEL = PIXEL;
	for (let y = canvas.height / 2; y < canvas.height; y++) {

		const rowDist = (tempPIXEL * canvas.height) / (2 * (y - canvas.height / 2));

		if(rowDist>60){
			continue;
		}

		const rayDirX0 = Math.cos(player.angle - FOV / 2);
		const rayDirY0 = Math.sin(player.angle - FOV / 2);
		const rayDirX1 = Math.cos(player.angle + FOV / 2);
		const rayDirY1 = Math.sin(player.angle + FOV / 2);

		const stepX = rowDist * (rayDirX1 - rayDirX0) / canvas.width;
		const stepY = rowDist * (rayDirY1 - rayDirY0) / canvas.width;

		let floorX = player.x + rowDist * rayDirX0;
		let floorY = player.y + rowDist * rayDirY0;

		for (let x = 0; x < canvas.width; x++) {

			const cellX = Math.floor(floorX / tempPIXEL);
			const cellY = Math.floor(floorY / tempPIXEL);

			const tx = Math.floor(
				(floorX % tempPIXEL) / tempPIXEL * floorTexture.width
			);
			const ty = Math.floor(
				(floorY % tempPIXEL) / tempPIXEL * floorTexture.height
			);

			// chão
			rctx.drawImage(
				floorTexture,
				tx, ty, 1, 1,
				x, y, 1, 1
			);

			// teto (espelhado)
			rctx.drawImage(
				ceilingTexture,
				tx, ty, 1, 1,
				x, canvas.height - y - 1, 1, 1
			);

			floorX += stepX;
			floorY += stepY;
		}
	}
}
*/




/*
function fundoChapado(rctx) {
	rctx.fillStyle = "#333";
	rctx.fillRect(0, 0, canvas.width, canvas.height / 2);
	rctx.fillStyle = "#666";
	rctx.fillRect(0, canvas.height / 2, canvas.width, canvas.height / 2);
}
*/


export {criarCaoeTeto};
// export default criarCaoeTeto;