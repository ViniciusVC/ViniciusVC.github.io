// Dados dosinimigos do WOLF

function DadosInimigoWolf(){
return [
		'',		
	{ //---Inimigo-1---------------------------
		info:{
			nome:'Soldado Marrom',
			vida:100,
			dano:10,
			pontos:50,
			velocidade:2,
			alcance:100,

			tiro: true,
			largura: 20,
    		altura: 50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 60,
			positiony: -12
		},
		parado:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/soldadoa1.png', //Soldado andando 1
				'img/inimigos/wolf/soldadoa2.png', //Soldado andando 2
				'img/inimigos/wolf/soldadoa3.png', //Soldado andando 3
				'img/inimigos/wolf/soldadoa4.png', //Soldado andando 4
			]
		},
		atacando:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/soldadoa5.png', //Soldado atirando 5
				'img/inimigos/wolf/soldadoa6.png', //Soldado atirando 6
				'img/inimigos/wolf/soldadoa7.png', //Soldado atirando 7
			]
		},
		morrendo:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/soldadoa8.png', //Soldado Morrendo 8
				'img/inimigos/wolf/soldadoa9.png', //Soldado Morrendo 9
				'img/inimigos/wolf/soldadoa10.png', //Soldado Morrendo 10 
				'img/inimigos/wolf/soldadoa11.png', //Soldado Morrendo 11
			]
		},
		headshot:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/soldadoa12.png', //Soldado headshot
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
			largura: 30,
			altura: 20,	
			larguraHead: 10,
    		alturaHead: 10,
			scala: 60,
			positiony: -20
		},
		parado:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/dog1.png', //Cao andando
				'img/inimigos/wolf/dog2.png', //Cao andando
				'img/inimigos/wolf/dog3.png', //Cao andando
				'img/inimigos/wolf/dog4.png', //Cao andando
			]
		},
		atacando:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/dog5.png', //Cao atacando
				'img/inimigos/wolf/dog6.png', //Cao atacando
				'img/inimigos/wolf/dog7.png', //Cao atacando
			]
		},
		morrendo:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/dog8.png', //Cao Morrendo
				'img/inimigos/wolf/dog9.png', //Cao Morrendo
				'img/inimigos/wolf/dog10.png', //Cao Morrendo
				'img/inimigos/wolf/dog11.png', //Cao Morrendo
			]
		},
		headshot:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/dog8.png', //Cao hadshot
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
			largura: 20,
    		altura: 50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 60,
			positiony: -12
		},
		parado:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/azul_andando_1.png', //Soldado andando 1
				'img/inimigos/wolf/azul_andando_2.png', //Soldado andando 2
				'img/inimigos/wolf/azul_andando_3.png', //Soldado andando 3
				'img/inimigos/wolf/azul_andando_4.png', //Soldado andando 4
			]
		},
		atacando:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/azul_atirando_5.png', //Soldado atirando 5
				'img/inimigos/wolf/azul_atirando_6.png', //Soldado atirando 6
				'img/inimigos/wolf/azul_atirando_7.png', //Soldado atirando 7
			]
		},
		morrendo:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/azul_morrendo_8.png', //Soldado Morrendo 8
				'img/inimigos/wolf/azul_morrendo_9.png', //Soldado Morrendo 9
				'img/inimigos/wolf/azul_morrendo_10.png', //Soldado Morrendo 10 
				'img/inimigos/wolf/azul_morrendo_11.png', //Soldado Morrendo 11
			]
		},
		headshot:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/azul_had_12.png', //Soldado headshot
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
			largura: 20,
    		altura: 50,
    		larguraHead: 15,
    		alturaHead: 10,
			scala: 80,
			positiony: -10
		},
		parado:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/branco_andando_1.png', //Soldado andando 1
				'img/inimigos/wolf/branco_andando_2.png', //Soldado andando 2
				'img/inimigos/wolf/branco_andando_3.png', //Soldado andando 3
				'img/inimigos/wolf/branco_andando_4.png', //Soldado andando 4
			]
		},
		atacando:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/branco_atirando_5.png', //Soldado atirando 5
				'img/inimigos/wolf/branco_atirando_6.png', //Soldado atirando 6
				'img/inimigos/wolf/branco_atirando_7.png', //Soldado atirando 7
			]
		},
		morrendo:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/branco_morrendo_8.png', //Soldado Morrendo 8
				'img/inimigos/wolf/branco_morrendo_9.png', //Soldado Morrendo 9
				'img/inimigos/wolf/branco_morrendo_10.png', //Soldado Morrendo 10 
				'img/inimigos/wolf/branco_morrendo_11.png', //Soldado Morrendo 11
			]
		},
		headshot:{
			material:[],
			texture:[],
			Stg:[
				'img/inimigos/wolf/branco_hand_12.png', //Soldado headshot
			]
		}
	},
	]
}
//export default DadosInimigoWolf;
export {DadosInimigoWolf};	