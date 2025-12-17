
import * as THREE from './three.module.js';
//import * as THREE from 'three';
import { RegraTIPO, SubtraiTIPO, pixel } from "./regradositens.js";
import { funImgList } from "./imglist.js";  
import { fase } from "./fases.js";
import { initInimigosEditor } from "./initInimigos.js";
//import { initMaterial } from "./materiais.js";
//import { criaSoldido, initTeto } from "./solido.js";
//import { criaInimigo } from "./inimigo.js";
//import { criaObjeto } from "./objetos.js";
//import { criaDecoracao } from "./decoracao.js";
//import {controlesCamera}  from './controlesCamera.js';

let mapa = [];

const containerMapas = [document.getElementById('divMapa0'), document.getElementById('divMapa1'), document.getElementById('divMapa2'), document.getElementById('divMapa3'), document.getElementById('divMapa4')]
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

let linhasMapa = 0;
let colunasMapa = 0;
let camadasMapa = 0;

let cellAtual = [0, 0, 0, 0];
let LAtual = 0;
let CAtual = 0;
var mapaEditor = [];
var stnUrlImg;

function LoadTextEditor() {
	const divTexturasSolidos = document.getElementById('divTexturasSolidos');
	divTexturasSolidos.style.gridTemplateColumns = `repeat(8, 30px)`;

	const divTexturasPortas = document.getElementById('divTexturasPortas');
	divTexturasPortas.style.gridTemplateColumns = `repeat(8, 30px)`;

	const divTexturasObjetos = document.getElementById('divTexturasObjetos');
	divTexturasObjetos.style.gridTemplateColumns = `repeat(8, 30px)`;

	const divTexturasDecoracoes = document.getElementById('divTexturasDecoracoes');
	divTexturasDecoracoes.style.gridTemplateColumns = `repeat(8, 30px)`;

	const divTexturasArmas = document.getElementById('divTexturasArmas');
	divTexturasArmas.style.gridTemplateColumns = `repeat(8, 30px)`;
 
	const divTexturasInimigos = document.getElementById('divTexturasInimigos');
	divTexturasInimigos.style.gridTemplateColumns = `repeat(8, 30px)`;
 
	// Carregando imagens textura solidos
	for (let i = 0; i < stnUrlImg.urlImgMat.length; i++) {
		const tile = document.createElement('div');
		tile.className = 'tile';
		tile.style.backgroundImage = `url(${stnUrlImg.urlImgMat[i] || stnUrlImg.urlImgMat[0]})`;
		tile.onclick = () => trocaTextSprit(SubtraiTIPO("solidos"),i);
		divTexturasSolidos.appendChild(tile);
	}

	// Carregando imagens das portas
	for (let i = 0; i < stnUrlImg.urlImgPorta.length; i++) {
		const tile = document.createElement('div');
		tile.className = 'tile';
		tile.style.backgroundImage = `url(${stnUrlImg.urlImgPorta[i] || stnUrlImg.urlImgPorta[0]})`;
		tile.onclick = () => trocaTextSprit(SubtraiTIPO("porta"),i);
		divTexturasPortas.appendChild(tile);
	}
	

	// Carregando imagens dos Objetos
	for (let i = 0; i < stnUrlImg.urlImgObjs.length; i++) {
		const tile = document.createElement('div');
		tile.className = 'tile';
		tile.style.backgroundImage = `url(${stnUrlImg.urlImgObjs[i] || stnUrlImg.urlImgMat[0]})`;
		tile.onclick = () => trocaTextSprit(SubtraiTIPO("objetos"),i);
		divTexturasObjetos.appendChild(tile);
	}

	// Carregando imagens das Decorações
	for (let i = 0; i < stnUrlImg.urlImgCenari.length; i++) {
		const tile = document.createElement('div');
		tile.className = 'tile';
		tile.style.backgroundImage = `url(${stnUrlImg.urlImgCenari[i] || stnUrlImg.urlImgMat[0]})`;
		tile.onclick = () => trocaTextSprit(SubtraiTIPO("decoracaosenario"), i);
		divTexturasDecoracoes.appendChild(tile);
	}

	// Carregando imagens dos Objetos
	for (let i = 0; i < stnUrlImg.urlImgObjs.length; i++) {
		const tile = document.createElement('div');
		tile.className = 'tile';
		tile.style.backgroundImage = `url(${stnUrlImg.urlImgObjs[i] || stnUrlImg.urlImgMat[0]})`;
		tile.onclick = () => trocaTextSprit(SubtraiTIPO("objetos"),i);
		divTexturasArmas.appendChild(tile);
	}

	// Carregando imagens dos inimigos
	for (let i = 1; i < DadosInimigo.length; i++) {
		const tile = document.createElement('div');
		tile.className = 'tile';
		tile.style.backgroundImage = `url(${DadosInimigo[i].parado.Stg[0]})`;
		tile.onclick = () => trocaTextSprit(SubtraiTIPO("inimigo"), i);
		divTexturasInimigos.appendChild(tile);
	}

	showtextura('SOLIDOS');

}


