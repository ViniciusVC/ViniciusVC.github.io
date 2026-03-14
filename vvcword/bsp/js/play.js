// Arquivo play.js
// TODO: este arquivo já tem muita lógica; considere extrair
//  - BSP traversal / renderização para bspRenderer.js
//  - piso / floor casting para floor.js
//  - movimento do jogador para movement.js
//  - utilitários de buffer/textura para utils.js
// dissecar em módulos melhora legibilidade e facilita testes.

import { fase_modelo1 } from "./fases/fase1.js"; // Level 1
import { funImgList } from "./imglist/imglist.js"; // Lista de imagens
import { Line } from "./line.js"; // Definição de uma linha (parede ou partição)
import { BSPNode } from "./bspnode.js"; // Estrutura da Árvore BSP 
import { criarChaoeTeto } from "./chaoeteto.js"; // Cão e teto degrade.
import { checkCollision } from "./collision.js"; // Modulop de colisões.
import { criarPlayer } from "./player.js"; // Informações do avatar do jogador.


var canvas;// = document.getElementById("game");
var ctx;// = canvas.getContext("2d");

// No topo do play.js, fora do loop
// let screenBuffer = null;
// let screenData = null;

//let floorTextureData = null;
//let floorTexWidth = 64;
//let floorTexHeight = 64;

// cria e prepara buffer de pixel para operações aceleradas
// function prepareBuffer() {
//   screenBuffer = ctx.createImageData(320, 200);
//   screenData = new Uint32Array(screenBuffer.data.buffer);
//}


const keys = {};

const textures = {};

// Carregar imagens de textura das paredes.
const texPaths = funImgList("Wolf").urlImgMat

// Arrays para rastrear o limite superior e inferior já desenhado em cada coluna (0 a 319)
let upperClip = new Array(320).fill(0);
let lowerClip = new Array(320).fill(200);

// Definição da posição do player.
const player = criarPlayer();

var root;
var caoeTeto;

// Array global para controlar o que já foi desenhado no frame atual
let occlusionLine = new Array(320).fill(false);
let columnsRendered = 0;

// Algoritmo O(log n)
// percorre a árvore BSP procurando o setor que contém (x,y)
// esta lógica poderia viver junto com `bspnode.js` ou em utilitário separado
function findSector(node, x, y) {
    // A busca começa na raiz e vai descendo até encontrar uma folha.
    while (node.partitionLine) {
        const side =
            (x - node.partitionLine.x1) * (node.partitionLine.y2 - node.partitionLine.y1) -
            (y - node.partitionLine.y1) * (node.partitionLine.x2 - node.partitionLine.x1);
        if (side > 0) {
            node = node.back;
        } else {
            node = node.front;
        }
    }
    return node; // folha = setor
}

// Função para descobrir o setor do player-------------
// recursiva: localiza o nó folha onde o player está atualmente
// redundante com findSector, poderia ser eliminada ou exportada
function findPlayerSector(node) {
    if (!node) return null;

    // se for folha
    if (node.walls && !node.partitionLine) {
        return node;
    }

    const side =
        (player.x - node.partitionLine.x1) * (node.partitionLine.y2 - node.partitionLine.y1) -
        (player.y - node.partitionLine.y1) * (node.partitionLine.x2 - node.partitionLine.x1);

    if (side > 0) {
        return findPlayerSector(node.back);
    } else {
        return findPlayerSector(node.front);
    }
}

// Atualizar setor do player--------------
// ajusta propriedades de sector/z do player após movimentação
function updatePlayerSector() {
    const leaf = findSector(root, player.x, player.y);
    if (!leaf || !leaf.walls || leaf.walls.length === 0) return;
    player.sector = leaf.walls[0].sector;
    player.z = player.sector.floor;
}


