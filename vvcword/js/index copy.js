
//import { saudacao } from "../assetsv5/js/three.min.js";
import * as THREE from 'three';
import { RegraALTURA, RegraTIPO, pixel } from "./regradositens.js";
import { stnUrlImg } from "./imglist.js";
import { fase } from "./fases.js";
import { initMaterial } from "./materiais.js";
import { criaSoldido, initTeto } from "./solido.js";
import { criaInimigo } from "./inimigo.js";
import { criaObjeto } from "./objetos.js";
import { criaDecoracao } from "./decoracao.js";
//import { init } from "./init.js";

var renderer = new THREE.WebGLRenderer();
var x, y, scene, faseAtual;
var listObjEmCena = [];
var listCenografia = [];
var listaDeInimigos = [];
var geometry = [];

var sprite = [];
const pixel3d = 10;
const largura = window.innerWidth - 5;
const altura = window.innerHeight / 100 * 80;
var pontos = 0;
var portaAtual = -1;

//var movendobala = false;
var directBala = { z: 0, x: 0 };
var bala = [];
var totalBala = -1;
var totalCena = -1;

var wolfenweaponID;
var wolfeRostoID;

//Declarndo variaveis globas do joystick.
var joystickConteiner //= document.getElementById("joystickConteiner");
var joystick //= document.getElementById("joystick");
var joystickConteiner2 //= document.getElementById("joystickConteiner2");
var joystick2 //= document.getElementById("joystick2");
var DivIntro  //= document.getElementById("DivIntro");
var spanTarget //=document.getElementById("spanTarget")
var spanPosit //=document.getElementById("spanPosit")
var scoreID //=document.getElementById("scoreID")
var healthID //=document.getElementById("healthID")
var ammoID //=document.getElementById("ammoID")

var isMove = false; //Verifica se esta se movendo
var x = 0, y = 0; //Pega as coordenadas do mouse
var xel = 0, yel = 0; // ultima posição do elemento
var joystickInitLeft = 0, joystickInitTop = 0;
var joystickInitLeft2 = 0, joystickInitTop2 = 0;
//var angulo = 0;
var fococamera = { x: 0, y: 0, z: 0, ladox: 5, ladoy: 0, ladoz: 0, obj: '' } //y altura
//var fococamera = {x:0, z:-5, y:0, ladox:5,ladoz:0, ladoy:0, obj:''}

var estadoSoldados = 0;
var varRosto = 1;
var atirando = 0;
var mouseVector


function animate() {
	requestAnimationFrame(animate); //Chamar esta funcao novamente quando terminar.
	animaPersonagens()
	abrindoPorta();
	renderizar();
}


function animaPersonagens() {
	estadoSoldados++;
	if (estadoSoldados == 0 || estadoSoldados == 10 || estadoSoldados == 5 || estadoSoldados == 15) {
		for (let numSold = 0; numSold < listaDeInimigos.length; numSold++) {
			listObjEmCena[listaDeInimigos[numSold]].anima();
		}
	} else if (estadoSoldados > 20) {
		estadoSoldados = -1;
		varRosto++
		if (varRosto > 3) {
			varRosto = 1
		}
		wolfeRostoID.src = "img/interface/rosto_personagem" + varRosto + ".jpg";
	}
}

function criarBalas() {
	let geometryBala = new THREE.BoxGeometry(20, 20, 20);

	totalBala++;
	//totalCena++;
	bala[totalBala] = new THREE.Mesh(geometryBala, material.solidos[1]);
	//scene.add(bala[totalBala]);// Gerando erro no game

	totalBala++;
	//totalCena++;
	bala[totalBala] = new THREE.Mesh(geometryBala, material.solidos[1]);
	//scene.add(bala[totalBala]);// Gerando erro no game

	totalBala++;
	//totalCena++;
	bala[totalBala] = new THREE.Mesh(geometryBala, material.solidos[1]);
	//scene.add(bala[totalBala]);// Gerando erro no game

	totalBala++;
	//totalCena++;
	bala[totalBala] = new THREE.Mesh(geometryBala, material.solidos[13]);
	//scene.add(bala[totalBala]);// Gerando erro no game

	totalBala++;
	//totalCena++;
	bala[totalBala] = new THREE.Mesh(geometryBala, material.solidos[13]);
	//scene.add(bala[totalBala]);// Gerando erro no game
}

function renderizar() {
	//spanTarget.textContent="Alvo x:"+fococamera.obj.position.x+"-y:"+fococamera.obj.position.y+"-z:"+fococamera.obj.position.z;
	//!!!!!!!!!!!
	//let casaL = 1+parseInt(listObjEmCena[7].position.x / pixel);
	//let casaC = 1+parseInt(listObjEmCena[7].position.z / pixel)*-1;

	spanTarget.textContent = "Tabuleiro Linha:" + casaL + " Coluna:" + casaC + ".";
	spanPosit.textContent = "Posicao x:" + listObjEmCena[7].position.x + "-y:" + listObjEmCena[7].position.y + "-z:" + listObjEmCena[7].position.z;

	listObjEmCena[0].lookAt(fococamera.obj.position); // Manter foco da camera no bloco branco
	wolfenweaponID.src = "img/interface/wolfenweapon_2_" + atirando + ".png"

	/****************************************************/
	if (atirando >= 10) {
		atirando = 0;
		wolfenweaponID.src = "img/interface/wolfenweapon_2_4.png"
	} else if (atirando >= 4) {
		atirando++;
		wolfenweaponID.src = "img/interface/wolfenweapon_2_3.png"
	} else if (atirando >= 2) {
		atirando++;
		wolfenweaponID.src = "img/interface/wolfenweapon_2_2.png"
	} else if (atirando == 1) {
		atirando = 2;
		wolfenweaponID.src = "img/interface/wolfenweapon_2_1.png"
		totalBala++;
		directBala.z = fococamera.z;
		directBala.x = (fococamera.x);
		if (totalBala >= 4) {
			totalBala = 0;
		}
		bala[totalBala].movendobala = true;
		bala[totalBala].position.z = listObjEmCena[7].position.z;
		bala[totalBala].position.x = listObjEmCena[7].position.x;
		bala[totalBala].position.y = listObjEmCena[7].position.y;
		//console.log("bala["+bala[totalBala].position.x+","+bala[totalBala].position.y+","+bala[totalBala].position.z+"]")
	} else {
		wolfenweaponID.src = "img/interface/wolfenweapon_2_0.png"
	}

	if (bala[0].movendobala) {
		//moverbala(totalBala);
		moverbala(0);
	}
	if (bala[1].movendobala) {
		//moverbala(totalBala);
		moverbala(1);
	}
	if (bala[2].movendobala) {
		//moverbala(totalBala);
		moverbala(2);
	}
	if (bala[3].movendobala) {
		//moverbala(totalBala);
		moverbala(3);
	}
	if (bala[4].movendobala) {
		//moverbala(totalBala);
		moverbala(4);
	}

	renderer.render(scene, listObjEmCena[0]);
}



