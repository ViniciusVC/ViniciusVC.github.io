
import { RegraTIPOVelha} from "./regradositens.js";
//import { funImgList } from "./imglist.js";  
import { fase } from "./fases.js";
//import { initInimigosEditor } from "./initInimigos.js";
//import { initMaterial } from "./materiais.js";
//import { criaSoldido, initTeto } from "./solido.js";
//import { criaInimigo } from "./inimigo.js";
//import { criaObjeto } from "./objetos.js";
//import { criaDecoracao } from "./decoracao.js";
//import {controlesCamera}  from './controlesCamera.js';

let mapa = [];

/*
const containerMapas = document.getElementById('mapa');
const divCodigo = document.getElementById('divCodigo');
const infoCordenadas = document.getElementById('infoCordenadas');
const infoValor = document.getElementById('infoValor');
const infoTotal = document.getElementById('infoTotal');
const infoAltura = document.getElementById('infoAltura');
const infoMatSolido = document.getElementById('infoMatSolido');
const infImgSolido = document.getElementById('infImgSolido');
const infoTipo = document.getElementById('infoTipo');
const infoMatSprit = document.getElementById('infoMatSprit');
const infImgExtra = document.getElementById('infImgExtra');
*/

let linhasMapa = 0;
let colunasMapa = 0;

let cellAtual = [0, 0, 0, 0];
let LAtual = 0;
let CAtual = 0;
var stnUrlImg;

var DadosInimigo;

function carregarMapa(numfase) {
	console.log("carregarMapa("+numfase+")");
	mapa = fase(numfase);
	let novoMapa = []
	console.log("fase="+mapa.info.nomeDaFase+". universo="+mapa.info.universo);// mapa.info.mapa
	
	//stnUrlImg = funImgList(mapa.info.universo);
	//DadosInimigo = initInimigosEditor(mapa.info.universo);

	linhasMapa = mapa.mapa.length;
	colunasMapa = mapa.mapa[0].length;
	
	// Carregando mapa
	infoTotal.innerText = "Total de " + linhasMapa + " linhas e " + colunasMapa + " colunas neste mapa.";

	for (let i = 0; i < linhasMapa; i++) {
		
		novoMapa[i] = [];
		for (let j = 0; j < colunasMapa; j++) {
			novoMapa[i][j] = identCasa(i, j);
			/*
			//const valor = mapa[i][j];
			//"buraco", // 0 = sem chão = 0 (E sem parede)
			//"piso", // 1 = chão = (0 - pixel)
			//"degrau1", // 2 = degrau1 = 0 - pixel) + 1 * pixel/4
			//"degrau2", // 3 = degrau2 = (0 - pixel) + 2 * pixel/4
			//"degrau3", // 4 = degrau3 = (0 - pixel) + 3 * pixel/4
			//"parede", // 5 = parede = 0
			if (mapa.mapa[i][j][0] !== 0) {
				tile.style.backgroundImage = `url(${stnUrlImg.urlImgMat[mapa.mapa[i][j][1]]})`;
				if (RegraALTURA[mapa.mapa[i][j][0]] == "piso") {
					tile.style.filter = "brightness(100%)";
				} else if (RegraALTURA[mapa.mapa[i][j][0]] == "degrau1") {
					tile.style.filter = "brightness(90%)";
				} else if (RegraALTURA[mapa.mapa[i][j][0]] == "degrau2") {
					tile.style.filter = "brightness(80%)";
				} else if (RegraALTURA[mapa.mapa[i][j][0]] == "degrau3") {
					tile.style.filter = "brightness(70%)";
				} else if (RegraALTURA[mapa.mapa[i][j][0]] == "parede") {
					//				} else if (RegraALTURA[mapa.mapa.map[i][j][0]] == "parede") {
					tile.style.filter = "brightness(60%)";
				}
			}
			if (mapa.mapa[i][j][2] !== 0) {
				// riar uma imagem dentro da Celula.
				//const div = document.getElementById("minhaDiv"); // 1. Seleciona a div onde a imagem será inserida
				const img = document.createElement("img"); // 2. Cria a tag <img>
				img.src = identImg(i, j);
				img.alt = i + "_" + j; // 4. (Opcional) Define outros atributos, como alt e estilo
				img.style.width = "90%";
				tile.appendChild(img); // 5. Adiciona a imagem dentro da div
			}
			*/
		}
	}

	MostrarCodigo(novoMapa);
}


function identCasa(i, j) {
	if (mapa.mapa[i][j][2] == 6) {
		return 400+mapa.mapa[i][j][3]; //400 "porta" (450=rotacionar porta) 
	} else if (RegraTIPOVelha[mapa.mapa[i][j][2]] == "inicio") {
		return 	101; //100 "objetos" (inicio, final, arma, munição, energia, chave, pontos)
	} else if (RegraTIPOVelha[mapa.mapa[i][j][2]] == "final") {
		return 	102; //100 "objetos" (inicio, final, arma, munição, energia, chave, pontos)
	} else if (mapa.mapa[i][j][2] == 3) {
		return 200 + mapa.mapa[i][j][3] //200 "inimigo"
	} else if (RegraTIPOVelha[mapa.mapa[i][j][2]] == "objeto") {
		return 100+mapa.mapa[i][j][3]; //100 "objetos" (inicio, final, arma, munição, energia, chave, pontos)
	} else if (RegraTIPOVelha[mapa.mapa[i][j][2]] == "decoracaosenario") {
		return 300+mapa.mapa[i][j][3]; //300 "decoracaosenario"
	} else if (mapa.mapa[i][j][0] == 5) {
		return 500+mapa.mapa[i][j][1];
	} else if (mapa.mapa[i][j][0] == 0) {
		return 0;
	} else {
		//alert("Erro na leitura de um tipo");
		return 0;
	}
}


function MostrarCodigo(novoMapa) {
	let stgCodigo = '  return { \r info: {nomeDaFase:"'+mapa.info.nomeDaFase+'", \r universo:'+mapa.info.universo+'}, \r mapa:[ \r'
	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			if(novoMapa[i][j]==0){
				stgCodigo += " [ 0 ] ,"	
			}else{
				stgCodigo += "[" + novoMapa[i][j] + "],"
			}
			// [RegraALTURA, MAT-SOLDO, TIPO, MAT-SPRIT]
		}
		stgCodigo += "], \r";
	}
	stgCodigo += "] ";
	divCodigo.innerText = stgCodigo;
}

const btInit1 = document.getElementById("btCarregarMapa1");
btInit1.addEventListener("click", async () => { carregarMapa(1) });