
import { SubtraiTIPO, RegraTIPO, PIXEL } from "./regradositens.js";
import { fase } from "./fases.js";
import { criaInterface } from './interface.js';
import { criaArma } from './arma.js';
import {criarCaoeTeto} from "./caoeteto.js";


/* =========================
   CANVAS
========================= */
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = 900; //window.innerWidth;
canvas.height = 300; //window.innerHeight;

/* =========================
   audio
========================= */
const idAudioAmbiente = document.getElementById("idAudioAmbiente");
const idAudioFX = document.getElementById("idAudioFX");

/* =========================
   CONSTANTES
========================= */
const FOV = Math.PI / 3; // Ângulo de visão do jogador (π/3 = 60°)
const NUM_RAYS = canvas.width; // Número de raios a serem lançados (1 por pixel horizontal para melhor qualidade)
const MAX_DEPTH = 20; // Distância máxima que um raio pode percorrer antes de ser considerado "infinito" (ajuste conforme necessário)

var pause = true;
let zBuffer = []; // Distanci até o objeto solido mais próximo.
var DivIntro;
var stnUrlImg;
var faseAtual;
var info = { nomeDaFase: "0", universo: "Wolf", }

/* =========================
   PLAYER
========================= */
const player = {
	x: PIXEL * 1.5,
	y: PIXEL * 1.5,
	angle: 0,
	speed: 5,
	rot: 0.02 // Rotação basica.
};


const randomNumber = [14, 7, 2, 11, 5, 13, 4, 1, 8, 10, 3, 12, 6, 0, 16, 9, 15]
var randomNumberPont = 0

function initRandomNumber(){
	// Unico valor realmente randomico.
  	randomNumberPont = Math.floor(Math.random() * (10 - 0) + 0);
	console.log("Sorteio randomico real  : "+randomNumberPont);
}

function usarRandom() {
	if (randomNumberPont < 16) {
		randomNumberPont++
	} else {
		randomNumberPont = 0; //randomNumberPont-16;//-17
	}
	return randomNumber[randomNumberPont]
}


/* =========================
   INPUT
========================= */
const keys = {}; // Armazenar o estado das teclas (pressionada ou não) para permitir múltiplas teclas ao mesmo tempo.


/* =========================
   Tipo de item no mapa
========================= */
function WhatIsIt(x, y) {
	try {		
		const mx = Math.floor(x / PIXEL); //PIXEL_SIZE
		const my = Math.floor(y / PIXEL);
		return faseAtual[my]?.[mx][0]; //return map[my]?.[mx];
	} catch (error) {
		console.error("Erro em WhatIsIt para coordenadas x: " + x + ", y: " + y);
		return false; 
	}
}


/* =========================
   Posição no tabuleiro
========================= */
function retornLinhColunTabule(x, y) {
	const mx = Math.floor(x / PIXEL); //PIXEL_SIZE
	const my = Math.floor(y / PIXEL);
	return [mx, my]; //return map[my]?.[mx];
}


/* =========================
   COLISÃO COM PAREDE
========================= */
function isWall(x, y) {
	// não está em uso.
	const mx = Math.floor(x / PIXEL); //PIXEL_SIZE
	const my = Math.floor(y / PIXEL);
	return faseAtual[my]?.[mx][1] !== 0;//return map[my]?.[mx];
}


function segurouGatilho() {
	//if (arma){
		arma.apertaGatilho(true);
		//codigodetiro();
	//}
}

function soltouGatilho() {
	//if (arma){
		arma.apertaGatilho(false);
	//}
}



/* =========================
   Actinon
========================= */
const keyMap = {}
const onDocumentKey = (e) => {
	keyMap[e.code] = e.type === 'keydown';
	//console.log(e.code + " " + e.type);
}

/*
document.addEventListener('mousedown', segurouGatilho, false);
document.addEventListener('mouseup', soltouGatilho, false);
document.addEventListener('keydown', onDocumentKey, false);
document.addEventListener('keyup', onDocumentKey, false);
*/