function moverbala(balaAtual) {
	let Tocou = false;

	for (let i = 11; i < listObjEmCena.length - 1; i++) {

		if (listObjEmCena[i].tipo == "inimigo") {
			if (listObjEmCena[i].colidBox3d({
				"x": bala[balaAtual].position.x,
				"y": bala[balaAtual].position.y,
				"z": bala[balaAtual].position.z,
				"width": bala[balaAtual].geometry.parameters.width,
				"height": bala[balaAtual].geometry.parameters.height,
				"depth": bala[balaAtual].geometry.parameters.depth
			})) {
				listObjEmCena[i].inimigoAtingido();
				break;
			}
		} else {
			//var indiceTocou = 0;
			//console.log("bala[balaAtual].position.x="+bala[balaAtual].position.x);
			if (listObjEmCena[i].position.x == undefined) {
				console.log("ERRO!!! i=" + i);
			}
			Tocou = colidBox3d(
				{
					"x": listObjEmCena[i].position.x,
					"y": listObjEmCena[i].position.y,
					"z": listObjEmCena[i].position.z,
					"width": listObjEmCena[i].geometry.parameters.width,
					"height": listObjEmCena[i].geometry.parameters.height,
					"depth": listObjEmCena[i].geometry.parameters.depth
				},
				{
					"x": bala[balaAtual].position.x,
					"y": bala[balaAtual].position.y,
					"z": bala[balaAtual].position.z,
					"width": bala[balaAtual].geometry.parameters.width,
					"height": bala[balaAtual].geometry.parameters.height,
					"depth": bala[balaAtual].geometry.parameters.depth
				}
			);
			if (Tocou == true) {
				if (listObjEmCena[i].game == "parede" || listObjEmCena[i].game == "porta1" || listObjEmCena[i].game == "porta2") {
					// para a bala.
					i = listObjEmCena.length;
				} else {
					Tocou = false;
				}
				//indiceTocou=i;
			}
		}


	}

	if (Tocou == true) {
		bala[balaAtual].movendobala = false;
	} else {
		bala[balaAtual].position.x = parseInt(bala[balaAtual].position.x + directBala.z * -5); //Erro não era aqui
		bala[balaAtual].position.z = bala[balaAtual].position.z + directBala.x * -5;
		//console.log("bala["+bala[balaAtual].position.x+","+bala[balaAtual].position.y+","+bala[balaAtual].position.z+"]")
	}
}



function codigodetiro(e) {
	// CODIGO DE TIRO
	//function getTouchStart(e) {
	// tocou a tela com o dedo
	//e.pageY
	//e.pageX
	// ou
	//e.touches[0].pageY;
	//e.touches[0].pageX;

	console.log("!!!!!!!!!!!!!! _getTouchStart(), _pageY=" + e.pageY + ", _pageX=" + e.pageX + "largura=" + largura + ", altura=" + altura)
	//console.log("!!!!!!!!!!!!!! _getTouchStart(), touches[0].pageY=" + e.touches[0].pageY + ", touches[0].pageX=" + e.touches[0].pageX)   
	mouseVector = new THREE.Vector2();

	// //mouseVector.x = e.pageX; //testar e.pageX ou clientX? - Identificar posição do mouse referente a cena, no eixo x.
	// //mouseVector.y = e.pageY; //testar e.pageY ou clientY? - Identificar posição do mouse referente a cena, no eixo y.

	//mouseVector = new THREE.Vector2();
	//mouseVector.x = largura/2; //Identificar posição do mouse referente a cena, no eixo x.
	//mouseVector.y = altura/2; //Identificar posição do mouse referente a cena, no eixo y.

	let raycaster = new THREE.Raycaster(); // Lançador de raios
	raycaster.setFromCamera(mouseVector, camera); // Atualiza o raio de captação com a posição da câmera e do ponteiro

	//const intersects = raycaster.intersectObjects(listObjClicavel, false); // Calcula os objetos que interceptam o raio de captação
	const intersects = raycaster.intersectObjects(listObjEmCena, false); // Calcula os objetos que interceptam o raio de captação


	if (intersects.length > 0) {
		console.log("!! Total de geometrias selecionadas =" + intersects.length + " !!");
		let i = intersects[0].object.index;
		//listObjEmCena[i].object.position.y = listObjEmCena[i].object.position.y+10;
		intersects[0].object.position.y = intersects[0].object.position.y + 10;
		/*
		if(intersects.length > 1) {
		  //selectGeometria = intersects[1].object.idveditor;
		  console.log("intersects[1].index="+intersects[1].object.index);
		  scene.remove(intersects[1].object);
		  //intersects[1].position.y = intersects[1].position.y+10;
		}else{
		  console.log("intersects[0].index="+intersects[0].object.index);
		  scene.remove(intersects[0].object);
		  //selectGeometria = intersects[0].object.idveditor;
		  //intersects[0].position.y = intersects[0].position.y+10;
		}
		// selectGeometria = intersects[1].object.idveditor==undefined ? 0 : intersects[0].object.idveditor; 
		*/
	}

}



