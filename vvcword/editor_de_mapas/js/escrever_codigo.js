

//|==========================================|
//| Gerador de codigo para VVCWord com BSP.  |
//|==========================================|
function EscreverCodigoBSP(mapa, linhasMapa, colunasMapa) {

	const cores = ["red","green","blue"];
	let numcor = 0;
	linhasMapa =6
	colunasMapa=6

	let stgCodigo = '//usando apenas a camadas 2.\n // Mapa em um arquivo separado.\n';
	stgCodigo += 'function fase_modelo1(Line, BSPNode){\n';
	stgCodigo += 'const partition=[];\n';
	stgCodigo += 'let geometrias = [];\n';
	stgCodigo += 'let totalgeometrias = 0;\n';
	let geometrias = [];
	let totalgeometrias = 0;
	let totalLinhas = 0;
	let totalparticao = 0
	let doisBlocos = 0;
	
	for (let i = 0; i < linhasMapa; i++) {
		let desenhouUmBloco = false; // A cada 2 blocos criar uma partição. 

		for (let j = 0; j < colunasMapa; j++) {		
			if(500<mapa.mapa[1][i][j] && mapa.mapa[1][i][j]<600){
				// Cada bloco de parede é formado por 4 linhas.
				if(desenhouUmBloco==false){
					stgCodigo += '\n // --- conjunto de blocos --- \n';
					stgCodigo += '\n totalgeometrias++; \n';
					totalLinhas = 0;
					desenhouUmBloco=true;
				}else{
					totalLinhas++;
				}
				let casaX = i*10;
				let casaY = j*10;
				let casaX2 = casaX+10;
				let casaY2 = casaY+10;
				numcor++
				if(numcor>2){
					numcor=0;
				}
				let cor = cores[numcor];

				stgCodigo +='geometrias[totalgeometrias] = [];\n';
				stgCodigo +='geometrias[totalgeometrias]['+totalLinhas+'] = new Line('+casaX+ ','+casaY +','+casaX2+','+casaY+ ',"'+cor+'",'+mapa.mapa[1][i][j]+'); ';
				stgCodigo +='geometrias[totalgeometrias]['+totalLinhas+'] = new Line('+casaX2+','+casaY +','+casaX2+','+casaY2+',"'+cor+'",'+mapa.mapa[1][i][j]+'); \n';
				stgCodigo +='geometrias[totalgeometrias]['+totalLinhas+'] = new Line('+casaX2+','+casaY2+','+casaX +','+casaY2+',"'+cor+'",'+mapa.mapa[1][i][j]+'); ';
				stgCodigo +='geometrias[totalgeometrias]['+totalLinhas+'] = new Line('+casaX+ ','+casaY2+','+casaX +','+casaY+ ',"'+cor+'",'+mapa.mapa[1][i][j]+'); \n';
				geometrias[totalgeometrias] = totalLinhas;
			}
		}

		if(desenhouUmBloco){
			doisBlocos++;
			totalgeometrias++;
		}

		// Criando partição
		if(doisBlocos>=2){
			// A cada 2 blocos,
			// criar linha vertical imaginária para dividir um grupo de bloco de outro grupo.
			doisBlocos = 1;
			//stgCodigo += 'totalparticao++;\n';

			let linInit = i*10+10;
			let linFim = colunasMapa*10+10
			stgCodigo += '\n // Linha para dividir um grupo de bloco de outro grupo.\n';
			stgCodigo += 'partition['+totalparticao+'] = new Line('+linInit+', 0, '+linInit+', '+linFim+');\n'
			stgCodigo += 'const node'+totalparticao+' = new BSPNode(partition['+totalparticao+']);\n'

		    // Separando as sub-partições (as pontas da arvore).
			stgCodigo += 'nodeFront.front = { walls: ['
			

			for (let i = 0; i < geometrias[totalgeometrias-2].totalLinhas; i++) {
				stgCodigo += 'geometrias[totalgeometrias-1]['+i+'],';
			}
			stgCodigo += '] };\n';
			stgCodigo += 'nodeFront.back = { walls: [';
			for (let j = 0; j < geometrias[totalgeometrias-1].totalLinhas; j++) {
				stgCodigo += 'geometrias[totalgeometrias]['+j+'],'
			}
			stgCodigo += ']};\n'

			totalparticao++
		}

	}
	stgCodigo += "\n"; // Final do andar
	stgCodigo +='	 return tempRoot;\n';
	stgCodigo +='}\n';
	stgCodigo +='export { fase_modelo1 };\n';
	return stgCodigo;
}





//|===========================================================|
//| Gerador de codigo para VVCWord com Three.js e 4 camadas.  |
//|===========================================================|
function EscreverCodigoThreeJS4Camadas(mapa, linhasMapa, colunasMapa) {

	let stgCodigo = '  return { \n info: {nomeDaFase:"'+mapa.info.nomeDaFase+'",\n universo:"'+mapa.info.universo+'"},\n mapa:['

	stgCodigo += "[\n"; // inicio do andar

	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			stgCodigo += "[" + mapa.mapa[0][i][j] + "],"
		}
		stgCodigo += "], \n"; // Encerra a linha.
	}

	stgCodigo += "], \n[\n"; // Final do andar

	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			stgCodigo += "[" + mapa.mapa[1][i][j] + "],"
		}
		stgCodigo += "], \n"; // Encerra a linha.
	}
	stgCodigo += "], \n[\n"; // Final do andar

	for (let i = 0; i < linhasMapa; i++) {
		stgCodigo += "[";
		for (let j = 0; j < colunasMapa; j++) {
			stgCodigo += "[" + mapa.mapa[2][i][j] + "],"
		}
		stgCodigo += "], \n"; // Encerra a linha.
	}
	stgCodigo += "]\n"; // Final do andar
	stgCodigo += "]\n"; // Final do mapa
	return stgCodigo;
}

export {EscreverCodigoThreeJS4Camadas, EscreverCodigoBSP};