function move() {
	if (keyMap['KeyW']) {
		moverPersonagem("moveForward", 10);
	} else if (keyMap['KeyS']) {
		moverPersonagem("moveForward", -10);
	} else if (keyMap['KeyA']) {
		moverPersonagem("moveRight", -10);
	} else if (keyMap['KeyD']) {
		moverPersonagem("moveRight", 10);
	} else if (keyMap['ArrowUp']) {
		moverPersonagem("moveForward", 5);
	} else if (keyMap['ArrowDown']) {
		moverPersonagem("moveForward", -5);
	} else if (keyMap['ArrowLeft']) {
		moverPersonagem("moveRight", -10);
	} else if (keyMap['ArrowRight']) {
		moverPersonagem("moveRight", 10);
	} else if (keyMap['KeyQ']) {
		//moverPersonagem("gira", -0.05);
		girarPersonagem(-0.02)
	} else if (keyMap['KeyE']) {
		//moverPersonagem("gira", 0.05);
		girarPersonagem(0.02)
	} else if (keyMap['Digit1']) {
		arma.mudarArma(1);
	} else if (keyMap['Digit2']) {
		arma.mudarArma(2);
	} else if (keyMap['Digit3']) {
		arma.mudarArma(3);
	} else if (keyMap['Digit4']) {
		arma.mudarArma(4);
	} else if (keyMap['Digit5']) {
		arma.mudarArma(5);
	} else if (keyMap['Digit6']) {
		arma.mudarArma(6);
	}else if (keyMap['Digit7']) {
		arma.mudarArma(7);
	}else if (keyMap['Digit8']) {
		arma.mudarArma(8);
	}else if (keyMap['Digit9']) {
		arma.mudarArma(9);
	}else if (keyMap['Digit0']) {
		arma.mudarArma(0);
	}else if (keyMap['KeyT']) {
		arma.apertaGatilho(true);
	}else if (keyMap['KeyY']) {
		arma.apertaGatilho(false);
	}else if (keyMap['KeyP']) {
		funPause(true);
	}
}


/* =======================
   TIRO (raycast central)
======================= */
function codigodetiro() {
	
	
	//tocaSomFX("wolfenstein_soldado.m4a");
	//tocaSomFX("gunshot.wav");
	//tocaSomFX("wolfenstein_tiro.m4a");

	gameInterface.claraoTiro();
	arma.atirou();
	console.log("Tiro");
	const centerRay = Math.floor(canvas.width / 2);

	spritesDoMapa.forEach(e => {
		if (!e.alive || e.tipo=="decoracaodestroi") return;

		// Pode ser otimizado usando o zBuffer, mas isso é mais simples de entender.
		const dx = e.y - player.x;
		const dy = e.x - player.y;
		const dist = Math.sqrt(dx * dx + dy * dy);

		let angle = Math.atan2(dy, dx) - player.angle;
		while (angle < -Math.PI) angle += Math.PI * 2;
		while (angle > Math.PI) angle -= Math.PI * 2;

		if (Math.abs(angle) < 0.05 && dist < zBuffer[centerRay]) {
			// Angulo do tio menor que 0.05 
			// & A diancia é menor que a Distanci até o objeto solido mais próximo.
			console.log("Acertou [" + e.casa + "]" + e.tipo);
			if(e.tipo=="inimigo"){
				if(olhar<80 && arma.alcance(dist)){ 
					if(olhar>10 || arma.armaAtual>2){
						pontos += e.inimigoAtingido(2);	
					}else{
						pontos += e.inimigoAtingido(1);
					}
				}
			}else if(e.tipo=="decoracaosenario" && arma.alcance(dist)){
				pontos += e.destroeDecoracao();
			}
		}
	});

};

function girarPersonagem(velocidade) {	
		player.angle += velocidade;
}


/* =========================
   MOVIMENTO
========================= */
function moverPersonagem(direcao, velocidade) {
	//if (direcao == "gira") {girarPersonagem(velocidade);}

	if (direcao == "moveForward") {
		// andando para frente ou para trás.
		let nx = player.x + Math.cos(player.angle) * velocidade;//player.speed;
		let ny = player.y + Math.sin(player.angle) * velocidade;//player.speed;

		const mx = Math.floor(nx / PIXEL); //Encontrar casa do mapa para nova posição.
		const my = Math.floor(ny / PIXEL);

		if (faseAtual[my]?.[mx][1] !== 0) { 
			// Bateu em algo, verificar se é porta para abrir.
			abrirPorta(my, mx);
		} else{
			// Não bateu em nada, pode andar.
			trataColid(nx, ny, my, mx);
			// aplicar nova posição.
			player.x = nx; 
			player.y = ny;
		}

	} else if (direcao == "moveRight") {
		// andando de lado, o angulo é deslocado em 90° (1.5 radianos)
		if (velocidade > 0) {
			let nx = player.x + Math.cos(player.angle + 1.5) * player.speed;
			let ny = player.y + Math.sin(player.angle + 1.5) * player.speed;

			const mx = Math.floor(nx / PIXEL); //Encontrar casa do mapa para nova posição.
			const my = Math.floor(ny / PIXEL);

			if (faseAtual[my]?.[mx][1] !== 0) { 
				// Bateu em algo, verificar se é porta para abrir.
				abrirPorta(my, mx);
			}else{
				// Não bateu em nada, pode andar.
				trataColid(ny, nx, my, mx);
				// aplicar nova posição.
				player.x = nx; 
				player.y = ny
			}
		} else {
			let nx = player.x - Math.cos(player.angle + 1.5) * player.speed;
			let ny = player.y - Math.sin(player.angle + 1.5) * player.speed;
			
			const mx = Math.floor(nx / PIXEL); //Encontrar casa do mapa para nova posição.
			const my = Math.floor(ny / PIXEL);

			if (faseAtual[my]?.[mx][1] !== 0) { 
				// Bateu em algo, verificar se é porta para abrir.
				abrirPorta(my, mx);
			}else{
				// Não bateu em nada, pode andar.
				trataColid(nx, ny, my, mx);
				// aplicar nova posição.
				player.x = nx; 
				player.y = ny 
			}
		}
	} 

}