var DadosInimigo;

function carregarMapa(numfase) {

	//Ocultar botçoes de mapas.
	document.getElementById("btCarregarMapa1").style.display = "none"; //Esconder botão1.
	document.getElementById("btCarregarMapa2").style.display = "none"; //Esconder botão2.
	document.getElementById("btCarregarMapa3").style.display = "none"; //Esconder botão3.

	console.log("carregarMapa("+numfase+")");
	mapa = fase(numfase);
	console.log("fase="+mapa.info.nomeDaFase+". universo="+mapa.info.universo);// mapa.info.mapa
	
	stnUrlImg = funImgList(mapa.info.universo);
	DadosInimigo = initInimigosEditor(mapa.info.universo);

	LoadTextEditor();
	camadasMapa = mapa.mapa.length;

	
	for (let camadaAtual = 0; camadaAtual < camadasMapa; camadaAtual++) {	
		linhasMapa = mapa.mapa[camadaAtual].length;
		colunasMapa = mapa.mapa[camadaAtual][0].length;
		// Carregando mapa
		containerMapas[camadaAtual].style.gridTemplateColumns = `repeat(${colunasMapa}, 30px)`;
		infoTotal.innerText = "Total de " + linhasMapa + " linhas e " + colunasMapa + " colunas neste mapa.";
		mapaEditor[camadaAtual] = []; 
		for (let i = 0; i < linhasMapa; i++) {
			mapaEditor[camadaAtual][i] = []; // Adicionar uma linha ao mapaEditor
			for (let j = 0; j < colunasMapa; j++) {
				const tile = document.createElement('div');
				tile.className = 'tile';
				tile.style.backgroundImage = `url(${identImg(camadaAtual, i, j)})`;
				tile.id = `cell${i}_${j}` // Nom da delula.
				tile.onclick = () => mostraInfoCell(camadaAtual, i, j);
				mapaEditor[camadaAtual][i][j] = tile;
				containerMapas[camadaAtual].appendChild(mapaEditor[camadaAtual][i][j]);
			}
		}
	}
	mostraInfoCell(1, 0, 0);
	showCamada(1)
}

var camadaAtiva = 0;

function showCamada(abaCamadaMapa){
	camadaAtiva = abaCamadaMapa;
	containerMapas[0].style.display = "none"; //Esconder camada.
	containerMapas[1].style.display = "none"; //Esconder camada.
	containerMapas[2].style.display = "none"; //Esconder camada.
	containerMapas[3].style.display = "none"; //Esconder camada.
	containerMapas[4].style.display = "none"; //Esconder camada.
	containerMapas[abaCamadaMapa].style.display = "grid"; //Mostrar camada 
}

