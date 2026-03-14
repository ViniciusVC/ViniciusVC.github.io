// Dados dosinimigos do WOLF

function criaImagem(tempString){
	const enemyTexture = new Image();
    enemyTexture.src = tempString;
	return enemyTexture;
}


function DadosInimigoWolf(){
	
let tempDadosInimigo = [
		'',		
	{ //---Inimigo-1---------------------------
		info:{
			nome:'Soldado Marrom',
			vida:50,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: true,
			largura: 53, // //20
    		altura: 53, // 50
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 60,
			positiony: -12
		},
		parado:{ 
			img:[],
			stg:[
				'img/inimigos/wolf/soldadoa1.png', //Soldado andando 1
				'img/inimigos/wolf/soldadoa2.png', //Soldado andando 2
				'img/inimigos/wolf/soldadoa3.png', //Soldado andando 3
				'img/inimigos/wolf/soldadoa4.png', //Soldado andando 4
			]
		},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/wolf/soldadoa5.png', //Soldado atirando 5
				'img/inimigos/wolf/soldadoa6.png', //Soldado atirando 6
				'img/inimigos/wolf/soldadoa7.png', //Soldado atirando 7
			]
		},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/wolf/soldadoa8.png', //Soldado Morrendo 8
				'img/inimigos/wolf/soldadoa9.png', //Soldado Morrendo 9
				'img/inimigos/wolf/soldadoa10.png', //Soldado Morrendo 10 
				'img/inimigos/wolf/soldadoa11.png', //Soldado Morrendo 11
			]
		},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/wolf/soldadoa12.png', //Soldado headshot
			]
		},
		machucou:{
			img:[],
			stg:[
				'img/inimigos/wolf/soldadoa8.png', //Soldado Machucado
			]
		}
	},
	{ //---Inimigo-2---------------------------
		info:{
			nome:'Cão de Guarda',
			vida:80,
			dano:15,
			pontos:40,
			velocidade:3,
			alcance:50,

			tiro: false,
			largura: 53, //30,
			altura: 60, //20,	
			larguraHead: 10,
    		alturaHead: 10,
			scala: 60,
			positiony: -20
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/wolf/dog1.png', //Cao andando
				'img/inimigos/wolf/dog2.png', //Cao andando
				'img/inimigos/wolf/dog3.png', //Cao andando
				'img/inimigos/wolf/dog4.png', //Cao andando
			]
		},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/wolf/dog5.png', //Cao atacando
				'img/inimigos/wolf/dog6.png', //Cao atacando
				'img/inimigos/wolf/dog7.png', //Cao atacando
			]
		},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/wolf/dog8.png', //Cao Morrendo
				'img/inimigos/wolf/dog9.png', //Cao Morrendo
				'img/inimigos/wolf/dog10.png', //Cao Morrendo
				'img/inimigos/wolf/dog11.png', //Cao Morrendo
			]
		},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/wolf/dog8.png', //Cao hadshot
			]
		},		
		machucou:{
			img:[],
			stg:[
				'img/inimigos/wolf/dog8.png', //Cao Machucado
			]
		}
	},
	{ //---Inimigo-3---------------------------
		info:{
			nome:'Soldado Azul',
			vida:100,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: true,
			largura: 53, //20,
    		altura: 53, //50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 60,
			positiony: -12
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/wolf/azul_andando_1.png', //Soldado andando 1
				'img/inimigos/wolf/azul_andando_2.png', //Soldado andando 2
				'img/inimigos/wolf/azul_andando_3.png', //Soldado andando 3
				'img/inimigos/wolf/azul_andando_4.png', //Soldado andando 4
			]
		},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/wolf/azul_atirando_5.png', //Soldado atirando 5
				'img/inimigos/wolf/azul_atirando_6.png', //Soldado atirando 6
				'img/inimigos/wolf/azul_atirando_7.png', //Soldado atirando 7
			]
		},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/wolf/azul_morrendo_8.png', //Soldado Morrendo 8
				'img/inimigos/wolf/azul_morrendo_9.png', //Soldado Morrendo 9
				'img/inimigos/wolf/azul_morrendo_10.png', //Soldado Morrendo 10 
				'img/inimigos/wolf/azul_morrendo_11.png', //Soldado Morrendo 11
			]
		},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/wolf/azul_had_12.png', //Soldado headshot
			]
		},		
		machucou:{
			img:[],
			stg:[
				'img/inimigos/wolf/azul_morrendo_8.png', //Soldado Machucado
			]
		}
	},	
	{ //---Inimigo-4---------------------------
		info:{
			nome:'Soldado Branco',
			vida:100,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: true,
			largura: 53, //20,
    		altura: 60, //50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 80,
			positiony: -10
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/wolf/branco_andando_1.png', //Soldado andando 1
				'img/inimigos/wolf/branco_andando_2.png', //Soldado andando 2
				'img/inimigos/wolf/branco_andando_3.png', //Soldado andando 3
				'img/inimigos/wolf/branco_andando_4.png', //Soldado andando 4
			]
		},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/wolf/branco_atirando_5.png', //Soldado atirando 5
				'img/inimigos/wolf/branco_atirando_6.png', //Soldado atirando 6
				'img/inimigos/wolf/branco_atirando_7.png', //Soldado atirando 7
			]
		},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/wolf/branco_morrendo_8.png', //Soldado Morrendo 8
				'img/inimigos/wolf/branco_morrendo_9.png', //Soldado Morrendo 9
				'img/inimigos/wolf/branco_morrendo_10.png', //Soldado Morrendo 10 
				'img/inimigos/wolf/branco_morrendo_11.png', //Soldado Morrendo 11
			]
		},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/wolf/branco_hand_12.png', //Soldado headshot
			]
		},
		machucou:{
			img:[],
			stg:[
				'img/inimigos/wolf/branco_morrendo_8.png', //Soldado Machucado
			]
		},
	},
	]


	for(let numInimig=1; numInimig<tempDadosInimigo.length; numInimig++){
		// primeiro inimigo é o numero 1, por isso começa com 1.
		for(let i=0; i<tempDadosInimigo[numInimig].parado.stg.length; i++){
			tempDadosInimigo[numInimig].parado.img[i] = criaImagem(tempDadosInimigo[numInimig].parado.stg[i]);
		}
		for(let i=0; i<tempDadosInimigo[numInimig].atacando.stg.length; i++){
			tempDadosInimigo[numInimig].atacando.img[i] = criaImagem(tempDadosInimigo[numInimig].atacando.stg[i]);
		}
		for(let i=0; i<tempDadosInimigo[numInimig].morrendo.stg.length; i++){
			tempDadosInimigo[numInimig].morrendo.img[i] = criaImagem(tempDadosInimigo[numInimig].morrendo.stg[i]);
		}
		for(let i=0; i<tempDadosInimigo[numInimig].headshot.stg.length; i++){
			tempDadosInimigo[numInimig].headshot.img[i] = criaImagem(tempDadosInimigo[numInimig].headshot.stg[i]);
		}
		for(let i=0; i<tempDadosInimigo[numInimig].machucou.stg.length; i++){
			tempDadosInimigo[numInimig].machucou.img[i] = criaImagem(tempDadosInimigo[numInimig].machucou.stg[i]);
		}

	}

	return tempDadosInimigo;
}
//export default DadosInimigoWolf;
export {DadosInimigoWolf};	