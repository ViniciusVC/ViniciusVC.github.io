import {pixel} from "./regradositens.js";

function criaSoldido(matSolido, CamadaTemp, linha, coluna, THREE, material) {
	//solido[0] Define a altura do solido, se não tiver definido, usa 1.
	//solido[1] Define o tipo de material do solido, se não tiver definido, usa 1.
	console.log("solido:"+matSolido+", linha:"+linha+", coluna:"+coluna)
	let geometryParedes = new THREE.BoxGeometry(pixel, pixel + 8, pixel); // Parede
	
	
	//let matSolido = solido;
	//if (material.solidos.length<matSolido || matSolido<1) {
	if (material.solidos.length<matSolido) {
        matSolido=1; // Se não tiver material, usar o primeiro.
    }
    let objObjetos = new THREE.Mesh(geometryParedes, material.solidos[matSolido]);
	objObjetos.position.x = (linha * pixel);
	objObjetos.position.z = (coluna * pixel ) * -1;
	objObjetos.position.y = CamadaTemp * pixel;  // 0//40//defineAltura[solido[0]]; // alturaTemp
    objObjetos.tipo = "Solidos";
	/*
	// criar box clicavel da parede.
    let tempMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    //let tempMaterial = new THREE.MeshLambertMaterial({ color: "rgb(0,0,0)", visible : false}); // Clicavel (invisivel);
    let larguraInimigo = 20;
    let alturaInimigo = 60;
    let geometryTemp = new THREE.BoxGeometry(larguraInimigo, alturaInimigo, larguraInimigo);
	let objClicavel = new THREE.Mesh(geometryTemp, tempMaterial);
	objClicavel.position.y = alturaInimigo-25; // altura.
    objClicavel.position.x = (linha * pixel);
	objClicavel.position.z = (coluna * pixel ) * -1;
	objClicavel.indexClicavel = totalObjetos; // Posição do inimigo na lista de inimigos.
	*/

	return  {
        obj: objObjetos,
        tipo: "Solidos",
        estado: 1
	}
}

function initTeto(matSolido, linha, coluna, THREE, material) {
	if (material.solidos.length<matSolido || matSolido<1) {
        matSolido=1; // Se não tiver material, usar o primeiro.
    }
	let geometryParedes = new THREE.BoxGeometry(pixel, pixel + 8, pixel); // Parede
    let objObjetos = new THREE.Mesh(geometryParedes, material.solidos[matSolido]);
	objObjetos.position.x = (linha * pixel);
	objObjetos.position.z = (coluna * pixel ) * -1;
	objObjetos.position.y = 45+pixel;
    
	return  {
        obj: objObjetos,
        tipo: "Solidos",
        estado: 1
	}
}

export {criaSoldido, initTeto};
// export default initSoldidos;
