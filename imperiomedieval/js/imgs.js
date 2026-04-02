//--Carregar imagens----------------------------------
function instanciaImg(tempImg) {
	let newImage = new Image();
	newImage.src = 'img/' + tempImg;
	return newImage
}

function carregarImagens() {
	console.log("Carregando imagens...");
	var listImgs = {};
	// Carregar imagens
	listImgs.cursorImage = instanciaImg('cursor2.png');
	listImgs.cursorImageDestino = instanciaImg('cursor3.png');
	listImgs.terrenoImg = instanciaImg('hexagon.png');
	listImgs.terreno01 = instanciaImg('terreno01.png');
	listImgs.terreno02 = instanciaImg('terreno02.png');
	listImgs.terreno03 = instanciaImg('terreno03.png');
	listImgs.terreno04 = instanciaImg('terreno04.png');
	listImgs.terreno05 = instanciaImg('terreno05.png');
	listImgs.terreno06 = instanciaImg('terreno06.png'); // Agua.
	listImgs.terreno06b = instanciaImg('terreno06b.png'); // Agua animacao.


	listImgs.cenario001 = instanciaImg('cenario001.png'); // Mato
	listImgs.cenario002 = instanciaImg('cenario002.png'); // arvore
	listImgs.cenario003 = instanciaImg('cenario003.png'); // arvore
	listImgs.cenario004 = instanciaImg('cenario004.png');
	listImgs.cenario005 = instanciaImg('cenario005.png');
	listImgs.cenario006 = instanciaImg('cenario006.png'); // Barco

	listImgs.dominioA = instanciaImg('terreno_time_a.png');
	listImgs.dominioB = instanciaImg('terreno_time_b.png');
	listImgs.dominioC = instanciaImg('terreno_time_c.png');
	listImgs.dominioD = instanciaImg('terreno_time_d.png');
	listImgs.dominioE = instanciaImg('terreno_time_e.png');
	listImgs.dominioF = instanciaImg('terreno_time_f.png');

	listImgs.bandeiraSombra = instanciaImg('bandeira.png');
	listImgs.bandeiraA = instanciaImg('bandeira_a.png');
	listImgs.bandeiraB = instanciaImg('bandeira_b.png');
	listImgs.bandeiraC = instanciaImg('bandeira_c.png');
	listImgs.bandeiraD = instanciaImg('bandeira_d.png');
	listImgs.bandeiraE = instanciaImg('bandeira_e.png');
	listImgs.bandeiraF = instanciaImg('bandeira_f.png');

	listImgs.casebre = instanciaImg('casebre.png');
	listImgs.estabulo = instanciaImg('estabulo.png');
	listImgs.torre = instanciaImg('torre.png');
	listImgs.castelo = instanciaImg('castelinho.png');

	listImgs.campones = instanciaImg('campones.png');
	listImgs.espadachin = instanciaImg('espadachin.png');
	listImgs.cavaleiro = instanciaImg('cavaleiro.png');
	listImgs.catapulta = instanciaImg('catapulta.png');

	listImgs.mascara = instanciaImg('mascara.png');
	return listImgs;
}

export { carregarImagens };