function keyPush(e) {
	//Ações do teclado.
	var varKey = e.key;
	var varkeyCode = e.keyCode
	if (varkeyCode === 37 || varkeyCode === 65 || varKey == "ArrowLeft") {
		//console.log("37=(<)esquerda / 65=a"); 
		rotacionar(0.25);
	} else if (varkeyCode === 39 || varkeyCode === 68 || varKey == "ArrowRight") {
		//console.log("39=(>)Direita / 68=d");
		rotacionar(-0.25);
	} else if (varkeyCode === 40 || varkeyCode === 83 || varKey == "ArrowDown") {
		//console.log("40=seta pra baixo / 83=s"); ("re"); //"descer"
		moverPersonagem(1);
	} else if (varkeyCode === 87 || varkeyCode === 38 || varKey == "ArrowUp") {
		//console.log("30=seta pra cima / 87=w"); ("frente"); //"subir"
		moverPersonagem(-1);
	} else if (varkeyCode === 81 || varKey == "q") {
		//varkeyCode:81 | varKey:q // mover de lado
		moverPersonLado(-1);
	} else if (varkeyCode === 69 || varKey == "r") {
		//varkeyCode:69 | varKey:e // mover de lado
		moverPersonLado(1);
	} else if (varkeyCode === 17 || varKey == "Control") {
		//varkeyCode:17 | varKey:Control
		atirar();
	} else if (varkeyCode === 82 || varKey == "r") {
		//moverPersonagem("subir");	//voar/subir/pular  
	} else if (varkeyCode === 70 || varKey == "f") {
		//moverPersonagem("descer"); //descer/abaixar
	} else if (varkeyCode === 32 || varKey == " ") {
		//moverPersonagem("pula"); //descer/abaixar 
	} else {
		console.log("varkeyCode:" + varkeyCode + " | varKey:" + varKey);
	}
}



function atirar() {
	if (municao > 0 && atirando == 0) {
		funMunicao(-1);
		atirando = 1;
	}
}

function colidBox2d(rect1, rect2) {
	if (rect1.x + rect1.width / 2 > rect2.x - rect2.width / 2 &&
		rect1.x - rect1.width / 2 < rect2.x + rect2.width / 2 &&
		rect1.z + rect1.width / 2 > rect2.y - rect2.width / 2 &&
		rect1.y - rect1.width / 2 < rect2.y + rect2.width / 2) {
		//tocou
		//console.log("tocou");
		return true;
	}
	//não tocou
	return false;
}

function colidBox3d(rect1, rect2) {
	if (rect1.x + rect1.width / 2 > rect2.x - rect2.width / 2 &&
		rect1.x - rect1.width / 2 < rect2.x + rect2.width / 2 &&
		rect1.y + rect1.height / 2 > rect2.y - rect2.height / 2 &&
		rect1.y - rect1.height / 2 < rect2.y + rect2.height / 2 &&
		rect1.z + rect1.depth / 2 > rect2.z - rect2.depth / 2 &&
		rect1.z - rect1.depth / 2 < rect2.z + rect2.depth / 2
	) {
		//tocou
		//console.log("tocou");
		return true;
	}
	//não tocou
	return false;
}


function convertcolidObj(numObj) {
	//console.log(listObjEmCena[numObj]);
	return {
		"x": listObjEmCena[numObj].position.x,
		"y": listObjEmCena[numObj].position.y,
		"z": listObjEmCena[numObj].position.z,
		"width": listObjEmCena[numObj].geometry.parameters.width,
		"height": listObjEmCena[numObj].geometry.parameters.height
	}
}


function verificaInimigoPerto() {
	let casaL = casaAtual[0];
	let casaC = casaAtual[1];
	verificaInimigo(casaL - 1, casaC - 1);
	verificaInimigo(casaL - 1, casaC);
	verificaInimigo(casaL - 1, casaC + 1);
	verificaInimigo(casaL, casaC - 1);
	verificaInimigo(casaL, casaC);
	verificaInimigo(casaL, casaC + 1);
	verificaInimigo(casaL + 1, casaC - 1);
	verificaInimigo(casaL + 1, casaC);
	verificaInimigo(casaL + 1, casaC + 1);
}

function verificaInimigo(tempL, tempC) {
	console.log(tempL, tempC)
	if (faseAtual[tempL][tempC][2] == 3) {
		if (faseAtual[tempL][tempC][3] == 1) {
			//Alert("Ativar soldado");
			//listObjEmCena[faseAtual[tempL][tempC][4]].tipoInimigo=1
			listObjEmCena[faseAtual[tempL][tempC][4]].estado = "atacando";
			listObjEmCena[faseAtual[tempL][tempC][4]].game = "soldadoatirando";
			listObjEmCena[faseAtual[tempL][tempC][4]].frame = 4;
			//console.log("ativou soldado "+numSold)

		} else if (faseAtual[tempL][tempC][3] == 2) {
			//Alert("Ativar cachorro");
			//listObjEmCena[faseAtual[tempL][tempC][4]].tipoInimigo=2
			listObjEmCena[faseAtual[tempL][tempC][4]].estado = "atacando";
			listObjEmCena[faseAtual[tempL][tempC][4]].game = "cachorroatirando";
			listObjEmCena[faseAtual[tempL][tempC][4]].frame = 4;
			//console.log("ativou soldado "+numCao)
		}
	}
}



let casaL = 0;
let casaC = 0;

var casaAtual = [0, 0]; // [L,C]

function mudouDeCasa() {
	let NovaCasaL = parseInt((listObjEmCena[7].position.x + 50) / pixel);
	let NovaCasaC = parseInt((-1 * listObjEmCena[7].position.z / pixel));
	if (casaAtual[0] !== NovaCasaL, casaAtual[1] !== NovaCasaC) {
		casaAtual = [NovaCasaL, NovaCasaC];
		return true;
	}
	return false;
}


function colideSoldo() {
	let casaL = casaAtual[0];
	let casaC = casaAtual[1];
	if (RegraTIPO[faseAtual[casaL][casaC][2]] == "porta") {
		// Porta=6 (varios formatos de porta)
		//alert("Porta.");
		console.log("Colidiu Porta.");
		portaAtual = faseAtual[casaL][casaC][4];
		if (listObjEmCena[portaAtual].estagio > 25) {
			return true;
		}
	} else if (faseAtual[casaL][casaC][0] == 5) {
		//}else if(faseAtual[casaL][casaC][0]==5 && listObjEmCena[7].position.y==50){
		console.log("Bateu na parede.");
		return true;
	}
	console.log("Não colidiu em nenhum solido [" + casaL + "," + casaL + "].");
	return false;
}




