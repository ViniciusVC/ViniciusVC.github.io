import * as THREE from './three.module.js';
//import * as THREE from 'three';
import { SubtraiTIPO, RegraTIPO, pixel } from "./regradositens.js";
import { funImgList } from "./imglist.js";
import { fase } from "./fases.js";
import { initMaterial } from "./materiais.js";
import { criaSoldido, initTeto } from "./solido.js";
import { initInimigos } from "./initInimigos.js";
import { criaInimigo } from "./inimigo.js";
import { criaObjeto } from "./objetos.js";
import { criaDecoracao } from "./decoracao.js";
import { controlesCamera } from './controlesCamera.js';
import { criaInterface } from './interface.js';
import { criaArma } from './arma.js';
import { criaPorta } from './porta.js';


var stnUrlImg; //= funImgList("Wolf");
var faseAtual;
var info = {nomeDaFase:"0", universo:"Wolf", }
var listObjEmCena = [];
var listCenografia = [];
var listaDeInimigos = [];
var DadosInimigo;
var listObjClicavel  = [];
const pixel3d = 10;
const largura = window.innerWidth - 5;
const altura = window.innerHeight -5;
//const altura = window.innerHeight / 100 * 80;
var pontos = 0;
var portaAtual = -1;
var totalCena = -1;
var wolfeRostoID;
var DivIntro  //= document.getElementById("DivIntro");
var contadorTempo = 0;
var varRosto = 1;
var camadaAtual = 1; // Andar atual.
var casaAtual = [0, 0]; // [L,C]
var energia = 50;
var mouseVector
var modoAction = "";
var material;
var gameInterface = criaInterface(largura,altura)
var arma; // = criaArma();
var debug = false;
const scene = new THREE.Scene()

////=luz==============================================================
//var lightGeral = new THREE.AmbientLight()
//scene.add(lightGeral)

//=luz==============================================================
var light = new THREE.PointLight("rgb(255,255,255)", 1, 5000);
scene.add(light);

// Nevoeiro ==================================
scene.background = new THREE.Color(0x101015);
scene.fog = new THREE.Fog(0x000000, 1, 1500); //scene.fog = new THREE.Fog(0x000000, 1, 1000);
// Nevoeiro ==================================

//const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
const camera = new THREE.PerspectiveCamera(50, largura / altura, 1, pixel3d * 100);
const renderer = new THREE.WebGLRenderer()
renderer.setSize(largura / 2, altura / 2)
//document.body.appendChild(renderer.domElement)
DivCanvasID.appendChild(renderer.domElement)
renderer.domElement.style.height = altura + "px"; //"100%"; 
renderer.domElement.style.width = largura + "px"; //"100%";



// Bloco casa do tabuleiro.
let tempMaterial = new THREE.MeshLambertMaterial({ color: "rgb(0,0,0)", visible : false}); // Clicavel (invisivel);
if(debug){
    tempMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });        
}

// Mostra a casa que o jogador está se o Debug esestiver ativo.
const tempGeo = new THREE.BoxGeometry(pixel + 5, pixel - 50, pixel + 5);
const cuboCasa = new THREE.Mesh(tempGeo, tempMaterial);
scene.add(cuboCasa);


// Criar rachaduras de parede
let RachaduraAtual = 0;
let listRachaduras = [];
function Rachadura(tmpCasaL,tmpCasaC, tmpCasaY){
	RachaduraAtual++
	if(RachaduraAtual>=listRachaduras.length){
		RachaduraAtual = 0;
	}
	listRachaduras[RachaduraAtual].position.x = tmpCasaL;
	listRachaduras[RachaduraAtual].position.z = tmpCasaC;
	listRachaduras[RachaduraAtual].position.y = tmpCasaY;
}

// Criar rachaduras de parede
let sangueAtual = 0;
let listSangues = [];
function Sangue(tmpCasaL,tmpCasaC, tmpCasaY){
	sangueAtual++
	if(sangueAtual>=listSangues.length){
		sangueAtual = 0;
	}
	listSangues[sangueAtual].position.x = tmpCasaL;
	listSangues[sangueAtual].position.z = tmpCasaC;
	listSangues[sangueAtual].position.y = tmpCasaY;
}