function trataColid(nx, ny, my, mx){
	// Verificar colisão em x e y separadamente para evitar "grudar" nas paredes.

	if(spritesDoMapa === undefined){
		console.error("spritesDoMapa não definido em trataColid");
		return;
	}

	const itemPosit = retornLinhColunTabule(nx, ny); // Posição do item no mapa, para verificar se é porta, inimigo, objeto ou decoracao.
	if (faseAtual[my][mx][0] == 102) {
		funPause(true);
		alert("Parabéns! Fim de fase. Próxima fase em breve!");
	}else{
		spritesDoMapa.forEach(sprite => {
			if (sprite.casa[0] == my && sprite.casa[1] == mx) {
				if (sprite.tipo == "objetos" && sprite.alive){
					console.log("Coletar item: " + sprite.game);
					if (sprite.game == "energia") {
						if (energia < 100) {
							energia += sprite.tipoObjeto*10; // Aumenta energia baseado no tipo do objeto.
							sprite.alive = false;
						}
						if (energia > 100) {
							energia = 100;
						}
					} else if (sprite.game == "arma") {
						if (sprite.tipoObjeto == 16) {
							arma.pegaArma(1);
						} else if (sprite.tipoObjeto == 17) {
							arma.pegaArma(2);
							arma.pegarMunicao(10);
						} else if (sprite.tipoObjeto == 18) {
							arma.pegaArma(3);
							arma.pegarMunicao(10);
						} else if (sprite.tipoObjeto == 19) {
							arma.pegaArma(4);
							arma.pegarMunicao(10);
						}else if (sprite.tipoObjeto == 20) {
							arma.pegaArma(5);
							arma.pegarMunicao(10);
						}else if (sprite.tipoObjeto == 21) {
							arma.pegaArma(6);
							arma.pegarMunicao(10);
						}
						pontos += sprite.tipoObjeto; // Aumenta pontos baseado no tipo do objeto.
						sprite.alive = false;
					} else if (sprite.game == "municao") {
						if(arma.pegarMunicao(sprite.tipoObjeto*10)){
							pontos += sprite.tipoObjeto; // Aumenta pontos baseado no tipo do objeto.
							sprite.alive = false;
						}
					} else if (sprite.game == "pontos") {
						pontos += sprite.tipoObjeto; // Aumenta pontos baseado no tipo do objeto.
						sprite.alive = false;
					} else if (sprite.game == "chave") {
						pontos += sprite.tipoObjeto; // Aumenta pontos baseado no tipo do objeto.
						sprite.alive = false;
					}
					
				}else if (sprite.tipo == "inimigo") {
					let dano = sprite.colide(15); // 15 é o dano do inimigo cão.
					if(dano > 0){
						energia = energia - dano; //stnUrlImg.inimigo[sprite.tipoInimigo].dano;
						if(energia < 0){
							energia = 0;
							funPause(true);
						}
					}
				}
			}
		});
	} 


}


