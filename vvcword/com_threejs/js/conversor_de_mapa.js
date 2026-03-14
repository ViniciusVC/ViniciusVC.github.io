
import { RegraTIPOVelha} from "./regradositens.js";
import { fase } from "./fases/fases.js";

let mapa = [];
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