//---Controles do mouse-----------------------------------------
const controls = controlesCamera(camera, renderer.domElement);
const statsEl = document.getElementById('stats');
//scene.add(controls.getObject()); // o objeto "jogador" que carrega a câmera

// criar cenario !!!!!!!!!!!!!!!!!!!!!!!!!!!1

// Posição inicial da câmera
//camera.position.y = 1
//camera.position.z = 2

const keyMap = {}
const onDocumentKey = (e) => {
	keyMap[e.code] = e.type === 'keydown';
	console.log(e.code + " " + e.type);
}

//addEvent(document, "mousedown", function (e) {codigodetiro(e)}); // Tocou a tela com o dedo //CODIGO DE TIRO
document.addEventListener('mousedown', segurouGatilho, false);
document.addEventListener('mouseup', soltouGatilho, false);
document.addEventListener('keydown', onDocumentKey, false);
document.addEventListener('keyup', onDocumentKey, false);




function segurouGatilho(){
	if (arma){
		arma.gatilho = true;
		codigodetiro();
	}
}

function soltouGatilho(){
	if (arma){
		arma.gatilho = false;
	}
}

function onWindowResize() {
	camera.aspect = largura / altura
	camera.updateProjectionMatrix()
	//renderer.setSize(window.innerWidth, window.innerHeight)
	renderer.setSize(largura, altura);
	render()
}

window.addEventListener('resize', onWindowResize, false)

var milliseconds = 0;

function animate() {

	let now = new Date();

	// debug simples
	if(debug){
		statsEl.textContent = `cont:${milliseconds},   Posisao: ${controls.getObject().position.x.toFixed(1)}, ${controls.getObject().position.y.toFixed(1)}, ${controls.getObject().position.z.toFixed(1)} casa: ${casaAtual[0]},${casaAtual[1]}`;
	}


	requestAnimationFrame(animate); //Chamar esta funcao novamente quando terminar

	let newMilliSeconds = now.getMilliseconds();
	//console.log(newMilliSeconds);
	if (newMilliSeconds - milliseconds > 50 || milliseconds - newMilliSeconds > 50) {
		codigodetiro();
		milliseconds = newMilliSeconds;
		animaPersonagens()
		abrindoPorta();
		gameInterface.desenharInterface(arma.img(), arma.nome(), arma.balas(), arma.icone(), energia, pontos, info);
	}
	//controls.update()
	if (keyMap['KeyW'] || keyMap['ArrowUp']) {
		//controls.moveForward(10) //controls.moveForward(10.00)
		moverPersonagem("moveForward", 10);
	} else if (keyMap['KeyS'] || keyMap['ArrowDown']) {
		//controls.moveForward(-10) //controls.moveForward(-10.25)
		moverPersonagem("moveForward", -10);
	} else if (keyMap['KeyA'] || keyMap['ArrowLeft']) {
		//controls.moveRight(-10) // controls.moveRight(-10.25)
		moverPersonagem("moveRight", -10);
	} else if (keyMap['KeyD'] || keyMap['ArrowRight']) {
		//controls.moveRight(10) // controls.moveRight(10.25)
		moverPersonagem("moveRight", 10);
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
		arma.mudarArma(5);
	}
	render();
	
}


function render() {
	renderer.render(scene, camera)
}