/* =========================
   RAYCAST + TEXTURA
========================= */
function castRays(olharRay) {
	let rayAngle = player.angle - FOV / 2;
	const step = FOV / NUM_RAYS;
	zBuffer = new Array(NUM_RAYS).fill(Infinity); // Distanci até o objeto solido mais próximo.


	for (let i = 0; i < NUM_RAYS; i++) {
		

		let depth = 0;
		let hit = false; // O raio ainda não bateu em nada.

		// Calcular o seno e cosseno do ângulo do raio
		const sin = Math.sin(rayAngle); 
		const cos = Math.cos(rayAngle);

		while (!hit && depth < MAX_DEPTH) {
			depth += 0.05;
			
			const x = player.x + cos * depth * PIXEL;
			const y = player.y + sin * depth * PIXEL;

			let tempLinColTabul = retornLinhColunTabule(x, y);

			let tempTexture = WhatIsIt(x, y);

			if (tempTexture == 0) {
				// Nada aqui.
				hit = false; // O raio de luz passa por aqui, não tem parede para desenhar.
			
			} else if (RegraTIPO(tempTexture) === "inimigo" || RegraTIPO(tempTexture) === "objetos" || RegraTIPO(tempTexture) === "decoracaosenario" || tempTexture == 102 || RegraTIPO(tempTexture) === "inimigo") {
				//tempTexture == 101 "Inicio da faze!"
				//tempTexture == 102 "Final da faze");
				hit = false; // O raio de luz passa por aqui, não tem parede para desenhar.
				tempTexture = 0;
			
			} else if (RegraTIPO(tempTexture) === "porta") {
			
					if(desenharPorta(i, tempTexture, depth, rayAngle, x, y, olharRay,0, ctx, tempLinColTabul[0], tempLinColTabul[1], faseAtual[tempLinColTabul[1]][tempLinColTabul[0]][2])){
						hit = true; // Raio de luz bate aqui.
						console.log("Parte da porta aberta");
					}else{
						depth += 0.05;
						//hit = false; // O raio de luz passa por aqui, não tem parede para desenhar.
						continue;
					}
				//}
			} else if (RegraTIPO(tempTexture) === "solidos") {
				hit = true; // Raio de luz bate aqui.
				desenharParede(i, tempTexture, depth, rayAngle, x, y, olharRay,0, ctx);
			}
		}
		rayAngle += step;
	}
}



function abrirPorta(my, mx) {
	// linha, coluna : posição real.
	const tempTipo = faseAtual[my][mx][0];
	if (RegraTIPO(tempTipo) === "porta" && faseAtual[my][mx][1] === 1) {
		tocaSomFX("wolfenstein_porta.m4a");
		portaAtualAbrindo = [my,mx];
		//faseAtual[my][mx][2] = faseAtual[my][mx][2]-1;	
	}
}

var portaAtualAbrindo = [];


function calculaPorta(){
	// A cada loop uma porta pode estar abrindo. 
	if (portaAtualAbrindo.length === 0){
		// Nenhuma porta seelecionada para abrir.
		return;
	} 
	const my = portaAtualAbrindo[0]; // Cordenada y da porta
	const mx = portaAtualAbrindo[1]; // Cordenada x da porta
	if(faseAtual[my][mx][1]===0 || faseAtual[my][mx][2]<4){
		// Porta aberta, o raio de luz passa por ela e o personagem não irá colidir.
		faseAtual[my][mx][1]=0; // aberto
		portaAtualAbrindo=[];
		return; 
	}

	faseAtual[my][mx][2] = faseAtual[my][mx][2]-1; 	// Porta abrindo.
}



/* =============================
   Desenha uma fatia da porta
================================ */
function desenharPorta(colunRenderAtual, tempTexture, depth, rayAngle, x, y, tempOlhar, aumentaParede, rctx, mx, my, vaoPorta) {
	// desenha a coluna da porta visivel para este ráio. 

	// calcular posição local dentro do tile
	const codPorta = tempTexture - SubtraiTIPO("porta");

	const localX = (x % PIXEL + PIXEL) % PIXEL;
	const localY = (y % PIXEL + PIXEL) % PIXEL;
	// Isso diz onde o raio está dentro da célula.

	const PORTA_MAX = 50;

	// calcular abertura real da porta
	const abertura = faseAtual[my][mx][2] / PORTA_MAX; // quanto a porta abriu (0 = aberta, 1 = fechada)
	const deslocamento = PIXEL * (1 - abertura); // deslocamento da textura
	
	let texX
	if (codPorta===1 || codPorta===4){
		// posição final da textura
		texX = Math.floor(localY - deslocamento); // const texX = Math.floor((x + y) % PIXEL);	
	}else if (codPorta===2 || codPorta===5){
		// posição final da textura
		texX = Math.floor(localX - deslocamento); // const texX = Math.floor((x + y) % PIXEL);
	}

	// Se já passou da porta → raio atravessa
	if(texX < 0){
		desenharTrilho(colunRenderAtual, depth, rayAngle, stnUrlImg.urlImgPorta[3], texX, rctx)
	    return false;
	}

	const ImgPorta =  stnUrlImg.urlImgPorta[codPorta] // Imagem da porta.
	const dist = depth * Math.cos(player.angle - rayAngle);
	const tamanhoAltura = (PIXEL * canvas.height) / (dist * PIXEL);

	// só bloquear/z-bufferizar esta coluna se a fatia da porta realmente existir
	zBuffer[colunRenderAtual] = dist * PIXEL; // Distanci até o objeto solido mais próximo.

	const umQuarto = tamanhoAltura/4;
	const larguraEsticar = 1 // Sobreposição de desenho.
	const positAltura = canvas.height / 2 - tamanhoAltura / 2 // Posição altura

	//-DESENHAR-PORTA------------------------
	rctx.drawImage(
		ImgPorta, // Imagem da parede.
		
		texX,  // corte horisontal do sprite. 1 pixel.
		0, // cote vertical do sprite. 0= imagem não é cortada verticalmente.	
		
		1, // A largura da imagem recortada. (1 pixel, porque é a coluna que esta sendo renderizada)
		ImgPorta.height, // A altura da imagem recortada. (largura)

		colunRenderAtual, // Posição horizontal (referente a tela).
		positAltura+tempOlhar-aumentaParede-umQuarto, // Posição vetical (referente a tela).
		
		larguraEsticar, // A largura da imagem a ser usada (esticar ou reduzir a imagem).
		tamanhoAltura+aumentaParede+umQuarto // A altura da imagem a ser usada (esticar ou reduzir a imagem).
	);

	//-Escurecer-portas-distantes---------------
	const fog = dist / 10;
	rctx.fillStyle = `rgba(0,0,0,${fog})`;
	rctx.fillRect(
		colunRenderAtual,
		positAltura+tempOlhar-aumentaParede-umQuarto,
		larguraEsticar, 
		tamanhoAltura+aumentaParede+umQuarto
	);

	return true;
}