function colideForObjetos(casaL, casaC) {
	var respTocou = false;
	var Tocou = false;

	//casaL = parseInt((listObjEmCena[7].position.x+50) / pixel);
	//casaC = parseInt((-1 * listObjEmCena[7].position.z / pixel));
	//altura=listObjEmCena[7].position.y

	console.log("Tabuleiro Linha:" + casaL + " Coluna:" + casaC + "(" + faseAtual[casaL][casaC][0] + ").");



	for (let i = 11; i < listObjEmCena.length - 1; i++) {
		if (listObjEmCena[i].tipo == "inimigo") {
			if (listObjEmCena[i].colidBox3d({
				"x": listObjEmCena[7].position.x,
				"y": listObjEmCena[7].position.y,
				"z": listObjEmCena[7].position.z,
				"width": listObjEmCena[7].geometry.parameters.width,
				"height": listObjEmCena[7].geometry.parameters.height,
				"depth": listObjEmCena[7].geometry.parameters.depth
			})) {
				listObjEmCena[i].tocouInimigo();
				break;
			}
		}
		else if (listObjEmCena[i].tipo == "objeto") {
			if (listObjEmCena[i].colidBox3d({
				"x": listObjEmCena[7].position.x,
				"y": listObjEmCena[7].position.y,
				"z": listObjEmCena[7].position.z,
				"width": listObjEmCena[7].geometry.parameters.width,
				"height": listObjEmCena[7].geometry.parameters.height,
				"depth": listObjEmCena[7].geometry.parameters.depth
			})) {
				listObjEmCena[i].tocouObjetos();
				break;
			}
		}
	}
	//console.log("respTocou="+respTocou+" length="+listObjEmCena.length);
	return respTocou;
}


function funPontos(somarPontos) {
	pontos = pontos + somarPontos
	scoreID.textContent = pontos;
}


var municao = 11;

function funMunicao(municaoLocal) {
	//console.log("funEnergia("+municaoLocal+")");
	municao = municao + municaoLocal;
	if (municao < 1) {
		console.log("Sem balas!");
	} else if (energia > 100) {
		municao = 100;
	}
	ammoID.textContent = municao // Atualisar informação no menu.
};

var energia = 100;

function funEnergia(energiaLocal) {
	//console.log("funEnergia("+energiaLocal+")");
	energia = energia + energiaLocal;
	if (energia < 1) {
		//Perdeu (morreu);
		console.log("Morreu!");
	} else if (energia > 100) {
		energia = 100;
		// Atualisar imagem rosto.
	}
	healthID.textContent = energia + "%" // Atualisar informação no menu.
};


function abrindoPorta() {
	if (portaAtual > 0) {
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
	}
}


function rotacionar(varRot) {
	// varRot = -1 ou +1
	//const limite = 5;

	if (fococamera.z <= 0 && fococamera.x <= 0 && fococamera.z >= -5 && fococamera.x >= -5) {
		fococamera.z = fococamera.z - varRot
		fococamera.x = fococamera.x + varRot
		//lado	
		fococamera.ladoz = fococamera.ladoz + varRot
		fococamera.ladox = fococamera.ladox + varRot
	} else if (fococamera.z <= 0 && fococamera.x >= 0 && fococamera.z >= -5 && fococamera.x <= 5) {
		fococamera.z = fococamera.z + varRot
		fococamera.x = fococamera.x + varRot
		//lado
		fococamera.ladoz = fococamera.ladoz + varRot
		fococamera.ladox = fococamera.ladox - varRot
	} else if (fococamera.z >= 0 && fococamera.x >= 0 && fococamera.z <= 5 && fococamera.x <= 5) {
		fococamera.z = fococamera.z + varRot
		fococamera.x = fococamera.x - varRot
		//lado
		fococamera.ladoz = fococamera.ladoz - varRot
		fococamera.ladox = fococamera.ladox - varRot
	} else if (fococamera.z >= 0 && fococamera.x <= 0 && fococamera.z <= 5 && fococamera.x >= -5) {
		fococamera.z = fococamera.z - varRot
		fococamera.x = fococamera.x - varRot
		//ladoz	
		fococamera.ladoz = fococamera.ladoz - varRot
		fococamera.ladox = fococamera.ladox + varRot
	}

	if (fococamera.z < -5) {
		fococamera.z = -4;
	} else if (fococamera.z > 5) {
		fococamera.z = 4;
	}

	if (fococamera.ladoz < -5) {
		fococamera.ladoz = -4;
	} else if (fococamera.ladoz > 5) {
		fococamera.ladoz = 4;
	}

	if (fococamera.x < -5) { //Verificar Problema
		fococamera.x = -4;
	} else if (fococamera.x > 5) {
		fococamera.x = 4;
	}

	if (fococamera.ladox < -5) {
		fococamera.ladox = -4;
	} else if (fococamera.ladox > 5) {
		fococamera.ladox = 4;
	}
	//angulo = Math.atan2(fococamera.z, fococamera.x); // Calcula o radiano de um vetor 2D iniciado em 0, .


	/*if(fococamera.x==undefined){
		console.log("#!ERRO!# fococamera.x==undefined")
	}*/

	/*
	angulo = angulo+(varRot*0.19634375) // angulo = angulo+(varRot*0.75)
	//if(angulo>3.70){
	if(angulo>3.1416){
		angulo = -3.1415 // antigo "-2.25"
	//}else if(angulo<-2.25){
	}else if(angulo<-3.1416){
		angulo = 3.1415; //antigo "3"
	}
	*/

	//console.log("Rot"+varRot+", x="+fococamera.x+", z="+fococamera.z+", radiano"+angulo);
	//listObjEmCena[9].rotation.y = angulo;// Rotacionar  
	positionCamera()
	//renderizar();
}