function moverPersonagem(vetor, valor) {

	if (vetor == "moveForward") {
		controls.moveForward(valor);
	} else {
		controls.moveRight(valor);
	}
	let NovaCasaL = parseInt((camera.position.x + 50) / pixel); // <---------
	let NovaCasaC = parseInt((-1 * (camera.position.z - 50) / pixel));
	//console.log("("+NovaCasaL+","+NovaCasaC+")");
	if (casaAtual[0] !== NovaCasaL || casaAtual[1] !== NovaCasaC) {
		// mudouDeCasa

		if (colideSoldo(NovaCasaL, NovaCasaC)) {
			//console.log("Se bater em algo solido, voltar para posicao anterior.");
			if (vetor == "moveForward") {
				controls.moveForward(valor * (-2));
			} else {
				controls.moveRight(valor * (-2));
			}
		} else {
			casaAtual = [NovaCasaL, NovaCasaC];
			let tempCasaL = (casaAtual[0] * pixel);
			let tempCasaC = (casaAtual[1] * pixel) * -1;
			light.position.x = tempCasaL;
			light.position.z = tempCasaC;
			light.position.y = camera.position.y;
			verificaInimigoPerto(NovaCasaL, NovaCasaC);
			verificaObjeto(NovaCasaL, NovaCasaC);
			cuboCasa.position.x = tempCasaL
			cuboCasa.position.z = tempCasaC
			cuboCasa.position.y = camera.position.y - 30;
			//ativarSoldado();
		}
	}

}


function verificaObjeto(tempL, tempC) {
	//console.log(tempL, tempC)
	if (RegraTIPO(faseAtual[camadaAtual][tempL][tempC][2]) == "objeto" || faseAtual[camadaAtual][tempL][tempC][2] == 4) {
		let tempRetornoObjeto = listObjEmCena[faseAtual[camadaAtual][tempL][tempC][4]].tocouObjeto();
		if (tempRetornoObjeto[0]) {	
			if (tempRetornoObjeto[1] == "municao") {
				funPontos(1);
				arma.pegarMunicao(tempRetornoObjeto[2]);
			}else if(tempRetornoObjeto[1] == "pontos") {
				funPontos(tempRetornoObjeto[2]+1);
			}else if(tempRetornoObjeto[1] == "energia") {
				funPontos(1);
				funEnergia(tempRetornoObjeto[2]);
			}else if(tempRetornoObjeto[1] == "chave") {
				funPontos(1);
				funPontos(5);
			}
		}
	}
}

function animaPersonagens() {
	contadorTempo++;
	if (contadorTempo == 2 || contadorTempo == 5) {

		// Anima apenas personagens até 7 casas de distancia.
		animaUmPersonagem(casaAtual[0], casaAtual[1]);
		for (let i = -7; i < 7; i++) {
			for (let j = -7; j < 7; j++) {
				animaUmPersonagem(casaAtual[0] + i, casaAtual[1] + j);
			}
		}

	} else if (contadorTempo > 5) {
		contadorTempo = 0;
		//varRosto++
		//if (varRosto > 3) {
		//	varRosto = 1
		//}
		//wolfeRostoID.src = "img/interface/rosto_personagem" + varRosto + ".jpg";
	}
}

function animaUmPersonagem(tempL, tempC) {
	if (tempL < 0 || tempC < 0 || tempL >= faseAtual[camadaAtual].length || tempC >= faseAtual[camadaAtual][0].length) {
		return;
	}
	//if (faseAtual[camadaAtual][tempL][tempC][2] == 3) {
	if (RegraTIPO(faseAtual[camadaAtual][tempL][tempC][0])=="inimigo"){
		//console.log("Anima inimigo");
		let retornoAnima = listObjEmCena[faseAtual[camadaAtual][tempL][tempC][1]].anima(casaAtual);
		if (retornoAnima[0] == "EnergiaPlayer") {
			if(retornoAnima[1]<0){
				gameInterface.atingido();
			}
			funEnergia(retornoAnima[1]);
		} else if (retornoAnima[0] == "morto") {
			//remover da lista de inimigos.
			//listaDeInimigos.splice(numSold, 1);
			//console.log("remover da lista de inimigos. numSold=" + numSold);
		}
	}
}

