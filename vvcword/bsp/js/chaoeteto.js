// chaoeteto.js 
// Desenha chão e teto
/* =========================
   CHAO E TETO degrade
========================= */
function criarChaoeTeto(tempctx, tempCanvas, texturesTemp) {	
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
		floorTextureData: null,
		floorTexWidth: 64,
		floorTexHeight: 64,
		textureChao: texturesTemp,//'img/material/wolf/matwolfvvc001.jpg',
		screenBuffer: null,
		screenData: null,
		drawGradient: function(){
			this.meiaTela = (this.canvas.height / 2);
			this.rctx.fillStyle = this.gradChao;
			this.rctx.fillRect(0, this.meiaTela, this.canvas.width, this.canvas.height);
			this.rctx.fillStyle = this.gradTeto;
			this.rctx.fillRect(0, 0, this.canvas.width, this.meiaTela);
		},
		computeFloorWorld: function(screenX, screenY, floorHeight, playerEyeZ) {
			// Função de Floor Casting Ultra Rápida
			// comum às várias rotinas de floor casting
			// calcula coordenadas de mundo para um pixel do piso
			// baseado em player.pos/dir e na distância vertical
			// esta função envolve matemática de projeção e é um bom candidato a virar um arquivo próprio
			const distZ = playerEyeZ - floorHeight;
			const rowDistance = (160 * distZ) / (screenY - 100);
			// a projeção deve incluir deslocamento horizontal da coluna
			const cosDir = Math.cos(-player.dir);
			const sinDir = Math.sin(-player.dir);
			const xOffset = (screenX - 160) / 160;
			const lx = cosDir * rowDistance - sinDir * xOffset * rowDistance;
			const ly = sinDir * rowDistance + cosDir * xOffset * rowDistance;
			return { worldX: player.x + lx, worldY: player.y + ly };
		},
		renderFloorOptimized: function(screenX, yStart, yEnd, floorHeight) {
			// variação de floor casting que escreve diretamente no buffer
			// usada quando há cache de textura; mantém código separado mas
			// poderia estar junto com renderFloorScanline em módulo de piso.
			// Não está sendo usada no momento.
			const tex = textures[3];
			if (!tex || !tex.complete) return;

			for (let screenY = yStart; screenY < yEnd; screenY++) {
				const { worldX, worldY } = computeFloorWorld(screenX, screenY, floorHeight, player.eyeZ());
				const tx = Math.floor(worldX) & 63;
				const ty = Math.floor(worldY) & 63;
				screenData[screenY * 320 + screenX] = 0xFF666666; // placeholder
			}
		},
		renderFloorScanline: function(screenX, yStart, yEnd, floorHeight, playerTemp) {
			
			// Controles: vetor de frente e vetor de 'direita' baseados em dir
			const dirtemp = playerTemp.dir + Math.PI / 2
			
			// --- RENDERIZAÇÃO DO CHÃO (SCANLINE) ---

			//if (!this.floorTextureData) { if (!this.cacheFloorTexture(textures[3])) return; }
			if (!this.floorTextureData) { if (!this.cacheFloorTexture()) return; }
			
			const distZ = playerTemp.eyeZ - floorHeight;

			// usar a mesma convenção de rotação das paredes (ângulo negativo)
			const cosDir = Math.cos(-dirtemp);
			const sinDir = Math.sin(+dirtemp);

			for (let y = yStart; y < yEnd; y++) {
				// Distância baseada na linha Y da tela
				const rowDistance = (160 * distZ) / (y - 100);
				if (rowDistance < 0) continue;

				// Projeção corrigida para o ângulo da coluna X
				const xOffset = (screenX - 160) / 160;
				const worldX = playerTemp.x + (cosDir * rowDistance + sinDir * xOffset * rowDistance);
				const worldY = playerTemp.y + (sinDir * rowDistance - cosDir * xOffset * rowDistance);

				const tx = Math.floor(worldX % 64 + 64) % 64;
				const ty = Math.floor(worldY % 64 + 64) % 64;

				const offset = (ty * 64 + tx) * 4;

				// Desenhar os pixes da imagem no chão. 
				this.rctx.fillStyle = `rgb(${this.floorTextureData[offset]},${this.floorTextureData[offset+1]},${this.floorTextureData[offset+2]})`;
				this.rctx.fillRect(screenX, y, 1, 1);
			}
		},
		cacheFloorTexture: function() {
			// carregamento e cache de textura de piso para leitura de pixels
			// poderia ser movida para um módulo `floor.js` ou `textures.js`

			// Verifica se a imagem existe e se já foi carregada pelo navegador
			if (!this.textureChao || !this.textureChao.complete || this.textureChao.naturalWidth === 0) return false;

			const tempCanvas = document.createElement("canvas");
			this.floorTexWidth = this.textureChao.width;
			this.floorTexHeight = this.textureChao.height;
			tempCanvas.width = this.floorTexWidth;
			tempCanvas.height = this.floorTexHeight;
			
			const tempCtx = tempCanvas.getContext("2d");
			tempCtx.drawImage(this.textureChao, 0, 0);
			
			// Pegamos os dados brutos (RGBA)
			this.floorTextureData = tempCtx.getImageData(0, 0, this.floorTexWidth, this.floorTexHeight).data;
			return true;
		},
		// cria e prepara buffer de pixel para operações aceleradas
		prepareBuffer: function() {
			screenBuffer = ctx.createImageData(320, 200);
			// Criamos uma visão de 32 bits para facilitar a es crita de cores (RGBA)
			screenData = new Uint32Array(screenBuffer.data.buffer);
		}
	}
}

export {criarChaoeTeto};