// recorre recursivamente a árvore BSP e chama drawNode em folhas visíveis
// poderia ser extraída para um módulo `bsp-renderer.js`
function traverseBSP(node) {
    if (!node) return;

    // 1. Se for uma folha (apenas um objeto com paredes), desenha e para a recursão
    if (node.walls && !node.partitionLine) {
        drawNode(node);
        return;
    }

    // 2. Calcula de que lado da linha de partição o jogador está
    // Se side > 0, o jogador está de um lado. Desenha o lado oposto primeiro.
    const side = (player.x - node.partitionLine.x1) * (node.partitionLine.y2 - node.partitionLine.y1) -
        (player.y - node.partitionLine.y1) * (node.partitionLine.x2 - node.partitionLine.x1);
    
    if (side > 0) {
        traverseBSP(node.back);  // Agora visitamos o "Perto" primeiro
        traverseBSP(node.front); // Depois o "Longe"
    } else {
        traverseBSP(node.front); // Perto
        traverseBSP(node.back);  // Longe
    }
}

function drawNode(node) {
    if (!node || !node.walls) return;

    node.walls.forEach(w => {
        const sec = w.sector || { floor: 0, ceil: 80 };
        const next = w.portal ? w.neighbor : null;

        // 1. Transformação para o espaço da câmera
        const tx1 = w.x1 - player.x, ty1 = w.y1 - player.y;
        const tx2 = w.x2 - player.x, ty2 = w.y2 - player.y;

        const x1 = tx1 * Math.cos(-player.dir) - ty1 * Math.sin(-player.dir);
        const y1 = tx1 * Math.sin(-player.dir) + ty1 * Math.cos(-player.dir);
        const x2 = tx2 * Math.cos(-player.dir) - ty2 * Math.sin(-player.dir);
        const y2 = tx2 * Math.sin(-player.dir) + ty2 * Math.cos(-player.dir);

        // Se ambos estiverem atrás da câmera, descarta
        if (y1 <= 0 && y2 <= 0) return;

        const clipZ = 0.15;
        const wallLen = Math.sqrt((w.x2 - w.x1) ** 2 + (w.y2 - w.y1) ** 2);
        
        // Coordenadas de textura iniciais
        let u1 = 0;
        let u2 = wallLen;

        let v1 = [x1, y1], v2 = [x2, y2];

        // 2. CLIPPING COM CORREÇÃO DE TEXTURA (U)
        if (v1[1] < clipZ) {
            let t = (clipZ - v1[1]) / (v2[1] - v1[1]);
            v1 = [v1[0] + (v2[0] - v1[0]) * t, clipZ];
            u1 = u1 + (u2 - u1) * t; // Ajusta o U inicial
        }
        if (v2[1] < clipZ) {
            let t = (clipZ - v2[1]) / (v1[1] - v2[1]);
            v2 = [v2[0] + (v1[0] - v2[0]) * t, clipZ];
            u2 = u2 + (u1 - u2) * t; // Ajusta o U final
        }

        // Projeção para a tela
        let sX1 = Math.floor((v1[0] / v1[1]) * 160 + 160);
        let sX2 = Math.floor((v2[0] / v2[1]) * 160 + 160);

        if (sX1 >= sX2 || sX2 < 0 || sX1 >= 320) return;

        const eyeZ = player.z + player.eye;
        const invZ1 = 1.0 / v1[1];
        const invZ2 = 1.0 / v2[1];

        // 3. LOOP DE COLUNAS
        for (let x = Math.max(0, sX1); x < Math.min(320, sX2); x++) {
            let t = (x - sX1) / (sX2 - sX1);

            // Interpolação de Perspectiva Correta
            const invZ = invZ1 + t * (invZ2 - invZ1);
            // Interpolamos U/Z e depois dividimos por 1/Z
            const u = (u1 * invZ1 + t * (u2 * invZ2 - u1 * invZ1)) / invZ;

            let yTop = 100 - ((sec.ceil - eyeZ) * 160 * invZ);
            let yBot = 100 - ((sec.floor - eyeZ) * 160 * invZ);

            const drawTop = Math.max(Math.floor(yTop), upperClip[x]);
            const drawBottom = Math.min(Math.floor(yBot), lowerClip[x]);

            // --- RENDERIZAÇÃO DO CHÃO ---
            if (yBot < lowerClip[x]) {
                const floorStart = Math.max(Math.floor(yBot), 0);
                const floorEnd = lowerClip[x];
                caoeTeto.renderFloorScanline(x, floorStart, floorEnd, sec.floor, player.dadosChaoteto());
            }

            // --- RENDERIZAÇÃO DA PAREDE OU PORTAL ---
            const tex = textures[w.texIndex];
            if (tex && tex.complete) {
                let texX = Math.floor((u % 64) / 64 * tex.width);

                if (!w.portal) {
                    // Parede Sólida
                    if (drawTop < dwrawBottom) {
                       // --- NOVO CÁLCULO DE CLIPPING VERTICAL DA TEXTURA ---
        
                        // 1. Altura total teórica da parede na tela (sem clipping)
                        const wallHeightOnScreen = yBot - yTop;
                        
                        // 2. Proporção de quanto a textura deve ser pulada (se o topo estiver fora da tela)
                        // e qual a altura real do "frame" da textura que vamos usar
                        const sampleYStart = (drawTop - yTop) / wallHeightOnScreen * tex.height;
                        const sampleYEnd = (drawBottom - yTop) / wallHeightOnScreen * tex.height;
                        const sampleHeight = sampleYEnd - sampleYStart;

                        // 3. drawImage(imagem, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
                        // sx: texX (coluna da textura)
                        // sy: sampleYStart (onde começa o recorte vertical na textura)
                        // sHeight: o tamanho do recorte vertical
                        ctx.drawImage(
                            tex, 
                            texX, sampleYStart, 1, sampleHeight, 
                            x, drawTop, 1, drawBottom - drawTop
                        );
                    }
                    upperClip[x] = 200;
                    lowerClip[x] = 0;
                } else if (next) {
                    // Portal
                    let pTop = 100 - ((next.ceil - eyeZ) * 160 * invZ);
                    let pBot = 100 - ((next.floor - eyeZ) * 160 * invZ);

                    const portalTop = Math.floor(pTop);
                    const portalBottom = Math.floor(pBot);

                    // Degrau Superior
                    if (portalTop > drawTop) {
                        ctx.drawImage(tex, texX, 0, 1, tex.height, x, drawTop, 1, portalTop - drawTop);
                    }

                    // Degrau Inferior
                    if (next.floor > sec.floor && portalBottom < drawBottom) {
                        ctx.drawImage(tex, texX, 0, 1, tex.height, x, portalBottom, 1, drawBottom - portalBottom);
                    }

                    // Atualiza clips para o próximo setor visível através do portal
                    upperClip[x] = Math.max(upperClip[x], portalTop);
                    lowerClip[x] = Math.min(lowerClip[x], portalBottom);
                }
            }

            // Marca oclusão se a coluna fechou
            if (upperClip[x] >= lowerClip[x] && !occlusionLine[x]) {
                occlusionLine[x] = true;
                columnsRendered++;
            }
        }
    });
}
/*
// desenha todas as paredes de um nó (setor) da BSP
// função grande e complexa; pode ser dividida entre parede/portal e chão
function drawNode(node) {
    if (!node || !node.walls) return;

    node.walls.forEach(w => {
        const sec = w.sector || { floor: 0, ceil: 80 };
        const next = w.portal ? w.neighbor : null;

        const tx1 = w.x1 - player.x, ty1 = w.y1 - player.y;
        const tx2 = w.x2 - player.x, ty2 = w.y2 - player.y;

        const x1 = tx1 * Math.cos(-player.dir) - ty1 * Math.sin(-player.dir);
        const y1 = tx1 * Math.sin(-player.dir) + ty1 * Math.cos(-player.dir);
        const x2 = tx2 * Math.cos(-player.dir) - ty2 * Math.sin(-player.dir);
        const y2 = tx2 * Math.sin(-player.dir) + ty2 * Math.cos(-player.dir);

        if (y1 <= 0 && y2 <= 0) return;

        let v1 = [x1, y1], v2 = [x2, y2];
        const clipZ = 0.15;

        if (v1[1] < clipZ) v1 = [v1[0] + (v2[0] - v1[0]) * (clipZ - v1[1]) / (v2[1] - v1[1]), clipZ];
        if (v2[1] < clipZ) v2 = [v2[0] + (v1[0] - v2[0]) * (clipZ - v2[1]) / (v1[1] - v2[1]), clipZ];

        let sX1 = Math.floor((v1[0] / v1[1]) * 160 + 160);
        let sX2 = Math.floor((v2[0] / v2[1]) * 160 + 160);

        if (sX1 >= sX2 || sX2 < 0 || sX1 >= 320) return;

        const wallLen = Math.sqrt((w.x2 - w.x1) ** 2 + (w.y2 - w.y1) ** 2);
        const eyeZ = player.z + player.eye;

        for (let x = Math.max(0, sX1); x < Math.min(320, sX2); x++) {
            // 1. T (0 a 1) para a coluna atual entre x1 e x2
            let t = (x - sX1) / (sX2 - sX1);

            // 2. INTERPOLAÇÃO DE PERSPECTIVA (O segredo do Duke Nukem)
            // Interpolamos 1/Z linearmente no espaço da tela
            const invZ = (1.0 / v1[1]) + t * ((1.0 / v2[1]) - (1.0 / v1[1]));

            // Se a parede está atrás do que já foi desenhado como sólido, ignora
            if (invZ <= 0) continue;

            // Interpolamos U/Z para textura correta
            const uOverZ = (0 / v1[1]) + t * ((wallLen / v2[1]) - (0 / v1[1]));
            let u = uOverZ / invZ;

            // 3. CÁLCULO DAS ALTURAS (Y) NA TELA
            // 160 é a distância focal (FOV). 100 é o centro da tela (Y=200/2)
            let yTop = 100 - ((sec.ceil - eyeZ) * 160 * invZ);
            let yBot = 100 - ((sec.floor - eyeZ) * 160 * invZ);

            // Limites de desenho para esta coluna específica
            const drawTop = Math.max(Math.floor(yTop), upperClip[x]);
            const drawBottom = Math.min(Math.floor(yBot), lowerClip[x]);

            // --- RENDERIZAÇÃO DO CHÃO (SCANLINE) ---
            if (yBot < lowerClip[x]) {
                const floorStart = Math.max(Math.floor(yBot), 0);
                const floorEnd = lowerClip[x];
                caoeTeto.renderFloorScanline(x, floorStart, floorEnd, sec.floor, player.dadosChaoteto());
            }

            // --- RENDERIZAÇÃO DA PAREDE OU PORTAL ---
            if (!w.portal) {
                // Parede Normal
                const tex = textures[w.texIndex];
                if (tex && tex.complete && drawTop < drawBottom) {
                    let texX = Math.floor((u % 64) / 64 * tex.width);
                    ctx.drawImage(tex, texX, 0, 1, tex.height, x, drawTop, 1, drawBottom - drawTop);
                }
                
                // parede sólida bloqueia todo o resto da coluna
                upperClip[x] = 200;
                lowerClip[x] = 0;
                // marca ocluído para evitar travessias desnecessárias no BSP
                if (!occlusionLine[x]) {
                    occlusionLine[x] = true;
                    columnsRendered++;
                }
                // (já não há nada visível abaixo)
            } else if (w.portal && next) {
                // Portal (Passagem entre setores)
                let pTop = 100 - ((next.ceil - eyeZ) * 160 * invZ);
                let pBot = 100 - ((next.floor - eyeZ) * 160 * invZ);

                const portalTop = Math.floor(pTop);
                const portalBottom = Math.floor(pBot);

                // Parede Superior do Portal (se o teto do vizinho for mais baixo)
                if (portalTop > drawTop) {
                    const tex = textures[w.texIndex];
                    let texX = Math.floor((u % 64) / 64 * tex.width);
                    ctx.drawImage(tex, texX, 0, 1, tex.height, x, drawTop, 1, portalTop - drawTop);
                }

                // DEGRAU: Só aparece se o player estiver no setor BAIXO olhando para o ALTO
                if (next.floor > sec.floor) {
                    if (portalBottom < drawBottom) {
                        const tex = textures[w.texIndex];
                        let texX = Math.floor((u % 64) / 64 * tex.width);
                        ctx.drawImage(tex, texX, 0, 1, tex.height, x, portalBottom, 1, drawBottom - portalBottom);
                    }
                }

                // Atualiza os limites de visão para o portal (janelas do setor vizinho)
                upperClip[x] = Math.max(upperClip[x], portalTop);
                lowerClip[x] = Math.min(lowerClip[x], portalBottom);
                if (upperClip[x] >= lowerClip[x] && !occlusionLine[x]) {
                    occlusionLine[x] = true;
                    columnsRendered++;
                }
            }
        }
    });
}
*/