function showtextura(abaTextura){
	const divTexturasSolidos = document.getElementById("divTexturasSolidos");
	const divTexturasPortas = document.getElementById("divTexturasPortas");
	const divTexturasObjetos = document.getElementById("divTexturasObjetos");
	const divTexturasDecoracoes = document.getElementById("divTexturasDecoracoes");
	const divTexturasArmas = document.getElementById("divTexturasArmas");
	const divTexturasInimigos = document.getElementById("divTexturasInimigos");

	divTexturasSolidos.style.display = "none"; //Esconder aba de textura.
	divTexturasPortas.style.display = "none"; //Esconder aba de textura.
	divTexturasObjetos.style.display = "none"; //Esconder aba de sprites de objetos.
	divTexturasDecoracoes.style.display = "none"; //Esconder aba de sprites de decorações.
	divTexturasArmas.style.display = "none"; // Esconder aba de sprite de armas.
	divTexturasInimigos.style.display = "none"; //Esconder aba de textura.

	if(abaTextura=="SOLIDOS"){
		divTexturasSolidos.style.display = "grid"; //Mostrar uma aba de textura.
	}else if(abaTextura=="PORTAS"){
		divTexturasPortas.style.display = "grid"; //Mostrar uma aba de textura.
	}else if(abaTextura=="OBJETOS"){
		divTexturasObjetos.style.display = "grid"; //Mostrar uma aba de textura.
	}else if(abaTextura=="DECORACAO"){
		divTexturasDecoracoes.style.display = "grid"; //Mostrar uma aba de textura.
	}else if(abaTextura=="ARMAS"){
		divTexturasDecoracoes.style.display = "grid"; //Mostrar uma aba de textura.
	}else{
		divTexturasInimigos.style.display = "grid"; //Mostrar uma aba de textura.
	}
}

function trocaTextSolido(val) {
	mapa[1][LAtual][CAtual] = [cellAtual[0],val,cellAtual[2],cellAtual[3]];
	mapaEditor[1][LAtual][CAtual].style.backgroundImage = `url(${identImg(1,LAtual, CAtual)})`;
	mostraInfoCell(1, LAtual, CAtual);
}

function trocaTextSprit(temTipo, val) {
	let tempVal =  temTipo+val
	if(val==0){
		tempVal = 0;
	}
	mapa.mapa[camadaAtiva][LAtual][CAtual] = tempVal;//[cellAtual[0],cellAtual[1],temTipo,val];
	console.log(mapa.mapa[camadaAtiva][LAtual][CAtual])
	mapaEditor[camadaAtiva][LAtual][CAtual].style.backgroundImage = `url(${identImg(camadaAtiva,LAtual, CAtual)})`;
	mostraInfoCell(1, LAtual, CAtual);
}

function mostraInfoCell(camadatemp, i, j) {
	//[RegraALTURA, MAT-SOLDO, TIPO, MAT-SPRIT]
	//Nome da cell Atual = `${LAtual}-${CAtual}`
	
	let tempValcelula = mapa.mapa[camadatemp][i][j]
	let tempTipo = RegraTIPO(tempValcelula)
	let tempIndexTextura = tempValcelula - SubtraiTIPO(tempTipo)
	LAtual=i;
	CAtual=j;
	cellAtual = tempValcelula;
	infoCordenadas.innerText = `(L:${i}, C:${j})`;
	infoValor.innerText = `[${tempValcelula}]`;
	infoAltura.innerText = ``;
	infoMatSolido.innerText =  identImg(camadatemp, i, j);
	infImgSolido.src =  identImg(camadatemp, i, j);
	infoTipo.innerText = `${tempTipo}`;
	infoMatSprit.innerText = tempIndexTextura;
	
	MostrarCodigo();
}

