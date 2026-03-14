
const RegraALTURA = [	
	"buraco", // 0 = sem chão = 0 (E sem parede)
	"piso", // 1 = chão = (0 - pixel)
	"degrau1", // 2 = degrau1 = 0 - pixel) + 1 * pixel/4
	"degrau2", // 3 = degrau2 = (0 - pixel) + 2 * pixel/4
	"degrau3", // 4 = degrau3 = (0 - pixel) + 3 * pixel/4
	"parede", // 5 = parede = 0
];

const RegraTIPOVelha = [
	"nada", //nada=0 (0)
	"inicio", //inicio=1
	"final", //final=2
	"inimigo", //inimigo=3 (soldado, cachoro, mostro)
	"objeto", //objetos=4 (Comida, Arma)
	"decoracaosenario", //decoracaosenario=5 (Plantas, luminarias)
	"porta"	// Porta=6 (varios formatos de porta)
];

function RegraTIPO(numTIPO) {
	if(numTIPO==0){
		//0 "nada"
		return "nada";
	}else if (100<numTIPO && numTIPO<200){
		//100 "objetos" (inicio, final, arma, munição, energia, chave, pontos)
		return "objetos";
	}else if (200<numTIPO && numTIPO<300){
		//200 "inimigo"
		return "inimigo";
	}else if (300<numTIPO && numTIPO<400){
		//300 "decoracaosenario"
		return "decoracaosenario";
	}else if (400<numTIPO && numTIPO<500){
		//400 "porta" (450=rotacionar porta)
		return "porta";
	}else if (500<numTIPO && numTIPO<600){
		//500 "solidos (texturas, bloco grande)
		return "solidos";
	}else if (600<numTIPO){
		//600 "escada" (texturas, meio bloco)
		return "escada";
	}else{
		return "erro";
	}
};


// Retorna total a ser subtraido para encontrar o index do tipo de objeto.
function SubtraiTIPO(strgTIPO) {
	if(strgTIPO=="nada"){
		return 0;
	}else if (strgTIPO=="objetos"){
		return 100;
	}else if (strgTIPO=="inimigo"){
		return 200;
	}else if (strgTIPO=="decoracaosenario"){
		return 300;
	}else if (strgTIPO=="porta"){
		return 400;
	}else if (strgTIPO=="solidos"){
		return 500;
	}else if (strgTIPO=="escada"){
		return 600;
	}else{
		return 0;
	}
};


const defineAltura = [
	0, // 0 "buraco" sem chão e sem parede 
	-55, // 1 "piso" 1 = chão 
	-30, // 2 degrau1 = (45 - pixel) + 1 * pixel/4
	-5, // 3 degrau2 = (45 - pixel) + 2 * pixel/4
	20,// 4 degrau3 = (45 - pixel) + 3 * pixel/4
	45 //5 parede =  45
]

//const PIXEL = 100; //100;
const PIXEL = 64; //100;

export {RegraTIPOVelha, RegraALTURA, RegraTIPO, defineAltura, SubtraiTIPO, PIXEL};
//export default initObjetos;