function verificaInimigoPerto(casaL, casaC) {
	for (let i = 1; i < 4; i++) {
		verificaInimigo(casaL - i, casaC - i);
		verificaInimigo(casaL - i, casaC);
		verificaInimigo(casaL - i, casaC + i);
		verificaInimigo(casaL, casaC - i);
		verificaInimigo(casaL, casaC);
		verificaInimigo(casaL, casaC + i);
		verificaInimigo(casaL + i, casaC - i);
		verificaInimigo(casaL + i, casaC);
		verificaInimigo(casaL + i, casaC + i);
	}
}

function verificaInimigo(tempL, tempC) {
	if (tempL < 0 || tempC < 0 || tempL >= faseAtual[camadaAtual].length || tempC >= faseAtual[camadaAtual][0].length) {
		return;
	}
	if(RegraTIPO(faseAtual[camadaAtual][tempL][tempC][0])=="inimigo"){
		listObjEmCena[faseAtual[camadaAtual][tempL][tempC][1]].ativa();
	}
	/*
	if (faseAtual[camadaAtual][tempL][tempC][2] == 3) {
		if (faseAtual[camadaAtual][tempL][tempC][3] == 1 || faseAtual[camadaAtual][tempL][tempC][3] == 2) {
			listObjEmCena[faseAtual[camadaAtual][tempL][tempC][4]].ativa();
		}
	}
	*/
}


function colideSoldo(casaL, casaC) {
	//let casaL = casaAtual[0];
	//let casaC = casaAtual[1];

	if (RegraTIPO(faseAtual[camadaAtual][casaL][casaC][0]) == "porta") {
		// Porta=6 (varios formatos de porta)
		//alert("Porta.");
		console.log("Colidiu Porta.");
		portaAtual = faseAtual[camadaAtual][casaL][casaC][1];
		if (listObjEmCena[portaAtual].estagio > 25) {
			return true;
		}
	} else if (RegraTIPO(faseAtual[camadaAtual][casaL][casaC][0]) == "solidos") {
		console.log("Bateu na parede.");
		return true;
	} 
	//console.log("Não colidiu em nenhum solido [" + casaL + "," + casaL + "].");
	return false;
}


function funPontos(somarPontos) {
	pontos = pontos + somarPontos
	//scoreID.textContent = pontos;
}


function funEnergia(energiaLocal) {
	console.log("-------funEnergia(" + energiaLocal + ")");
	energia = energia + energiaLocal;
	if (energia < 1) {
		energia = 0;
		console.log("Morreu!");
	} else if (energia > 100) {
		energia = 100;
	}
};


function abrindoPorta() {
	if (portaAtual > 0) {
		portaAtual = listObjEmCena[portaAtual].abrindoPorta(portaAtual);
		/*
		//console.log("abrindoPorta()");
		if (listObjEmCena[portaAtual].estagio > 0) {
			listObjEmCena[portaAtual].estagio = listObjEmCena[portaAtual].estagio - 1
			if (listObjEmCena[portaAtual].game == "porta1") {
				listObjEmCena[portaAtual].position.z = listObjEmCena[portaAtual].position.z + 2;
			}
			else {
				listObjEmCena[portaAtual].position.x = listObjEmCena[portaAtual].position.x + 2;
			}
		} else {
			portaAtual = -1;
		}
		*/
	}
}

/*
function addEvent(el, type, callback) {
	//console.log("joystick - ["+type+"] Adiciona eventos pra navegadores modernos e antigos");
	//Erro no joystick.addEventListener
	if (el.addEventListener) {
		el.addEventListener(type, callback);
	} else if (el.attachEvent) {
		el.adttachEvent("on" + type, callback);
	}
}
*/