function identImg(camadatemp, i, j) {
	let tempCelula = mapa.mapa[camadatemp][i][j]
	let tempRegraTIPO = RegraTIPO(tempCelula)
	let tempIndex = tempCelula-SubtraiTIPO(tempRegraTIPO)
	
	if (tempRegraTIPO == "porta") {
		return stnUrlImg.urlImgPorta[tempIndex]; 
	} else if (tempCelula == 101) {
		return "img/interface/rosto_personagem1.jpg"
	} else if (tempCelula == 102) {
		return "img/interface/rosto_personagem1.jpg"
	} else if (tempRegraTIPO == "inimigo") {
		return DadosInimigo[tempIndex].parado.Stg[0];
	} else if (tempRegraTIPO == "objeto") {
		return stnUrlImg.urlImgObjs[tempIndex];
	} else if (tempRegraTIPO == "decoracaosenario") {
		return stnUrlImg.urlImgCenari[tempIndex];
	} else if (tempRegraTIPO == "solidos") {
		return stnUrlImg.urlImgMat[tempIndex];
	}else if (tempCelula !== 0) {
		return stnUrlImg.urlImgMat[0];
	} else {
		//alert("Erro na leitura de um tipo");
		return ""
	}
}


function aplicarAlteracao() {
	const tile = document.getElementById(`${LAtual}-${CAtual}`);
	const NovoValor = [2,2,2,2];
	mapa.mapa[1][LAtual][CAtual] = NovoValor;
	tile.style.backgroundImage = `url(${stnUrlImg.urlImgMat[NovoValor] || stnUrlImg.urlImgMat[0]})`;
}

function MostrarCodigo() {
	let stgCodigo = '  return { \n info: {nomeDaFase:"'+mapa.info.nomeDaFase+'",\n universo:"'+mapa.info.universo+'"},\n mapa:['

	stgCodigo += "[\n"; // inicio do andar

	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			stgCodigo += "[" + mapa.mapa[0][i][j] + "],"
		}
		stgCodigo += "], \n"; // Encerra a linha.
	}

	stgCodigo += "], \n[\n"; // Final do andar

	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			stgCodigo += "[" + mapa.mapa[1][i][j] + "],"
		}
		stgCodigo += "], \n"; // Encerra a linha.
	}
	stgCodigo += "], \n[\n"; // Final do andar

	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			stgCodigo += "[" + mapa.mapa[2][i][j] + "],"
		}
		stgCodigo += "], \n"; // Encerra a linha.
	}
	stgCodigo += "]\n"; // Final do andar
	stgCodigo += "]\n"; // Final do mapa
	divCodigo.innerText = stgCodigo;
}

function IniciarJogo() {
	const divEditor = document.getElementById("divEditor");
	const divGame = document.getElementById("divGame");
	divEditor.style.display = "none"; //Esconder Janela de Informações.
	divGame.style.display = "block"; //Esconder Janela de Informações.
	init(0);
}

const btInit1 = document.getElementById("btCarregarMapa1");
btInit1.addEventListener("click", async () => { carregarMapa(1) });
const btInit2 = document.getElementById("btCarregarMapa2");	
btInit2.addEventListener("click", async () => { carregarMapa(2) });
const btInit3 = document.getElementById("btCarregarMapa3");
btInit3.addEventListener("click", async () => { carregarMapa(3) });

document.getElementById("btShowTexturaSOLIDOS").addEventListener("click", async () => { showtextura('SOLIDOS')});
document.getElementById("btShowTexturaPORTAS").addEventListener("click", async () => { showtextura('PORTAS')});
document.getElementById("btShowTexturaOBJETOS").addEventListener("click", async () => { showtextura('OBJETOS')});
document.getElementById("btShowTexturaDECORACAO").addEventListener("click", async () => { showtextura('DECORACAO')});
document.getElementById("btShowTexturaARMAS").addEventListener("click", async () => { showtextura('ARMAS')});
document.getElementById("btShowTexturaINIMIGOS").addEventListener("click", async () => { showtextura('INIMIGOS')});

document.getElementById("btShowCamada0").addEventListener("click", async () => { showCamada(0)});
document.getElementById("btShowCamada1").addEventListener("click", async () => { showCamada(1)});
document.getElementById("btShowCamada2").addEventListener("click", async () => { showCamada(2)});
document.getElementById("btShowCamada3").addEventListener("click", async () => { showCamada(3)});
document.getElementById("btShowCamada4").addEventListener("click", async () => { showCamada(4)});