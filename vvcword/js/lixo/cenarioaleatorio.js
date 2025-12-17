import { pixel } from "./regradositens";

        
        let cubes = new Array(); // array para guardar os cubos

function intCenarioAleatorio(THREE, numCenario) {
    if(numCenario==2){
        // Cenario aleatorio 2

        // Chão
        const groundGeo = new THREE.PlaneGeometry(500, 500);
        const groundMat = new THREE.MeshPhongMaterial({ color: 0x2a2f3a });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = false;//ground.receiveShadow = true;
        cubes.push(ground);

        // Grade para orientação
        const grid = new THREE.GridHelper(200, 40, 0x335, 0x223);
        grid.position.y = 0.01;
        //scene.add(grid);
        cubes.push(grid);

        // Objetos de referência
        const boxGeo = new THREE.BoxGeometry(2, 8, 2);
        const cols = [0x4cc9f0, 0x4895ef, 0x4361ee, 0x3f37c9, 0x560bad];
        for (let i = 0; i < 60; i++) {
          const mat = new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: .6, metalness: .15 });
          const box = new THREE.Mesh(boxGeo, mat);
          box.position.set((Math.random()-0.5)*120, 1, (Math.random()-0.5)*120);
          box.castShadow = false; //;//box.castShadow = true;
          box.receiveShadow = false; // box.receiveShadow = true;
          //scene.add(box);
          cubes.push(box)
        }
    }else{
        // Cenario aleatorio 1

        // Chão
        const planeGeometry = new THREE.PlaneGeometry(100, 100, 50, 50);
        const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
        
        const plane = new THREE.Mesh(planeGeometry, material);
        plane.rotation.x = -Math.PI / 2; //plane.rotateX(-Math.PI / 2);
        //plane.position.y = 0;    
        cubes.push(plane);


        // Criar cubos para o cenario.
        for (let i = 0; i < 100; i++) {
                const geo = new THREE.BoxGeometry(Math.random() * 4, Math.random() * 16, Math.random() * 4)
                const mat = new THREE.MeshBasicMaterial({ wireframe: false })
                switch (i % 3) {
                    case 0:
                        mat.color = new THREE.Color(0xff0000)
                        break
                    case 1:
                        mat.color = new THREE.Color(0xffff00)
                        break
                    case 2:
                        mat.color = new THREE.Color(0x0000ff)
                        break
                }
                const cube = new THREE.Mesh(geo, mat)
                cubes.push(cube)
        }

        // posiionar cubos aleatoriamento pelo cenario.
        cubes.forEach((c) => {
                c.position.x = Math.random() * 100 - 50
                c.position.z = Math.random() * 100 - 50
                c.geometry.computeBoundingBox()
                c.position.y = (c.geometry.boundingBox.max.y - c.geometry.boundingBox.min.y) / 2
                //scene.add(c)
        })
    }
    
    return cubes
}


export { intCenarioAleatorio }