function init(NumFase, tempdebug) {
	debug = tempdebug;
	DivIntro = document.getElementById("DivIntro");
	//wolfeRostoID = document.getElementById("wolfeRostoID");
	//spanTarget = document.getElementById("spanTarget")
	//scoreID = document.getElementById("scoreID")
	//healthID = document.getElementById("healthID")
	//ammoID = document.getElementById("ammoID")

	if (NumFase == 0) {
		info.nomeDaFase="fase 0" // Informações padrão antes de carregar a fase.
		info.universo="Wolf"; // Informações padrão antes de carregar a fase.
		stnUrlImg = funImgList(info.universo); // Carrega lista com todas as imagens das texturas e sprits.
		faseAtual = mapa; // Carregar o mapa da fase da variavel mapa direto do editor de mapas.
	} else {
		let tempfaseAtual = fase(NumFase);
		info = tempfaseAtual.info; // Carrega informações da fase.
		stnUrlImg = funImgList(info.universo); // Carrega lista com todas as imagens das texturas e sprits.
		faseAtual = tempfaseAtual.mapa; // Carregar o mapa da fase.
	}



	DadosInimigo = initInimigos(info.universo, THREE); // Carregar inimigos deste Universo.
	arma = criaArma(info.universo); // Carregar armas deste Universo.
	//arma.mudarArma(1);
	arma.pegaArma(3); // Inicia com arma 3 (Metralhadora giratoria).
	material = initMaterial(THREE, stnUrlImg); // Iniciar materiais usando lista de imagens.

	const  tempGeoRacha = new THREE.BoxGeometry(pixel + 2, pixel + 10, pixel+2); // Bloco para rachadura e sangue.
	
	// criandos Blocos de rachadura
	for (let i = 0; i < 4; i++) {
		listRachaduras[i] = new THREE.Mesh(tempGeoRacha, material.rachadura);		
		scene.add(listRachaduras[i]);
	}

	// criandos Blocos de sangue
	for (let i = 0; i < 4; i++) {
		listSangues[i] = new THREE.Mesh(tempGeoRacha, material.sangue);		
		scene.add(listSangues[i]);
	}

	let totalObjetos = 0; // Todos os objetos no jogo
	//let CamadaObjs = 1;

	for (let CamadaObjs = 0; CamadaObjs < faseAtual.length; CamadaObjs++) {
		for (let LinObjs = 0; LinObjs < faseAtual[CamadaObjs].length; LinObjs++) {
			for (let colObjs = 0; colObjs < faseAtual[CamadaObjs][LinObjs].length; colObjs++) {
				faseAtual[CamadaObjs][LinObjs][colObjs] = [faseAtual[CamadaObjs][LinObjs][colObjs],0];

				if (faseAtual[CamadaObjs][LinObjs][colObjs][0] == 101) {
					console.log("Inicio definido!");
					camera.position.x = (LinObjs * pixel);
					camera.position.z = (colObjs * pixel) * -1;
					camera.position.y = CamadaObjs * pixel //45;
					light.position.x = camera.position.x;
					light.position.z = camera.position.z;
					light.position.y = camera.position.y;
					let NovaCasaL = parseInt((camera.position.x + 50) / pixel);
					let NovaCasaC = parseInt((-1 * camera.position.z / pixel));
					casaAtual = [NovaCasaL, NovaCasaC];
					cuboCasa.position.x = (casaAtual[0] * pixel);
					cuboCasa.position.z = (casaAtual[1] * pixel) * -1;
					cuboCasa.position.y = camera.position.y - 30;

			//	} else if (faseAtual[CamadaObjs][LinObjs][colObjs][0] == 102) {
			//		alert("Final definido!");
				} else if (RegraTIPO(faseAtual[CamadaObjs][LinObjs][colObjs][0]) == "porta") {				
					totalObjetos++;	
					faseAtual[CamadaObjs][LinObjs][colObjs][1] = totalObjetos;
					let indexMatPort = faseAtual[CamadaObjs][LinObjs][colObjs][0] - SubtraiTIPO("porta");  
					listObjEmCena[totalObjetos] = criaPorta(indexMatPort,  CamadaObjs, LinObjs, colObjs, THREE, material.portas);
					scene.add(listObjEmCena[totalObjetos].obj);

				} else if (RegraTIPO(faseAtual[CamadaObjs][LinObjs][colObjs][0]) == "objetos") {
					totalObjetos++;
					faseAtual[CamadaObjs][LinObjs][colObjs][1] = totalObjetos;
					let indexMatObjetos = faseAtual[CamadaObjs][LinObjs][colObjs][0] - SubtraiTIPO("objetos");
					listObjEmCena[totalObjetos] = criaObjeto(indexMatObjetos, CamadaObjs, LinObjs, colObjs, totalObjetos, THREE, material, debug);
					scene.add(listObjEmCena[totalObjetos].obj);

				} else if (RegraTIPO(faseAtual[CamadaObjs][LinObjs][colObjs][0]) === "inimigo") {
					totalObjetos++;
					faseAtual[CamadaObjs][LinObjs][colObjs][1] = totalObjetos;
					let indexMatInimigo= faseAtual[CamadaObjs][LinObjs][colObjs][0] - SubtraiTIPO("inimigo");
					listObjEmCena[totalObjetos] = criaInimigo(indexMatInimigo, CamadaObjs, LinObjs, colObjs, THREE, DadosInimigo[indexMatInimigo], totalObjetos, listaDeInimigos.length, debug);
					scene.add(listObjEmCena[totalObjetos].obj); // Sprit do inimigo
					
					listaDeInimigos[listaDeInimigos.length] = totalObjetos;
					listObjClicavel[listObjClicavel.length] = listObjEmCena[totalObjetos].objClicavel;
					scene.add(listObjClicavel[listObjClicavel.length-1]); // Bloco clicavel corpo.

					listaDeInimigos[listaDeInimigos.length] = totalObjetos;
					listObjClicavel[listObjClicavel.length] = listObjEmCena[totalObjetos].objClicavelHead;
					scene.add(listObjClicavel[listObjClicavel.length-1]); // Bloco clicavel da cabeça.


				} else if (RegraTIPO(faseAtual[CamadaObjs][LinObjs][colObjs][0]) === "decoracaosenario") {
					totalObjetos++;
					faseAtual[CamadaObjs][LinObjs][colObjs][1] = totalObjetos;
					let indexMatDecoracao = faseAtual[CamadaObjs][LinObjs][colObjs][0] - SubtraiTIPO("decoracaosenario");
					listObjEmCena[totalObjetos] = criaDecoracao(indexMatDecoracao, CamadaObjs, LinObjs, colObjs, totalObjetos, THREE, material, debug);
					scene.add(listObjEmCena[totalObjetos].obj);

					listObjClicavel[listObjClicavel.length] = listObjEmCena[totalObjetos].objClicavel;
					scene.add(listObjClicavel[listObjClicavel.length-1]); // Bloco clicavel da cabeça.
				} else if (RegraTIPO(faseAtual[CamadaObjs][LinObjs][colObjs][0]) === "solidos") {
					
					let indexMatSolidos = faseAtual[CamadaObjs][LinObjs][colObjs][0] - SubtraiTIPO("solidos");
					if(indexMatSolidos>0){
					//if(indexMatSolidos>0 && indexMatSolidos< material.solidos.length){
						console.log("criando solidos")
						totalObjetos++;
						faseAtual[CamadaObjs][LinObjs][colObjs][1] = totalObjetos;
						listObjEmCena[totalObjetos] = criaSoldido(indexMatSolidos, CamadaObjs, LinObjs, colObjs, THREE, material);
						scene.add(listObjEmCena[totalObjetos].obj);
						listObjClicavel[listObjClicavel.length] = listObjEmCena[totalObjetos].obj;	
					}
				}

					/*
				if (faseAtual[CamadaObjs][LinObjs][colObjs][0] !== 0) {
					totalCena++;
					listObjEmCena[totalCena] = criaSoldido(faseAtual[CamadaObjs][LinObjs][colObjs], LinObjs, colObjs, THREE, material);
					scene.add(listObjEmCena[totalCena].obj);
					listObjClicavel[listObjClicavel.length] = listObjEmCena[totalCena].obj;

					if (faseAtual[CamadaObjs][LinObjs][colObjs][0] == 1) {
						// "piso", // 1 = chão
						totalCena++;
						listObjEmCena[totalCena] = initTeto(faseAtual[CamadaObjs][LinObjs][colObjs][1], LinObjs, colObjs, THREE, material);
						scene.add(listObjEmCena[totalCena].obj);
					}
				}*/

				
			}
		}
	}

	//renderer.setSize(largura, altura);
	//document.body.appendChild(renderer.domElement);

	DivIntro.style.display = "none"; //Esconder Janela de Informações.

	animate();

}