function desenharTrilho(coluna, depth, rayAngle, img, texX, ctx){
	const dist = depth * Math.cos(player.angle - rayAngle);
	const altura = (PIXEL * canvas.height) / (dist * PIXEL);
	const posY = canvas.height/2 - altura/2;
	ctx.drawImage(
		img,
		texX, 0, 1, img.height,
		coluna,
		posY,
		3,
		altura
	);
}


/* =============================
   Desenha uma fatia da PAREDE
================================ */
function desenharParede(colunRenderAtual, tempTexture, depth, rayAngle, x, y, tempOlhar, aumentaParede, rctx) {
	//const tempOlhar = 100;
	//const aumentaParede = 0

	tempTexture = tempTexture - SubtraiTIPO("solidos");
	const dist = depth * Math.cos(player.angle - rayAngle);
	zBuffer[colunRenderAtual] = dist * PIXEL; // Distanci até o objeto solido mais próximo.
	const tamanhoAltura = (PIXEL * canvas.height) / (dist * PIXEL);
	const texX = Math.floor((x + y) % PIXEL);
	const umQuarto = tamanhoAltura/4;
	// colunRenderAtual = altera largura da imagem
	// tamanhoAltura = Tamanho da altura da parede.
	const limite = 3 // Sobreposição de desenho.
	const positAltura = canvas.height / 2 - tamanhoAltura / 2 // Posição altura
	const posicaoVetical = positAltura+tempOlhar-aumentaParede-umQuarto

	//-DESENHAR-Porta------------------
	rctx.drawImage(
		stnUrlImg.urlImgMat[tempTexture],  // Imagem da parede.
		texX,  // corte horisontal do sprite. 1 pixel.
		0,  // cote vertical do sprite. 0= imagem não é cortada verticalmente.	
		1, // A largura da imagem recortada. (1 pixel, porque é a coluna que esta sendo renderizada)
		stnUrlImg.urlImgMat[tempTexture].height,  // A altura da imagem recortada. (largura)
		colunRenderAtual, // Posição horizontal (referente a tela).
		posicaoVetical, // Posição vetical (referente a tela).
		limite,  // A largura da imagem a ser usada (esticar ou reduzir a imagem).
		tamanhoAltura+aumentaParede+umQuarto // A altura da imagem a ser usada (esticar ou reduzir a imagem).
	);

	//-Escurecer-paredes-distantes-------
	const fog = dist / 10;
	rctx.fillStyle = `rgba(0,0,0,${fog})`;
	//rctx.fillStyle = `rgba(0,0,0,0.9)`;
	rctx.fillRect(
		colunRenderAtual,
		positAltura+tempOlhar-aumentaParede-umQuarto,
		limite, 
		tamanhoAltura+aumentaParede+umQuarto
	);

}

