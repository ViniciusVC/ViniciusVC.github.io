
const armas_Wolf = [
		{
			nome: "soco",
			icone:"img/interface/wolf/wolfenweapon_0_0.png",
			imgmunicao:"img/interface/wolf/wolfenweapon_0_0.png",
			recarga:0,
			balas:1,
			maxBalas:1,
			repeticao:false,
			porte:true,
			capsula:false, // não solta capsula
			parada:[
				"img/interface/wolf/wolfenweapon_0_0.png",
				"img/interface/wolf/wolfenweapon_0_1'.png"
			],
			atirando:[
				"img/interface/wolf/wolfenweapon_0_2.png",
				"img/interface/wolf/wolfenweapon_0_3.png",
				"img/interface/wolf/wolfenweapon_0_4.png"
			],
			recarga:[
				"img/interface/wolf/wolfenweapon_0_0.png",
				"img/interface/wolf/wolfenweapon_0_0.png",
			]
		},
		{
			nome: "faca",
			icone:"/img/objetos/wolf/arma1.png",
			imgmunicao:"img/interface/wolf/wolfenweapone_1_0.jpg",
			recarga:0,
			balas:1,
			maxBalas:1,
			repeticao:false,
			porte:true,
			capsula:false, // não solta capsula
			parada:[
				"img/interface/wolf/wolfenweapon_1_0.png",
				"img/interface/wolf/wolfenweapon_1_1.png"
			],
			atirando:[
				"img/interface/wolf/wolfenweapon_1_2.png",
				"img/interface/wolf/wolfenweapon_1_3.png",
				"img/interface/wolf/wolfenweapon_1_4.png"
			],
			recarga:[
				"img/interface/wolf/wolfenweapon_0_0.png",
				"img/interface/wolf/wolfenweapon_0_0.png",
			]
		},
		{
			nome: "pistola",
			icone:"/img/objetos/wolf/arma2.png",
			imgmunicao:"img/interface/wolf/wolfenweapon_2_0.png",
			recarga:10,
			balas:10,
			maxBalas:30,
			repeticao:false,
			porte:false,
			capsula:false, // Solta capsula quando atira.
			parada:[
				"img/interface/wolf/wolfenweapon_2_0.png",
				"img/interface/wolf/wolfenweapon_2_1.png"
			],
			atirando:[
				"img/interface/wolf/wolfenweapon_2_2.png",
				"img/interface/wolf/wolfenweapon_2_3.png",
				"img/interface/wolf/wolfenweapon_2_4.png"
			],
			recarga:[
				"img/interface/wolf/wolfenweapon_0_0.png",
				"img/interface/wolf/wolfenweapon_0_0.png",
			]
		},
		{
			nome: "metralhadora",
			icone:"/img/objetos/wolf/arma3.png",
			imgmunicao:"img/interface/wolf/twolfsprite03.png",
			recarga:20,
			balas:50,
			maxBalas:100,
			repeticao:true,
			intervalo:8, 
			porte:false,
			capsula:false, // Solta capsula quando atira.
			parada:[
				"img/interface/wolf/wolfenweapon_3_0.png",
				"img/interface/wolf/wolfenweapon_3_1.png"
			],
			atirando:[
				"img/interface/wolf/wolfenweapon_3_2.png",
				"img/interface/wolf/wolfenweapon_3_3.png",
				"img/interface/wolf/wolfenweapon_3_4.png"
			],
			recarga:[
				"img/interface/wolf/wolfenweapon_0_0.png",
				"img/interface/wolf/wolfenweapon_0_0.png",
			]
		},
		{
			nome: "giratoria",
			icone:"/img/objetos/wolf/arma4.png",
			imgmunicao:"img/interface/wolf/twolfsprite03.png",
			recarga:100,
			balas:50,
			maxBalas:100,
			repeticao:true,
			intervalo:3,
			porte:false,
			capsula:false, // Solta capsula quando atira.
			parada:[
				"img/interface/wolf/wolfenweapon_4_0.png",
				"img/interface/wolf/wolfenweapon_4_1.png"
			],
			atirando:[
				"img/interface/wolf/wolfenweapon_4_2.png",
				"img/interface/wolf/wolfenweapon_4_3.png",
				"img/interface/wolf/wolfenweapon_4_4.png"
			],
			recarga:[
				"img/interface/wolf/wolfenweapon_0_0.png",
				"img/interface/wolf/wolfenweapon_0_0.png",
			]
		},

	]

//export default armas;
export {armas_Wolf};	