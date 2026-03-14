// Lista de imagens do WOLF

function criaImagem(tempString){
	const enemyTexture = new Image();
    enemyTexture.src = tempString;
	return enemyTexture;
}



function DadosInimigoPlaytime(){
let tempDadosInimigo = [
		'',		
	{   //---Inimigo-1---------------------------
		info:{
			nome:'Mama',
			vida:50,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: false,
			largura: 20,
    		altura: 50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 60,
			positiony: -12
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama1.png', //mama andando
				'img/inimigos/paytime/mama1.png', //mama andando
				'img/inimigos/paytime/mama1.png', //mama andando
				'img/inimigos/paytime/mama4.png', //mama andando
			]
		},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama5.png', //mama atacando
				'img/inimigos/paytime/mama6.png', //mama atacando
				'img/inimigos/paytime/mama7.png', //mama atacando
			]
		},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //mama Morrendo
				'img/inimigos/paytime/mama9.png', //mama Morrendo
				'img/inimigos/paytime/mama10.png', //mama Morrendo
				'img/inimigos/paytime/mama11.png', //mama Morrendo
		]},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //mama hadshot
		]},
		machucou:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //Soldado Machucado
			]
		}
	},
	{ //---Inimigo-2---------------------------
		info:{
			nome:'Mostro',
			vida:80,
			dano:15,
			pontos:40,
			velocidade:3,
			alcance:50,

			tiro: false,
			largura: 30,
			altura: 20,	
			larguraHead: 10,
    		alturaHead: 10,
			scala: 60,
			positiony: -20
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro1.png', //mama andando
				'img/inimigos/paytime/mostro2.png', //mama andando
				'img/inimigos/paytime/mostro3.png', //mama andando
				'img/inimigos/paytime/mostro4.png', //mama andando
		]},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro5.png', //mama atacando
				'img/inimigos/paytime/mostro6.png', //mama atacando
				'img/inimigos/paytime/mostro7.png', //mama atacando
		]},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro8.png', //mama Morrendo
				'img/inimigos/paytime/mostro9.png', //mama Morrendo
				'img/inimigos/paytime/mostro10.png', //mama Morrendo
				'img/inimigos/paytime/mostro11.png', //mama Morrendo
		]},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro8.png', //mama Hedshot
		]},
		machucou:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //Soldado Machucado
			]
		}
	},
	{ //---Inimigo-3---------------------------
		info:{
			nome:'Mama 2',
			vida:100,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: false,
			largura: 20,
    		altura: 50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 60,
			positiony: -12
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama1.png', //mama andando
				'img/inimigos/paytime/mama1.png', //mama andando
				'img/inimigos/paytime/mama1.png', //mama andando
				'img/inimigos/paytime/mama4.png', //mama andando
		]},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama5.png', //mama atacando
				'img/inimigos/paytime/mama6.png', //mama atacando
				'img/inimigos/paytime/mama7.png', //mama atacando
		]},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //mama Morrendo
				'img/inimigos/paytime/mama9.png', //mama Morrendo
				'img/inimigos/paytime/mama10.png', //mama Morrendo
				'img/inimigos/paytime/mama11.png', //mama Morrendo
		]},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //mama hadshot
		]},
		machucou:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //Soldado Machucado
			]
		}
	},	
	{ //---Inimigo-4---------------------------
		info:{
			nome:'Mostro 4',
			vida:100,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: false,
			largura: 20,
    		altura: 50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 80,
			positiony: -10
		},
		parado:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro1.png', //mama andando
				'img/inimigos/paytime/mostro2.png', //mama andando
				'img/inimigos/paytime/mostro3.png', //mama andando
				'img/inimigos/paytime/mostro4.png', //mama andando
		]},
		atacando:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro5.png', //mama atacando
				'img/inimigos/paytime/mostro6.png', //mama atacando
				'img/inimigos/paytime/mostro7.png', //mama atacando
		]},
		morrendo:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro8.png', //mama Morrendo
				'img/inimigos/paytime/mostro9.png', //mama Morrendo
				'img/inimigos/paytime/mostro10.png', //mama Morrendo
				'img/inimigos/paytime/mostro11.png', //mama Morrendo
		]},
		headshot:{
			img:[],
			stg:[
				'img/inimigos/paytime/mostro8.png', //mama Hedshot
		]},
		machucou:{
			img:[],
			stg:[
				'img/inimigos/paytime/mama8.png', //Soldado Machucado
			]
		}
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
//export default stnUrlImg;
export {DadosInimigoPlaytime};	