/* =============================
   Desenha uma fatia de SPRITE
================================ */
function desenharSprites(tempSprites, TempStnImg, renderCtx, varCanvas, varzBuffer, tempOlhar, animaImpar) {

	// calcula distância
	tempSprites.forEach(s => {
		const dx = s.y - player.x;
		const dy = s.x - player.y;
		s.dist = dx * dx + dy * dy;
		s.jaAnimado = false;
	});

	// ordena (longe → perto)
	tempSprites.sort((a, b) => b.dist - a.dist);

	// desenha
	tempSprites.forEach(sprite => {
		if (!sprite.alive) return;

		const dx = sprite.y - player.x;
		const dy = sprite.x - player.y;

		const dist = Math.sqrt(dx * dx + dy * dy);
		let angle = Math.atan2(dy, dx) - player.angle;
		while (angle < -Math.PI) angle += Math.PI * 2;
		while (angle > Math.PI) angle -= Math.PI * 2;

		if (Math.abs(angle) > FOV / 2) return; // Sprite fora do campo de visão, não desenha.

		const size = (PIXEL * varCanvas.height) / dist; // Tamanho do personagem
		const screenX = (angle + FOV / 2) / FOV * varCanvas.width;
		const drawX = Math.floor(screenX - size / 2);
		const drawY = Math.floor(varCanvas.height / 2 - size / 2);

		for (let x = 0; x < size; x++) {
			const col = drawX + x;
			if (
				col >= 0 &&
				col < varCanvas.width &&
				dist < varzBuffer[col]
			) {
				let heightSprite = 10;
				let widthSprite = 10;
				let tempSprite
				let difTamanho = 0;
				//let tempSprite = TempStnImg.inimigo[1].parado.img[0].src // string
				//[sprite.estado]

				if(sprite.tipo === "inimigo"){
					difTamanho = 20;
					if(animaImpar && sprite.jaAnimado==false){

						if(dist<=200){
							sprite.ativa();	// Se muito perto o inimigo percebe sua presenca.
						}
						
						sprite.jaAnimado=true; // Se já verificou uma faixa do inimigo ignorar ele nas outras faixas.
						
						let tempRandom = usarRandom(); // Joga dado.
						sprite.anima(tempRandom, player.x, player.y);

						if(sprite.estado !== "morrendo"){
							/*
							if(sprite.y<player.x){
								sprite.y = sprite.y + 1;
							}else if(sprite.y>player.x){
								sprite.y = sprite.y - 1;
							}

							if(sprite.x<player.y){
								sprite.x = sprite.x + 1;
							}else if(sprite.x>player.y){
								sprite.x = sprite.x - 1;
							}
							*/
							if(sprite.estado == "atacando" && sprite.frame == 2 && sprite.tipoInimigo!==2){ // Cão não a taca a distancia.
								
								let dano = sprite.dano
								if(tempRandom<8){
									dano = 1;
								}
								energia = energia - dano; // Levou um tiro. (sprite.dano*tempRandom)
								if(energia < 0){
									energia = 0;
									funPause(true);
								}
							}
						}
					}

					try {
						tempSprite = TempStnImg.inimigo[sprite.tipoInimigo][sprite.estado].img[sprite.frame];
						heightSprite = sprite.altura; //53; // tempSprite.height
						widthSprite = sprite.largura; //53;

					} catch (error) {
						console.error("Erro ao acessar sprite inimigo: " + sprite.tipoInimigo + " " + sprite.estado + " " + sprite.frame);
						return;
					}
					
				}else if(sprite.tipo == "decoracaosenario"){
						tempSprite = TempStnImg.urlImgCenari[sprite.tipoDecoracao];
						heightSprite = tempSprite.height;
						widthSprite = tempSprite.width;
					
				}else if(sprite.tipo == "decoracaodestroi"){
					tempSprite = TempStnImg.urlImgCenariDestroi[sprite.tipoDecoracao];
					heightSprite = tempSprite.height;
					widthSprite = tempSprite.width;
				}else if(sprite.tipo == "objetos"){	
					tempSprite = TempStnImg.urlImgObjs[sprite.tipoObjeto];
					heightSprite = tempSprite.height;
					widthSprite = tempSprite.width;
					
				}else{
					//tempSprite = TempStnImg.inimigo[sprite.tipoInimigo][sprite.estado].img[sprite.frame];
				}

				if(!tempSprite || tempSprite==undefined){
					console.log("Sprite sem imagem: " + sprite.tipo + " " + sprite.tipoDecoracao + " " + sprite.estado);
					return;
				}
				const texX = Math.floor(x * tempSprite.width/ size); // Posição lateral

			try{
				renderCtx.drawImage(
						tempSprite, // Imagem do sprite.
						
						texX, // corte horisontal do sprite. 1 pixel.
						0, // cote vertical do sprite. 0= imagem não é cortada verticalmente.	
					
						1, // A largura da imagem recortada. (1 pixel, porque é a coluna que esta sendo renderizada)
						heightSprite, // A altura da imagem recortada. (largura)
						
						col, // Posição horizontal (referente a tela).
						drawY+tempOlhar+difTamanho, // Posição vetical (referente a tela).
						
						1, // A largura da imagem a ser usada (esticar ou reduzir a imagem).
						size-difTamanho // A altura da imagem a ser usada (esticar ou reduzir a imagem).
				);
			}catch(e){
				console.error(e);
			}
			

			}
		};
	});
}