function codigodetiro() { // CODIGO DE TIRO
	//console.log("codigodetiro()");
	if(arma.atirou()){
		gameInterface.claraoTiro();
		mouseVector = new THREE.Vector2();
		let raycaster = new THREE.Raycaster(); // Lançador de raios
		raycaster.setFromCamera(mouseVector, camera); // Atualiza o raio de captação com a posição da câmera e do ponteiro
		const intersects = raycaster.intersectObjects(listObjClicavel, false); // Calcula os objetos que interceptam o raio de captação
		//const intersects = raycaster.intersectObjects(listObjEmCena, false); // Calcula os objetos que interceptam o raio de captação
		if (intersects.length > 0) {
			console.log("!! Total de geometrias atingidas " + intersects.length + " !!");
			
			//let i = intersects[0].object.index;
			if(intersects[0].object.indexClicavel){
				// Não é uma parede.
				let tempInimigo = intersects[0].object.indexClicavel;
				let tempHead = intersects[0].object.ClicavelHead

				if (listObjEmCena[tempInimigo].tipo=="inimigo"){
					
					let tempPontos = listObjEmCena[tempInimigo].inimigoAtingido(tempHead, 1);
					funPontos(tempPontos);
					console.log("Pontos"+ tempPontos)

					if(!intersects[1].object.indexClicavel){
						Sangue(intersects[1].object.position.x,intersects[1].object.position.z, intersects[1].object.position.y)
					}
					//scene.remove(dadosMetaVerso["utensilios"].inimigos[i].sprite);
				}else if(listObjEmCena[tempInimigo].tipo=="decoracao"){
					
					if(listObjEmCena[tempInimigo].destroeDecoracao()){
						funPontos(1);
					}
				}
			}else{
				// Parede atingida.
				//let tempX = intersects[0].object.position.x
				//let tempZ = intersects[0].object.position.z			
				Rachadura(intersects[0].object.position.x,intersects[0].object.position.z, intersects[0].object.position.y)
				
				//if(intersects[0].object.position.y == -55){
				//	intersects[0].object.position.y = -57;
				//}
			}
			

		}else{
			console.log("!! Nada atingido !!");
		}
	}
}