function positionCamera() {
	//camera

	//listObjEmCena[0].position.x = listObjEmCena[7].position.x;//camera
	listObjEmCena[0].position.y = pixel / 2; //listObjEmCena[7].position.y+20;//camera
	//listObjEmCena[0].position.z = listObjEmCena[7].position.z;//camera
	listObjEmCena[0].position.x = parseInt(listObjEmCena[7].position.x + fococamera.z * 2);
	listObjEmCena[0].position.z = listObjEmCena[7].position.z + fococamera.x * 2;
	//listObjEmCena[0].rotation.y = angulo;// Rotacionar

	fococamera.obj.position.y = pixel / 2; //listObjEmCena[7].position.y+fococamera.y; //altura
	fococamera.obj.position.x = parseInt(listObjEmCena[7].position.x - fococamera.z * 10);
	fococamera.obj.position.z = listObjEmCena[7].position.z - fococamera.x * 10;

	/*
	// ==ERRO==================================================
	if(fococamera.obj.position.x == undefined){
				console.log("ERRO!!! fococamera.obj");
	}
	if(listObjEmCena[0].position.x == undefined){
				console.log("ERRO!!! [0]");
	}
	if(listObjEmCena[7].position.x == undefined){
				console.log("ERRO!!! [7]");
	}
	if(listObjEmCena[1].position.x == undefined){
				console.log("ERRO!!! [1]");
	}
	*/

	//move ponto de luz
	listObjEmCena[1].position.x = listObjEmCena[7].position.x; //luz
	listObjEmCena[1].position.y = listObjEmCena[7].position.y + 30; //luz
	listObjEmCena[1].position.z = listObjEmCena[7].position.z; //luz

}

function moverPersonLado(varDirecao) {
	let velocidade = 2 * varDirecao;
	const retornaPositX = listObjEmCena[7].position.x;
	const retornaPositZ = listObjEmCena[7].position.z;
	listObjEmCena[7].position.x = parseInt(listObjEmCena[7].position.x + fococamera.ladoz * velocidade); //Erro nao era aqui.
	listObjEmCena[7].position.z = listObjEmCena[7].position.z + fococamera.ladox * velocidade;
	if (mudouDeCasa()) {
		if (colideSoldo()) {
			// Se bater em algo solido, voltar para posicao anterior.
			listObjEmCena[7].position.x = retornaPositX;
			listObjEmCena[7].position.z = retornaPositZ;
			//listObjEmCena[7].position.x = parseInt(listObjEmCena[7].position.x-fococamera.ladoz*velocidade); //Erro nao era aqui.
			//listObjEmCena[7].position.z = listObjEmCena[7].position.z-fococamera.ladox*velocidade;
			mudouDeCasa();
			positionCamera();
		} else {
			verificaInimigoPerto()
			//se nao bateu em nada atualizar camera
			//colideForObjetos();
			positionCamera();
			//ativarSoldado();
		}
	} else {
		positionCamera();
	}
	//atualizaMensagem();
}

//function atualizaMensagem(){
//	// Mostrar link para pagina
//	console.log("");
//}





function moverPersonagem(varDirecao) {
	let velocidade = 5 * varDirecao;
	const retornaPositX = listObjEmCena[7].position.x;
	const retornaPositZ = listObjEmCena[7].position.z;
	listObjEmCena[7].position.x = parseInt(listObjEmCena[7].position.x + fococamera.z * velocidade); //Erro nao era aqui.
	listObjEmCena[7].position.z = listObjEmCena[7].position.z + fococamera.x * velocidade;
	if (mudouDeCasa()) {
		if (colideSoldo()) {
			// Se bater em algo solido, voltar para posicao anterior.
			listObjEmCena[7].position.x = retornaPositX;
			listObjEmCena[7].position.z = retornaPositZ;
			//listObjEmCena[7].position.x = parseInt(listObjEmCena[7].position.x-fococamera.ladoz*velocidade); //Erro nao era aqui.
			//listObjEmCena[7].position.z = listObjEmCena[7].position.z-fococamera.ladox*velocidade;
			positionCamera();
		} else {
			verificaInimigoPerto()
			//se nao bateu em nada atualizar camera
			//colideForObjetos();
			positionCamera();
			//ativarSoldado();
		}
	} else {
		positionCamera();
	}
}


function addEvent(el, type, callback) {
	//console.log("joystick - ["+type+"] Adiciona eventos pra navegadores modernos e antigos");
	//Erro no joystick.addEventListener
	if (el.addEventListener) {
		el.addEventListener(type, callback);
	} else if (el.attachEvent) {
		el.adttachEvent("on" + type, callback);
	}
}


// Inicio do controle ____________________________________________________________________________

function getTouchStart(el, e) {
	// tocou a tela com o dedo
	e.pageY = e.touches[0].pageY;
	e.pageX = e.touches[0].pageX;

	//joystick.style.position  = 'absolute'; //position: absolute;
	funMousedown(el, e);
	//var novoe = e.touches[0];
	//funMousedown(joystick,novoe);
	//funMousedown(joystick,e.touches[0]); // iguinorar dulo clique.
}

function funMousedown(el, e) {
	//segurou joystick com o mouse.
	isMove = true;
	//console.log(el)
	joystickInitLeft = el.offsetLeft; // <-----38
	joystickInitTop = el.offsetTop; // <-----398
	//console.log("funMousedown(), Left="+joystickInitLeft+", Top="+joystickInitTop)
	//el.className += " isMoving"; // Não sei porqu isto esta aqui
	x = e.pageX; // <-----?
	y = e.pageY; // <-----?
	//x = window.event ? window.event.clientX : e.pageX; // <-----undefined
	//y = window.event ? window.event.clientY : e.pageY; // <-----undefined
	xel = x - el.offsetLeft; // <-----NaN
	yel = y - el.offsetTop; // <-----NaN
	//console.log("funMousedown(), x="+x+", y="+y+", xel=z"+xel+", yel="+yel);
}

function getTouchMove(el, e) {
	// Moveu o dedo na tela
	e.pageY = e.touches[0].pageY;
	e.pageX = e.touches[0].pageX;
	funMouseMove(el, e);
}