// lê as teclas, calcula deslocamento e aplica colisões.
// movimento e rotação são tratados aqui; este trecho poderia virar
// o método do 'player' ou um módulo separado.
function updateMovement() {

    const oldX = player.x;
    const oldY = player.y;

    const moveSpeed = 2.0;
    const rotSpeed = 0.05;

    let dx = 0;
    let dy = 0;

    // Controles: vetor de frente e vetor de 'direita' baseados em dir
    const forwardX = Math.cos(player.dir + Math.PI / 2);
    const forwardY = Math.sin(player.dir + Math.PI / 2);
    const rightX = Math.cos(player.dir);
    const rightY = Math.sin(player.dir);


    if (keys['KeyE']) {
        // andar para frente
        dx += rightX * moveSpeed;
        dy += rightY * moveSpeed;
      
    }
    if (keys['KeyQ']) {
        // andar para trás
        dx -= rightX * moveSpeed;
        dy -= rightY * moveSpeed;

    }
    if (keys['KeyW']) {
        // strafing direita
        dx += forwardX * moveSpeed;
        dy += forwardY * moveSpeed;
    }
    if (keys['KeyS']) {
        // strafing esquerda
        dx -= forwardX * moveSpeed;
        dy -= forwardY * moveSpeed;
    }
    
    // Rotação não precisa de colisão
    if (keys['KeyA']) player.dir += rotSpeed;
    if (keys['KeyD']) player.dir -= rotSpeed;

    // --- TESTE DE COLISÃO ---
    // Tenta mover no X
    if (!checkCollision(player.x + dx, player.y, allWalls)) {
        player.x += dx;
    }
    // Tenta mover no Y
    if (!checkCollision(player.x, player.y + dy, allWalls)) {
        player.y += dy;
    }

    if (oldX !== player.x || oldY !== player.y) {
        updatePlayerSector();
    }
}

