import { DadosInimigoWolf } from "./inimigos_wolf.js";
import { DadosInimigoPlaytime } from "./inimigos_playtime.js";

function initInimigos(universo, THREE) {
	console.log("initInimigos("+universo+", THREE)")
	let DadosInimigo = [];
	if(universo=="Wolf"){
		DadosInimigo = DadosInimigoWolf();
	}else if(universo=="PlayTime"){
		DadosInimigo = DadosInimigoPlaytime();
	}else{
		DadosInimigo = DadosInimigoWolf();
	}

	const loader = new THREE.TextureLoader();

	// ======================== load da imagem ===============================
	// Velho
	//let urlImgInimigo = [];
	//urlImgInimigo[0] = stnUrlImg.urlInimigo[0][0];
	//for (let j = 1; j < stnUrlImg.urlInimigo.length; j++) {
	//	urlImgInimigo[j] = [];
	//	for (let i = 1; i < stnUrlImg.urlInimigo[j].length; i++) {
	//		urlImgInimigo[j][i] = loader.load(stnUrlImg.urlInimigo[j][i]);
	//	}
	//}

	// Novo
	for (let j = 1; j < DadosInimigo.length; j++) {
		DadosInimigo[j].parado.texture[0] = loader.load(DadosInimigo[j].parado.Stg[0]);
		DadosInimigo[j].parado.texture[1] = loader.load(DadosInimigo[j].parado.Stg[1]);
		DadosInimigo[j].parado.texture[2] = loader.load(DadosInimigo[j].parado.Stg[2]);
		DadosInimigo[j].parado.texture[3] = loader.load(DadosInimigo[j].parado.Stg[3]);		
		DadosInimigo[j].atacando.texture[0] = loader.load(DadosInimigo[j].atacando.Stg[0]);
		DadosInimigo[j].atacando.texture[1] = loader.load(DadosInimigo[j].atacando.Stg[1]);
		DadosInimigo[j].atacando.texture[2] = loader.load(DadosInimigo[j].atacando.Stg[2]);
		DadosInimigo[j].morrendo.texture[0] = loader.load(DadosInimigo[j].morrendo.Stg[0]);
		DadosInimigo[j].morrendo.texture[1] = loader.load(DadosInimigo[j].morrendo.Stg[1]);
		DadosInimigo[j].morrendo.texture[2] = loader.load(DadosInimigo[j].morrendo.Stg[2]);
		DadosInimigo[j].morrendo.texture[3] = loader.load(DadosInimigo[j].morrendo.Stg[3]);
		DadosInimigo[j].headshot.texture[0] = loader.load(DadosInimigo[j].headshot.Stg[0]);
	}


	// ========================== Material ===============================
	// Velho
	//for (let j = 1; j < urlImgInimigo.length; j++) {
	//	material.inimigo[j] = [];
	//	// Mudar inimigo.
	//	material.inimigo[j][0] = new THREE.MeshLambertMaterial({ color: "rgb(255,255,255)" });
	//	
	//	for (let i = 1; i < urlImgInimigo[j].length; i++) {
	//		// Carrega todas as sprites de um inimigo
	//		material.inimigo[j][i] = new THREE.SpriteMaterial({ map: urlImgInimigo[j][i], color: 0xffffff });
	//	}
	//}

	// Novo
	for (let j = 1; j < DadosInimigo.length; j++) {
		DadosInimigo[j].parado.material[0] = new THREE.SpriteMaterial({ map:DadosInimigo[j].parado.texture[0], color: 0xffffff });
		DadosInimigo[j].parado.material[1] = new THREE.SpriteMaterial({ map:DadosInimigo[j].parado.texture[1], color: 0xffffff });
		DadosInimigo[j].parado.material[2] = new THREE.SpriteMaterial({ map:DadosInimigo[j].parado.texture[2], color: 0xffffff });
		DadosInimigo[j].parado.material[3] = new THREE.SpriteMaterial({ map:DadosInimigo[j].parado.texture[3], color: 0xffffff });
		
		DadosInimigo[j].atacando.material[0] = new THREE.SpriteMaterial({ map:DadosInimigo[j].atacando.texture[0], color: 0xffffff });
		DadosInimigo[j].atacando.material[1] = new THREE.SpriteMaterial({ map:DadosInimigo[j].atacando.texture[1], color: 0xffffff });
		DadosInimigo[j].atacando.material[2] = new THREE.SpriteMaterial({ map:DadosInimigo[j].atacando.texture[2], color: 0xffffff });

		DadosInimigo[j].morrendo.material[0] = new THREE.SpriteMaterial({ map:DadosInimigo[j].morrendo.texture[0], color: 0xffffff });
		DadosInimigo[j].morrendo.material[1] = new THREE.SpriteMaterial({ map:DadosInimigo[j].morrendo.texture[1], color: 0xffffff });
		DadosInimigo[j].morrendo.material[2] = new THREE.SpriteMaterial({ map:DadosInimigo[j].morrendo.texture[2], color: 0xffffff });
		DadosInimigo[j].morrendo.material[3] = new THREE.SpriteMaterial({ map:DadosInimigo[j].morrendo.texture[3], color: 0xffffff });

		DadosInimigo[j].headshot.material[0] = new THREE.SpriteMaterial({ map:DadosInimigo[j].headshot.texture[0], color: 0xffffff });
	}

	return DadosInimigo;
}

function initInimigosEditor(universo) {
	console.log("initInimigosEditor("+universo+")");
	let DadosInimigo = [];
	if(universo=="Wolf"){
		DadosInimigo = DadosInimigoWolf();
	}else if(universo=="PlayTime"){
		DadosInimigo = DadosInimigoPlaytime();
	}else{
		DadosInimigo = DadosInimigoWolf();
	}
	return DadosInimigo;
}

export { initInimigos, initInimigosEditor };
//export default initMaterial