function funMouseMove(el, e) {
	//console.log("funMouseMove(), Left="+joystickInitLeft+", Top="+joystickInitTop);
	//movendo joystick (mouse)
	if (isMove) {
		e.preventDefault(); // Não sei o que faz
		//x = window.event ? window.event.clientX : e.pageX; // <-----undefined
		//y = window.event ? window.event.clientY : e.pageY; // <-----undefined
		x = e.pageX; // <-----?
		y = e.pageY; // <-----?
		//console.log("Movendo... , x="+x+", y="+y+", xel="+xel+", yel="+yel);
		el.style.left = (x - xel) + 'px';
		el.style.top = (y - yel) + 'px';

		var difLeft = el.offsetLeft - joystickInitLeft;
		var difTop = el.offsetTop - joystickInitTop;

		if (difLeft < 0) { difLeft = -1 * difLeft }
		if (difTop < 0) { difTop = -1 * difTop }

		if (difLeft > difTop) {
			if (el.offsetLeft > joystickInitLeft) {
				if (el == joystick) {
					//rotacionar(-1); //(ok)
					rotacionar(-0.25); //(ok)
				} else {
					moverPersonLado(+1);
				}
			} else if (el.offsetLeft < joystickInitLeft) {
				if (el == joystick) {
					//rotacionar(1); //(ok)
					rotacionar(0.25); //(ok)
				} else {
					moverPersonLado(-1);
				}
			}
		} if (difLeft <= difTop) {
			if (el.offsetTop > joystickInitTop) {
				if (el == joystick) {
					moverPersonagem(+1); //(ok)
				} else {
					atirar()
				}
			} else if (el.offsetTop < joystickInitTop) {
				if (el == joystick) {
					moverPersonagem(-1); //(ok)
				} else {
					atirar()
				}
			}
		}
	}
}

function funmouseup() {
	//console.log("funmouseup()");
	joystick.style.left = joystickConteiner.style.left;
	joystick.style.top = joystickConteiner.style.top;
	joystick2.style.left = joystickConteiner2.style.left;
	joystick2.style.top = joystickConteiner2.style.top;
	isMove = false;
}

//Escutando eventos joystick.
function initJoystick() {

	joystickConteiner = document.getElementById("joystickConteinerID");
	joystick = document.getElementById("joystickID");
	joystickConteiner2 = document.getElementById("joystickConteinerID2");
	joystick2 = document.getElementById("joystickID2");

	//Usando a função addEvent() para verificar qual a melhor forma de escutar o evento.

	addEvent(joystick, "mousedown", function (e) { funMousedown(joystick, e) }); // Clicou com o mouse
	addEvent(joystick2, "mousedown", function (e) { funMousedown(joystick2, e) }); // Clicou com o mouse

	addEvent(joystickConteiner, "mousemove", function (e) { funMouseMove(joystick, e) }); //Moveu o mouse
	addEvent(joystickConteiner2, "mousemove", function (e) { funMouseMove(joystick2, e) }); //Moveu o mouse
	//addEvent(document, "mousemove", function (e) {funMouseMove(joystick,e)}); //Moveu o mouse
	addEvent(document, "mouseup", function () { funmouseup() }); //Soltou o mouse 

	//--------------------

	addEvent(joystick, "touchstart", function (e) { getTouchStart(joystick, e) }); // Clicou com o mouse
	addEvent(joystick2, "touchstart", function (e) { getTouchStart(joystick2, e) }); // Clicou com o mouse

	addEvent(joystickConteiner, "touchmove", function (e) { getTouchMove(joystick, e) }); //Moveu o mouse
	addEvent(joystickConteiner2, "touchmove", function (e) { getTouchMove(joystick2, e) }); //Moveu o mouse
	//addEvent(document, "touchmove", function (e) {getTouchMove(joystick,e)}); //Moveu o mouse
	addEvent(document, "touchend", function () { funmouseup() }); //Soltou o mouse
};

var material;

