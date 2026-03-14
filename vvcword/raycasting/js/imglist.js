import { stnUrlImgWolf } from "./imglist_wolf.js";
import { stnUrlImgPlayTime } from "./imglist_playtime.js";
import { stnUrlImgDoom } from "./imglist_doom.js";
import { DadosInimigoPlaytime}	from "./inimigos_playtime.js";
import { DadosInimigoWolf }	from "./inimigos_wolf.js";
import { DadosInimigoDoom }	from "./inimigos_doom.js";

function funImgList(nuverso) {
	let tempImgList;
	if(nuverso=="Wolf"){
		tempImgList = stnUrlImgWolf;
		tempImgList.inimigo = DadosInimigoWolf();

	}else if(nuverso=="PlayTime"){
		tempImgList = stnUrlImgPlayTime;
		tempImgList.inimigo = DadosInimigoPlaytime();

	}else if(nuverso=="Doom"){
		tempImgList = stnUrlImgDoom;
		tempImgList.inimigo = DadosInimigoDoom();

	}else{
		tempImgList = stnUrlImgWolf;
		tempImgList.inimigo = DadosInimigoWolf();

	}

	//---Prepara imagens para usar no canvas.------------------------
	
	// PAREDES - Blocos solidos
	for (let i = 0; i < tempImgList.urlImgMat.length; i++) {
		tempImgList.urlImgMat[i] = iniTextura(tempImgList.urlImgMat[i]);
	}
	// PORTAS - Blocos solidos
	for (let i = 0; i < tempImgList.urlImgPorta.length; i++) {
		tempImgList.urlImgPorta[i] = iniTextura(tempImgList.urlImgPorta[i]);
	}
	// Objetos - Sprits - Armas e bous
	for (let i = 0; i < tempImgList.urlImgObjs.length; i++) {
		tempImgList.urlImgObjs[i] = iniTextura(tempImgList.urlImgObjs[i]);
	}
	// Cenario - sprits
	for (let i = 0; i < tempImgList.urlImgCenari.length; i++) {
		tempImgList.urlImgCenari[i] = iniTextura(tempImgList.urlImgCenari[i]);
	}
	// Cenario Destroi - Sprits quebradas
	for (let i = 0; i < tempImgList.urlImgCenariDestroi.length; i++) {
		tempImgList.urlImgCenariDestroi[i] = iniTextura(tempImgList.urlImgCenariDestroi[i]);
	}

	return tempImgList
}

function iniTextura(stringImg){
	let imgTemp = new Image();
	imgTemp.src = stringImg;
	return imgTemp;
}

export {funImgList};