//<audio id="idAudioAmbiente" src="/metavvc/sons/ocean_waves.wav" loop>
// ERRO : Seu navegador nao suporta o elemento <code>audio</code>.
//</audio>
function funSound(numSom, varSom) {
	console.log("funSound(" + numSom + "," + varSom + ")")
	if (varSomAtivo) {
		// Tocar som.
		if (numSom == 1) {
			//-Som-ambiente---------------------------------
			idAudioAmbiente.src = varSom;
			idAudioAmbiente.volume = 0.2;
			idAudioAmbiente.play().catch(error => {
				console.log("Error ao tocar som! Ignore este erro.")
			});
		} else {
			//-Som-efeitos---------------------------------
			idAudioFX.src = varSom;
			idAudioFX.play().catch(error => {
				console.log("Error ao tocar som! Ignore este erro.")
			});
		}
	}
}


const btInit1 = document.getElementById("btInit1");
btInit1.addEventListener("click", async () => { init(1,false) });
const btInit2 = document.getElementById("btInit2");	
btInit2.addEventListener("click", async () => { init(2,false) });
const btInit3 = document.getElementById("btInit3");
btInit3.addEventListener("click", async () => { init(3,true) });
const btInit4 = document.getElementById("btInit4");
btInit4.addEventListener("click", async () => { init(4,false) });