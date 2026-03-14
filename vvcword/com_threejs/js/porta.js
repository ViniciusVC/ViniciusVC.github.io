import { pixel} from "./regradositens.js";

function criaPorta(tipoPorta, CamadaTemp, LinObjs, colObjs, THREE, materialportas) {

	const portaGroup = new THREE.Group(); // Agrupamento de geometrias.
	let geometryPorta1 = new THREE.BoxGeometry(5, pixel + 8, pixel - 1, 1, 1, 1)

	// Cria a porta
	let porta = new THREE.Mesh(geometryPorta1, materialportas[1]);
	porta.position.y = 0;
	porta.position.x = 0;
	porta.position.z = 0; //(colObjs * pixel) * -1;
	portaGroup.add(porta)
	
	// Criar lateral1 da porta1 // Batente da porta.
	let batente1 = new THREE.Mesh(geometryPorta1, materialportas[2]);
	batente1.position.y = 0;
	batente1.position.x = 0;
	batente1.position.z = 50;
	batente1.rotation.y = 1.5708 // Rotacional 90 graus
	portaGroup.add(batente1); // Adicionar lateral da porta da cena
	
	// Criar lateral2 da porta1 // Batente da porta.
	let batente2 = new THREE.Mesh(geometryPorta1, materialportas[2]);
	batente2.position.y = 0;
	batente2.position.x = 0;
	batente2.position.z = -50;
	batente2.rotation.y = 1.5708 // Rotacional 90 graus
	portaGroup.add(batente2); // Adicionar lateral da porta da cena

	//portaGroup.position.set(45, (LinObjs * pixel), (colObjs * pixel) * -1); // todos os blocos se movem juntos
	portaGroup.position.y =  CamadaTemp * pixel;  //45;
	portaGroup.position.x = (LinObjs * pixel);
	portaGroup.position.z = (colObjs * pixel) * -1;

	let game = "porta1";

	if(tipoPorta!==2){
		game = "porta1";
		portaGroup.rotation.y = 1.5708 // Rotacional conjunto porta 90 graus
	}

	return  {
        obj: portaGroup,
		tipo: "Porta",
        estado: 1,
		game : "porta1",
		estagio : 50,
		abrindoPorta: function(portaAtual){
				console.log("abrindoPorta("+portaAtual+")");
				if (this.estagio > 0) {
					this.estagio = this.estagio - 1
					if (this.game == "porta1") {
						//this.obj.childre[0].position.set(5, 0, 0);
						this.obj.children[0].position.z = this.obj.children[0].position.z + 2;
					}
					else {
						this.obj.children[1].position.x = this.obj.children[1].position.x + 2;
					}
					return portaAtual;
				} else {
					return -1;
				}
		}
	}
}


export {criaPorta};
// export default initSoldidos;