/*
function normalizeAngle(angle) {
	while (angle < -Math.PI) angle += Math.PI * 2;
	while (angle > Math.PI) angle -= Math.PI * 2;
	return angle;
}


function testImagem(rctx) {
	const enemyTexture = new Image();
	enemyTexture.src = "img/inimigos/wolf/azul_andando_1.png";

	rctx.drawImage(
		enemyTexture, // img
		5, // horizontal
		50, // vertical
		100, //width
		200	// height
	);
	const enemies = { x: (5 + 0.5) * PIXEL, y: (5 + 0.5) * PIXEL }
	const dx = player.x;
	const dy = player.y;
	const distance = Math.sqrt(dx * dx + dy * dy);
	const spriteSize = (PIXEL / distance) * canvas.height;
	const drawX = Math.floor(screenX - spriteSize / 2);
	const drawY = Math.floor(canvas.height / 2 - spriteSize / 2);

	rctx.drawImage(
		enemyTexture, // img
		5, // horizontal
		0, // vertical
		1,
		enemyTexture.height,
		drawX,
		drawY,
		1,
		spriteSize
	);


	// 	ctx.drawImage(img, horizontal, vertical, width, height);	
}
*/

var varSomAtivo = true;

function tocaSomAmbiente(varSom) {
	varSom = "sons/" + varSom;
	console.log("tocaSomAmbiente(" + varSom + ")")
	if (varSomAtivo) {
		// Tocar-som-ambiente---------------------------------
		idAudioAmbiente.src = varSom;
		idAudioAmbiente.volume = 0.2;
		idAudioAmbiente.play().catch(error => {
			console.error("Error ao tocar som ambiente! Ignore este erro.");
			console.error(error);
		});
	}
}

function tocaSomFX(varSom) {
	varSom = "sons/" + varSom;
	console.log("tocaSomFX(" + varSom + ")")
	if (varSomAtivo) {
		// Tocar som efeito sonoro.
		idAudioFX.src = varSom;
		idAudioFX.play().catch(error => {
			console.error("Error ao tocar som FX! Ignore este erro.");
		});
	}
}

function funReturnGame() {
	if(!iniciado){
		initControlMouse();
	}
	canvas.requestPointerLock() // solicitar o bloqueio do ponteiro em um elemento de tela
	//loop();
}

function funPause(tempPause){
	pause = tempPause;
	if(!tempPause){
		let DivOverlay = document.getElementById("overlay");
		DivOverlay.style.display = "none"; //Esconder Janela de Informações.
	}else{
		let DivOverlay = document.getElementById("overlay");
		DivOverlay.style.display = "block"; //Esconder Janela de Informações.
	}
}


function lockChangeAlert(){
	if (document.pointerLockElement === canvas || document.mozPointerLockElement === canvas) {
		console.log("PointerLockElement ligado. Capiturando dados do mouse.", 0);
		funPause(false);
	} else {
		console.log("PointerLockElement desligado. Não está capiturando dados do mouse.", 0);
		funPause(true);
	}
}

var iniciado = false;

function initControlMouse() {
	iniciado = true;
	window.onkeydown = e => keys[e.key.toLowerCase()] = true;
	window.onkeyup = e => keys[e.key.toLowerCase()] = false;

	console.log("initControlMouse()", 0);
	document.addEventListener('mousedown', segurouGatilho, false);
	document.addEventListener('mouseup', soltouGatilho, false);
	document.addEventListener('keydown', onDocumentKey, false);
	document.addEventListener('keyup', onDocumentKey, false);
	document.addEventListener('mousemove', updatePosition, false); //Moveu o Mouse.
	document.addEventListener('pointerlockchange', lockChangeAlert, false); //PointerLockAPI Mudou de estado.
	document.addEventListener('mozpointerlockchange', lockChangeAlert, false); //PointerLockAPI Mudou de estado.
	document.addEventListener('pointerlockerror', lockChangeAlert, false); //Erro no PointerLockAPI. 
	document.addEventListener('mozpointerlockerror', lockChangeAlert, false); //Erro no PointerLockAPI.     
}