function init(NumFase) {
	DivIntro = document.getElementById("DivIntro");
	wolfenweaponID = document.getElementById("wolfenweaponID");
	wolfeRostoID = document.getElementById("wolfeRostoID");

	spanTarget = document.getElementById("spanTarget")
	spanPosit = document.getElementById("spanPosit")

	scoreID = document.getElementById("scoreID")
	healthID = document.getElementById("healthID")
	ammoID = document.getElementById("ammoID")


	material = initMaterial(THREE, stnUrlImg);

	scene = new THREE.Scene();
	// Nevoeiro ==================================
	scene.background = new THREE.Color(0x000000);
	scene.fog = new THREE.Fog(0x000000, 1, 1000);
	// Nevoeiro ==================================


	// =Camera================================================================
	//listObjEmCena[0] = new THREE.PerspectiveCamera(50, largura / altura, 1, pixel3d * 10000);
	listObjEmCena[0] = new THREE.PerspectiveCamera(50, largura / altura, 1, pixel3d * 80);
	scene.add(listObjEmCena[0]);
	listObjEmCena[0].position.x = -80;
	listObjEmCena[0].position.y = 90;
	listObjEmCena[0].position.z = 280;
	// Criar um target para a camera. controls.target.set()

	//=luz==============================================================
	listObjEmCena[1] = new THREE.PointLight("rgb(255,255,255)", 1, 5000);
	scene.add(listObjEmCena[1]);
	listObjEmCena[1].position.y = 50;

	//=luz==============================================================
	listObjEmCena[2] = new THREE.SpotLight("rgb(255,255,255)");
	listObjEmCena[2].position.set(10, 10, 10);
	listObjEmCena[2].castShadow = true;
	listObjEmCena[2].shadow.mapSize.width = 1024;
	listObjEmCena[2].shadow.mapSize.height = 1024;
	listObjEmCena[2].shadow.camera.near = 500;
	listObjEmCena[2].shadow.camera.far = 4000;
	listObjEmCena[2].shadow.camera.fov = 30;
	scene.add(listObjEmCena[2]);
	listObjEmCena[2].position.x = 169;
	listObjEmCena[2].position.y = 202;
	listObjEmCena[2].position.z = 112;


	// =Objeto==============================================================
	geometry[3] = new THREE.BoxGeometry(15, 50, 15);
	listObjEmCena[3] = new THREE.Mesh(geometry[3], material.solidos[0]);
	/*
	scene.add(listObjEmCena[3]);
	listObjEmCena[3].position.x = -98;
	listObjEmCena[3].position.y = 25;
	*/

	// =Objeto==============================================================
	//geometry[4] = new THREE.BoxGeometry(30,35,30);
	listObjEmCena[4] = new THREE.Mesh(geometry[3], material.solidos[0]);
	/*
	scene.add(listObjEmCena[4]);
	listObjEmCena[4].position.x = 78;
	listObjEmCena[4].position.y = 15;
	listObjEmCena[4].position.z = 0;
	*/

	// =Objeto==============================================================
	//geometry[5] = new THREE.BoxGeometry(10,60,20);
	listObjEmCena[5] = new THREE.Mesh(geometry[3], material.solidos[0]);
	/*
	scene.add(listObjEmCena[5]);
	listObjEmCena[5].position.x = 32;
	listObjEmCena[5].position.y = 30;
	listObjEmCena[5].position.z = 78;
	*/

	// =Objeto==============================================================
	//geometry[6] = new THREE.BoxGeometry(10,40,10);
	listObjEmCena[6] = new THREE.Mesh(geometry[3], material.solidos[0]);
	/*
	scene.add(listObjEmCena[6]);
	listObjEmCena[6].position.x = -61;
	listObjEmCena[6].position.y = 20;
	listObjEmCena[6].position.z = -70;
	*/

	// =Objeto==============================================================
	var geometryBloco = new THREE.BoxGeometry(20, 60, 20); // Avatar
	listObjEmCena[7] = new THREE.Mesh(geometryBloco, material.solidos[0]);// Avatar
	//scene.add(listObjEmCena[7]);
	listObjEmCena[7].position.x = 0;
	listObjEmCena[7].position.y = pixel / 2;
	listObjEmCena[7].position.z = 0;

	initFocoCamera();

	// =Objeto==============================================================
	//geometry[8] = new THREE.BoxGeometry(10,90,10);
	listObjEmCena[8] = new THREE.Mesh(geometryBloco, material.solidos[0]);
	/*
	scene.add(listObjEmCena[8]);
	listObjEmCena[8].position.x = -39;
	listObjEmCena[8].position.y = 15;
	listObjEmCena[8].position.z = 67;
	*/

	// =Objeto==============================================================
	criarBalas();

	if (NumFase == 0) {
		faseAtual = mapa;
	} else {
		faseAtual = fase(NumFase);
	}

	let totalObjetos = 10;
	//faseAtual.length

	let matAtual = 0
	let geometryPorta1 = new THREE.BoxGeometry(5, pixel + 8, pixel - 1, 1, 1, 1)
	// //var geometryPorta2 = new THREE.BoxGeometry(pixel-1, pixel+8, 2, 1, 1, 1)
	// //var geometryteto = aaawaanew THREE.BoxGeometry(pixel*3,2,pixel*3); // Teto

	/*RegraALTURA = [	
		"buraco", // 0 = sem chão = 0 (E sem parede)
		"piso", // 1 = chão = (0 - pixel)
		"degrau1", // 2 = degrau1 = 0 - pixel) + 1 * pixel/4
		"degrau2", // 3 = degrau2 = (0 - pixel) + 2 * pixel/4
		"degrau3", // 4 = degrau3 = (0 - pixel) + 3 * pixel/4
		"parede", // 5 = parede = 0
	]
	RegraTIPO = [
		"nada", //nada=0 (0)
		"inicio", //inicio=1
		"final", //final=2
		"inimigo", //inimigo=3 (soldado, cachoro, mostro)
		"objeto", //objetos=4 (Comida, Arma)
		"decoracaosenario", //decoracaosenario=5 (Plantas, luminarias)
		"porta"	// Porta=6 (varios formatos de porta)
	]*/

	for (let LinObjs = 0; LinObjs < faseAtual.length; LinObjs++) {
		for (var colObjs = 0; colObjs < faseAtual[LinObjs].length; colObjs++) {
			console.log("for[" + faseAtual[LinObjs][colObjs] + "]" + RegraALTURA[faseAtual[LinObjs][colObjs][0]] + "," + RegraTIPO[faseAtual[LinObjs][colObjs][2]]);


			if (RegraTIPO[faseAtual[LinObjs][colObjs][2]] == "inicio" || faseAtual[LinObjs][colObjs][3] == 99) {
				console.log("Inicio definido!");
				listObjEmCena[7].position.x = (LinObjs * pixel);
				listObjEmCena[7].position.z = (colObjs * pixel) * -1;

			} else if (RegraTIPO[faseAtual[LinObjs][colObjs][2]] == "final") {
				alert("Final definido!");
			} else if (RegraTIPO[faseAtual[LinObjs][colObjs][2]] == "porta") {
				totalObjetos++;
				faseAtual[LinObjs][colObjs][4] = totalObjetos;
				if (faseAtual[LinObjs][colObjs][3] == 2) {
					// Porta (06 - antigo 55 e 56 - matwolfvvc055).
					listObjEmCena[totalObjetos] = new THREE.Mesh(geometryPorta1, material.portas[1]);
					listObjEmCena[totalObjetos].game = "porta1";
					listObjEmCena[totalObjetos].position.y = 45;
					listObjEmCena[totalObjetos].estagio = 50;
					// Criar lateral1 da porta1 // Batente da porta(antigo 29 - matwolfvvc056).
					totalCena++
					listCenografia[totalCena] = new THREE.Mesh(geometryPorta1, material.portas[2]);
					listCenografia[totalCena].position.y = 45;
					listCenografia[totalCena].position.x = (LinObjs * pixel);
					listCenografia[totalCena].position.z = (colObjs * pixel + (50)) * -1;
					listCenografia[totalCena].rotation.y = 1.5708 // Rotacional 90 graus
					scene.add(listCenografia[totalCena]); // Adicionar lateral da porta da cena
					// Criar lateral2 da porta1 // Batente da porta(antigo 29 - matwolfvvc056).
					totalCena++
					listCenografia[totalCena] = new THREE.Mesh(geometryPorta1, material.portas[2]);
					listCenografia[totalCena].position.y = 45;
					listCenografia[totalCena].position.x = (LinObjs * pixel);
					listCenografia[totalCena].position.z = (colObjs * pixel - (50)) * -1;
					listCenografia[totalCena].rotation.y = 1.5708 // Rotacional 90 graus
					scene.add(listCenografia[totalCena]); // Adicionar lateral da porta da cena
				} else {
					//if(faseAtual[LinObjs][colObjs][1]==12){
					// 14 (anterior56) Porta2 rotacionada 
					matAtual = faseAtual[LinObjs][colObjs][3];
					listObjEmCena[totalObjetos] = new THREE.Mesh(geometryPorta1, material.portas[1]);
					listObjEmCena[totalObjetos].rotation.y = 1.5708
					listObjEmCena[totalObjetos].game = "porta2";
					listObjEmCena[totalObjetos].position.y = 45;
					listObjEmCena[totalObjetos].estagio = 50;
					// Criar lateral1 da porta2 // Batente da porta(antigo 29 - matwolfvvc056).
					totalCena++
					listCenografia[totalCena] = new THREE.Mesh(geometryPorta1, material.portas[2]);
					listCenografia[totalCena].position.y = 45;
					listCenografia[totalCena].position.x = (LinObjs * pixel + (50));
					listCenografia[totalCena].position.z = (colObjs * pixel) * -1;
					scene.add(listCenografia[totalCena]); // Adicionar lateral da porta da cena
					// Criar lateral2 da porta2 // Batente da porta(antigo 29 - matwolfvvc056).
					totalCena++
					listCenografia[totalCena] = new THREE.Mesh(geometryPorta1, material.portas[2]);
					listCenografia[totalCena].position.y = 45;
					listCenografia[totalCena].position.x = (LinObjs * pixel - (50));
					listCenografia[totalCena].position.z = (colObjs * pixel) * -1;
					scene.add(listCenografia[totalCena]); // Adicionar lateral da porta da cena
				}
				scene.add(listObjEmCena[totalObjetos]);
				listObjEmCena[totalObjetos].position.x = (LinObjs * pixel);
				listObjEmCena[totalObjetos].position.z = (colObjs * pixel) * -1;

			} else if (faseAtual[LinObjs][colObjs][2] == 4 || RegraTIPO[faseAtual[LinObjs][colObjs][2]] == "objeto") {
				totalObjetos++;
				faseAtual[LinObjs][colObjs][4] = totalObjetos;
				listObjEmCena[totalObjetos] = criaObjeto(faseAtual[LinObjs][colObjs][3], LinObjs, colObjs, totalObjetos, THREE, material);
				    
				scene.add(listObjEmCena[totalObjetos].obj);

			} else if (RegraTIPO[faseAtual[LinObjs][colObjs][2]] == "inimigo") {
				totalObjetos++;
				faseAtual[LinObjs][colObjs][4] = totalObjetos;
				listObjEmCena[totalObjetos] = criaInimigo(faseAtual[LinObjs][colObjs][3], LinObjs, colObjs, THREE, material, listaDeInimigos.length);
				scene.add(listObjEmCena[totalObjetos].obj);
				listaDeInimigos[listaDeInimigos.length] = totalObjetos;

			} else if (RegraTIPO[faseAtual[LinObjs][colObjs][2]] == "decoracaosenario") {
				totalObjetos++;
				faseAtual[LinObjs][colObjs][4] = totalObjetos;
				listObjEmCena[totalObjetos] = criaDecoracao(faseAtual[LinObjs][colObjs][3], LinObjs, colObjs, totalObjetos, THREE, material);
				scene.add(listObjEmCena[totalObjetos].obj);


			}

			if (faseAtual[LinObjs][colObjs][0] !== 0) {
				totalCena++;
				listObjEmCena[totalCena] = criaSoldido(faseAtual[LinObjs][colObjs], LinObjs, colObjs, THREE, material);
				scene.add(listObjEmCena[totalCena].obj);


				if (faseAtual[LinObjs][colObjs][0] == 1) {
					// "piso", // 1 = chão
					totalCena++;
					listObjEmCena[totalCena] = initTeto(faseAtual[LinObjs][colObjs][1], LinObjs, colObjs, THREE, material);
					scene.add(listObjEmCena[totalCena].obj);
				}

				//totalCena++ 
				//listObjEmCena[totalCena] = criaSoldido(faseAtual[LinObjs][colObjs][3],LinObjs,colObjs, totalObjetos);
				//scene.add(listCenografia[totalCena].obj);
				//CriarSolido(LinObjs,colObjs, totalCena+1);
			}
		}
	}

	matAtual = 0

	//console.log("listObjEmCena.length="+listObjEmCena.length);

	renderer.setSize(largura, altura);

	document.body.appendChild(renderer.domElement);

	//document.addEventListener("keydown", keyPush);
	addEvent(document, "keydown", function (e) { keyPush(e) }); // Digitou no teclado
	addEvent(document, "mousedown", function (e) { codigodetiro(e) }); // Clocou com o mouse a tela com o dedo //CODIGO DE TIRO

	//console.log(listObjEmCena[11]);
	rotacionar(3);
	//rotacionar(3.1415);	

	//renderizar(); 
	//console.log(listObjEmCena[0]);
	//console.log(listObjEmCena[2]);

	DivIntro.style.display = "none"; //Esconder Janela de Informações.

	initJoystick();
	animate();

};

function initFocoCamera() {
	var geometryfoco = new THREE.BoxGeometry(1, 1, 1);
	fococamera.obj = new THREE.Mesh(geometryfoco, material.solidos[1]);
	//scene.add(dadosMetaVerso.focoCamera); //Não mostra o foco.
}



const btInit1 = document.getElementById("btInit1");
btInit1.addEventListener("click", async () => { init(1) });
const btInit2 = document.getElementById("btInit2");
btInit2.addEventListener("click", async () => { init(2) });
const btInit3 = document.getElementById("btInit3");
btInit3.addEventListener("click", async () => { init(3) });
const btInit4 = document.getElementById("btInit4");
btInit4.addEventListener("click", async () => { init(4) });