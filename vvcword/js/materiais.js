// materiais.js
// Define e inicializa os materiais utilizados no jogo
// import { stnUrlImg } from './imglist.js';

//var materialSolidos=[];
//var materialPortas=[];

function initMaterial(THREE, stnUrlImg) {

	let material = {
		solidos: [],
		portas: [],
		objetos: [],
		inimigo: [],	// soldado:[], cachorro:[],
		cenario: [],
		cenariodestroi: [],
		rachadura: 0,
		sangue:0
	};

	const loader = new THREE.TextureLoader();

	let urlImgrachaduraCor = loader.load("img/interface/rachadura_cor.png");
	let urlImgrachaduraMascara = loader.load("img/interface/rachadura_mascara.png");
	material.rachadura = aplicaMatTransparenteBox(urlImgrachaduraMascara, urlImgrachaduraCor, THREE);

	let urlImgSangueCor = loader.load("img/interface/sangue_cor.png");
	let urlImgSangueMascara = loader.load("img/interface/sangue_masca.png");
	material.sangue = aplicaMatTransparenteBox(urlImgSangueMascara, urlImgSangueCor, THREE);

	let urlImgMat = [];
	for (let i = 1; i < stnUrlImg.urlImgMat.length; i++) {
		urlImgMat[i] = loader.load(stnUrlImg.urlImgMat[i]);
	}

	let urlImgPorta = [];
	for (let i = 1; i < stnUrlImg.urlImgPorta.length; i++) {
		urlImgPorta[i] = loader.load(stnUrlImg.urlImgPorta[i]);
	}

	/*
	let urlImgInimigo = [];
	//console.log("stnUrlImg.urlInimigo[0][0]==>"+stnUrlImg.urlInimigo[0][0]);
	urlImgInimigo[0] = stnUrlImg.urlInimigo[0][0];
	for (let j = 1; j < stnUrlImg.urlInimigo.length; j++) {
		//console.log("stnUrlImg.urlInimigo["+j+"][1]==>"+stnUrlImg.urlInimigo[j][1]);
		urlImgInimigo[j] = [];
		for (let i = 1; i < stnUrlImg.urlInimigo[j].length; i++) {
			//console.log("stnUrlImg.urlInimigo["+j+"]["+i+"]==>"+stnUrlImg.urlInimigo[j][i]);
			urlImgInimigo[j][i] = loader.load(stnUrlImg.urlInimigo[j][i]);
		}
	}
	*/

	let urlImgObjs = [];
	for (let i = 1; i < 30; i++) {
		urlImgObjs[i] = loader.load(stnUrlImg.urlImgObjs[i]);
	}

	let urlImgCenari = [];
	for (let i = 1; i < 21; i++) {
		urlImgCenari[i] = loader.load(stnUrlImg.urlImgCenari[i]);
	}

	let urlImgCenariDestroi = [];
	for (let i = 1; i < 21; i++) {
		urlImgCenariDestroi[i] = loader.load(stnUrlImg.urlImgCenariDestroi[i]);
	}


	// ============================ Blocos/Paredes =============================
	material.solidos[0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
	for (let i = 1; i < urlImgMat.length; i++) {
		material.solidos[i] = aplicaMaterialBox(urlImgMat[i], THREE);
		// Material dos Blocos de 1 a 13.
	}

	// ============================ Blocos/Portas =============================
	material.portas[0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
	for (let i = 1; i < urlImgPorta.length; i++) {
		material.portas[i] = aplicaMaterialBox(urlImgPorta[i], THREE);
		// Material dos Blocos de 1 a 4.
	}

	// ============================ OBJETOS ===============================
	material.objetos[0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
	for (let i = 1; i < urlImgObjs.length; i++) {
		material.objetos[i] = new THREE.SpriteMaterial({ map: urlImgObjs[i], color: 0xffffff });
		// sprites de objetos de 13 a 21
	}

	// ============================ CENARIO ===============================
	material.cenario[0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
	material.cenariodestroi[0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
	for (let i = 1; i < urlImgCenari.length; i++) {
		material.cenario[i] = new THREE.SpriteMaterial({ map: urlImgCenari[i], color: 0xffffff });
		material.cenariodestroi[i] = new THREE.SpriteMaterial({ map: urlImgCenariDestroi[i], color: 0xffffff });
	}

	/*
	for (let j = 1; j < urlImgInimigo.length; j++) {
		material.inimigo[j] = [];
		// Mudar inimigo.
		material.inimigo[j][0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
		for (let i = 1; i < urlImgInimigo[j].length; i++) {
			// Carrega todas as sprites de um inimigo
			material.inimigo[j][i] = new THREE.SpriteMaterial({ map: urlImgInimigo[j][i], color: 0xffffff });
		}
	}
	*/

	return material;
}

function aplicaMaterialBox(varUrlImg, THREE) {
	// Aplicar material a um box.
	const listaMateriais = [
		new THREE.MeshLambertMaterial({ map: varUrlImg }),
		new THREE.MeshLambertMaterial({ map: varUrlImg }),
		new THREE.MeshLambertMaterial({ map: varUrlImg }),
		new THREE.MeshLambertMaterial({ map: varUrlImg }),
		new THREE.MeshLambertMaterial({ map: varUrlImg }),
		new THREE.MeshLambertMaterial({ map: varUrlImg })
	];
	return listaMateriais
}

function aplicaMatTransparenteBox(varUrlImgMascara, varUrlImgCor, THREE) {
	// Aplicar material com transparencia a um box.
	const listaMateriais = [
	  new THREE.MeshStandardMaterial({ 
        map: varUrlImgCor,
        alphaMap: varUrlImgMascara,
		transparent: true}),
	  new THREE.MeshStandardMaterial({ 
        map: varUrlImgCor,
        alphaMap: varUrlImgMascara,
		transparent: true}),
	  new THREE.MeshStandardMaterial({ 
        map: varUrlImgCor,
        alphaMap: varUrlImgMascara,
		transparent: true}),
	  new THREE.MeshStandardMaterial({ 
        map: varUrlImgCor,
        alphaMap: varUrlImgMascara,
		transparent: true}),
	  new THREE.MeshStandardMaterial({ 
        map: varUrlImgCor,
        alphaMap: varUrlImgMascara,
		transparent: true}),
	  new THREE.MeshStandardMaterial({ 
        map: varUrlImgCor,
        alphaMap: varUrlImgMascara,
		transparent: true})
	];
	return listaMateriais
}

export { initMaterial };
//export default initMaterial;