//----Carregando-PAREDES----------
let allWalls = [];
// coleta todas as paredes de todos os nós (para colisões)
// utilidade simples que poderia ser movida para bsp-utils.js
function extractWalls(node) {
    if (!node) return;
    if (node.walls) {
        node.walls.forEach(w => allWalls.push(w));
    }
    extractWalls(node.front);
    extractWalls(node.back);
}


// principal loop de jogo; executado em cada frame
// poderia ser parte de um objeto 'Game' ou exportado como startLoop()
function loop() {
    updateMovement();
    //updatePlayerSector(); // para verificar a altura.
    occlusionLine.fill(false);
    upperClip.fill(0);
    lowerClip.fill(200);

    // Reset do sistema de oclusão
    occlusionLine.fill(false);
    columnsRendered = 0;
    caoeTeto.drawGradient();

    // limpe o buffer ou desenhe o teto nele.
    
    traverseBSP(root);
    
    //ctx.putImageData(caoeTeto.screenBuffer, 0, 0); // desenhar o chão (agora via buffer), execute:

    requestAnimationFrame(loop);
}

// inicialização do jogo: carrega texturas, constrói BSP, configura canvas e eventos
// poderia ser exportada como `setup()` em um módulo principal.
function init() {
    console.log("init()")

    // Carregamento simples de imagens para paredes.
    texPaths.forEach((path, index) => {
        const img = new Image();
        img.src = path;
        textures[index] = img;
    });

    root = fase_modelo1(Line, BSPNode);
    allWalls = [];
    extractWalls(root);

    canvas = document.getElementById("game"); // Instanciando o CANVAS
    ctx = canvas.getContext("2d"); // Iniciar contexto do canvas 2D
    caoeTeto = criarChaoeTeto(ctx, canvas, textures[3]);

    let DivIntro = document.getElementById("DivIntro");
    DivIntro.style.display = "none"; //Esconder Janela de Informações.

    window.addEventListener('keydown', e => keys[e.code] = true);
    window.addEventListener('keyup', e => keys[e.code] = false);

    // Inicia o loop
    loop();
}

window.addEventListener("load", () => {
    init();
});