function updatePosition(e) {
	// Movendo mouse.
	let PLockAPIX = e.movementX;
	let PLockAPIY = e.movementY;
	if (PLockAPIX !== 0) {
		// Olhar para os lados.
		girarPersonagem(PLockAPIX/1000);
	}
	if (PLockAPIY !== 0) {
		// Olhar para cima e para baixo.
		moverOlhar(PLockAPIY*-1);
	}
}

var olhar = 0;
function moverOlhar(tempOlhar){
	olhar = olhar + tempOlhar
	if(olhar>150){
		olhar=150;
	}else if(olhar<-150){
		olhar=-150;
	}
}


function fullScreen() {
	if (!FullScreenAtivo) {
		FullScreenAtivo = true // Guardar estado da tela
		document.documentElement.requestFullscreen(); // Colocar em tela cheia
	} else {
		FullScreenAtivo = false // Guardar estado da tela
		document.exitFullscreen(); // Sair da tela cheia.
	}
}



var milliseconds = 0;
var animaImpar = true;

/* =========================
   LOOP
========================= */
function loop() {
	let now = new Date();
	let newMilliSeconds = now.getMilliseconds();
	const intervalo = 50; // 50ms = 20fps. 1000ms / 50ms = 20fps. Quanto menor o intervalo, mais fluida a animação, mas mais pesada para o processador.
	if(pause){
		console.log("Pausado...")
	}else if (newMilliSeconds - milliseconds > intervalo || milliseconds - newMilliSeconds > intervalo) {
		if(animaImpar){
			animaImpar=false;
		}else{
			animaImpar=true;
		}

		if(arma.atirou()){
			codigodetiro();
		}

		milliseconds = newMilliSeconds;
		move();
		//caoeTeto.drawGradient(); //fakeFloorAndCeiling(ctx);
		caoeTeto.drawAnima(olhar);
		castRays(olhar);
		desenharSprites(spritesDoMapa, stnUrlImg, ctx, canvas, zBuffer, olhar, animaImpar);
		calculaPorta();
		gameInterface.desenharInterface(arma.interface(), energia, pontos, info);
	}
	requestAnimationFrame(loop);
}

//var listaInimigos = [];
//var listaDecoracao = [];
//var listaObjetos = [];	
var gameInterface;
var energia = 50;
var pontos = 0;
var arma;
var spritesDoMapa;
var caoeTeto;

/* =========================
   INICIAR FASE
========================= */
function init() {

	tocaSomAmbiente("wolfenstein_start.m4a");

	const params = new URLSearchParams(window.location.search);
	const tempUniverso = params.get("universo") || "Wolf";
    const NumFase = parseInt(params.get("fase")) || 1;

	initRandomNumber();
	caoeTeto = criarCaoeTeto(ctx, canvas);
	let tempfaseAtual = fase(NumFase);
	info = tempfaseAtual.info; // Carrega informações da fase.
	
	info.universo = tempUniverso;
	
	player.x = tempfaseAtual.initialPlayer[1] * PIXEL//PIXEL * 1.5,
	player.y = tempfaseAtual.initialPlayer[0] * PIXEL//PIXEL * 1.5,
	
	// @@@@@@@@@@@@
	stnUrlImg = tempfaseAtual.imgList; //funImgList(info.universo); // funImgList("Wolf"); -  Carrega lista com todas as imagens das texturas e sprits.
	
	
	console.log(".src=" + stnUrlImg.urlImgMat[1].src);
	console.log(stnUrlImg.inimigo);
	console.log("inimigo.src=" + stnUrlImg.inimigo[1].parado.img[0].src);
	faseAtual = tempfaseAtual.mapa; // Carregar o mapa da fase.

	spritesDoMapa = tempfaseAtual.sprites; // define onde estaram os sprites no mapa e aponta a posição da imagem do sprite a ser desenhada. 

	DivIntro = document.getElementById("DivIntro");
	DivIntro.style.display = "none"; //Esconder Janela de Informações.
	console.log("Iniciando Fase: " + info.nomeDaFase + " - Universo: " + info.universo);
	console.log("spritesDoMapa:", spritesDoMapa);
	gameInterface = criaInterface(canvas.width, canvas.height, ctx, info.universo);
	arma = criaArma(info.universo); // criaArma("Wolf"); // Carrega a arma da fase.	
	//arma.pegaArma(2);
	//arma.pegaArma(1);
	loop();

}

const lockBtn = document.getElementById("lockBtn");
lockBtn.addEventListener("click", async () => { funReturnGame() });

window.addEventListener("load", () => {
    init();
});