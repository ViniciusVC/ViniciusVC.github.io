import { fase_modelo1 } from "./fases/fase1.js"; // Level 1
import { funImgList } from "./imglist/imglist.js"; // Lista de imagens
import { Line } from "./line.js"; // Definição de uma linha (parede ou partição)
import { BSPNode } from "./bspnode.js"; // Estrutura da Árvore BSP 
import {criarCaoeTeto} from "./caoeteto.js"; // Cão e teto degrade.

var canvas;// = document.getElementById("game");
var ctx;// = canvas.getContext("2d");
const keys = {};

const textures = {};

// Carregar imagens de textura das paredes.
const texPaths = funImgList("Wolf").urlImgMat

// Arrays para rastrear o limite superior e inferior já desenhado em cada coluna (0 a 319)
let upperClip = new Array(320).fill(0);
let lowerClip = new Array(320).fill(200);

// Definição da posição do player.
const player = {
    x: 229,
    y: 234,
    z: 0,        // altura do chão do setor atual
    eye: 25,     // altura da câmera
    dir: -Math.PI / 2,
    sector: null
};

var root;
var caoeTeto;

// Array global para controlar o que já foi desenhado no frame atual
let occlusionLine = new Array(320).fill(false);
let columnsRendered = 0;

// Algoritmo O(log n)
function findSector(node, x, y) {
    //A busca começa na raiz e vai descendo até encontrar uma folha.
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
function updatePlayerSector() {

    const leaf = findSector(root, player.x, player.y);

    if (!leaf || !leaf.walls || leaf.walls.length === 0) return;

    player.sector = leaf.walls[0].sector;
    player.z = player.sector.floor;
}
/*
function updatePlayerSector() {
    const leaf = findPlayerSector(root);
    if (!leaf || !leaf.walls || leaf.walls.length === 0) return;
    const sec = leaf.walls[0].sector;
    player.sector = sec;
    player.z = sec.floor;
}
*/

function traverseBSP(node) {
    if (!node || columnsRendered >= 320) return; // Para se a tela estiver cheia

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

function checkCollision(nx, ny) {

    const buffer = 5.0;
    const buffer2 = buffer * buffer;

    for (const w of allWalls) {

        if (w.portal) continue;

        const dx = w.x2 - w.x1;
        const dy = w.y2 - w.y1;

        let t = ((nx - w.x1) * dx + (ny - w.y1) * dy) / (dx * dx + dy * dy);
        t = Math.max(0, Math.min(1, t));

        const cx = w.x1 + t * dx;
        const cy = w.y1 + t * dy;

        const ddx = nx - cx;
        const ddy = ny - cy;

        if (ddx * ddx + ddy * ddy < buffer2) {
            return true;
        }
    }

    return false;
}

/*
function checkCollision(nx, ny) {

    const buffer = 5.0; // "Gordura/Margem/Raio" do player para não encostar na textura
    let collision = false;

    const getClosestPoint = (x1, y1, x2, y2, px, py) => {

        const dx = x2 - x1;
        const dy = y2 - y1;

        if (dx === 0 && dy === 0) return { x: x1, y: y1 };

        let t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
        t = Math.max(0, Math.min(1, t));

        return {
            x: x1 + t * dx,
            y: y1 + t * dy
        };
    };

    for (const w of allWalls) {

        // portal não bloqueia
        if (w.portal) continue;

        const closest = getClosestPoint(w.x1, w.y1, w.x2, w.y2, nx, ny);

        const dx = nx - closest.x;
        const dy = ny - closest.y;

        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < buffer) {
            collision = true;
            break;
        }
    }

    return collision;
}
*/

/*
function checkCollision(nx, ny) {
    const buffer = 5.0; // "Gordura/Margem/Raio" do player para não encostar na textura
    let collision = false;

    // Função auxiliar para encontrar o ponto mais próximo no segmento de reta
    const getClosestPoint = (x1, y1, x2, y2, px, py) => {
        const dx = x2 - x1;
        const dy = y2 - y1;
        if (dx === 0 && dy === 0) return { x: x1, y: y1 };
        
        let t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);
        t = Math.max(0, Math.min(1, t));
        return { x: x1 + t * dx, y: y1 + t * dy };
    };

    // Percorrer todas as paredes do mapa (precisamos de uma lista global)
    // Se seu BSP for complexo, você pode extrair as paredes da árvore uma vez no init()
    allWalls.forEach(w => {
        const closest = getClosestPoint(w.x1, w.y1, w.x2, w.y2, nx, ny);
        const dist = Math.sqrt((nx - closest.x)**2 + (ny - closest.y)**2);
        
        if (dist < buffer) {
            collision = true;
        }
    });

    return collision;
}
*/

function drawNode(node) {
    if (!node || !node.walls) return;

    node.walls.forEach(w => {

        const sec = w.sector || { floor: 0, ceil: 80 };
        const next = w.portal ? w.neighbor : null;

        // 1. Transformação de Coordenadas
        const tx1 = w.x1 - player.x, ty1 = w.y1 - player.y;
        const tx2 = w.x2 - player.x, ty2 = w.y2 - player.y;

        // 2. Rotação
        const x1 = tx1 * Math.cos(-player.dir) - ty1 * Math.sin(-player.dir);
        const y1 = tx1 * Math.sin(-player.dir) + ty1 * Math.cos(-player.dir);
        const x2 = tx2 * Math.cos(-player.dir) - ty2 * Math.sin(-player.dir);
        const y2 = tx2 * Math.sin(-player.dir) + ty2 * Math.cos(-player.dir);

        if (y1 <= 0 && y2 <= 0) return;

        let v1 = [x1, y1], v2 = [x2, y2];
        const clipZ = 0.15;

        if (v1[1] < clipZ) v1 = [v1[0] + (v2[0] - v1[0]) * (clipZ - v1[1]) / (v2[1] - v1[1]), clipZ];
        if (v2[1] < clipZ) v2 = [v2[0] + (v1[0] - v2[0]) * (clipZ - v2[1]) / (v1[1] - v2[1]), clipZ];

        // Projeção horizontal
        let sX1 = Math.floor((v1[0] / v1[1]) * 160 + 160);
        let sX2 = Math.floor((v2[0] / v2[1]) * 160 + 160);

        let reverseTex = false;

        if (sX1 > sX2) {
            [sX1, sX2] = [sX2, sX1];
            [v1, v2] = [v2, v1];
            reverseTex = true;
        }

        if (sX2 < 0 || sX1 >= 320) return;

        // textura apenas se não for portal
        let tex = null;

        if (!w.portal) {
            tex = textures[w.texIndex];
            if (!tex || !tex.complete) return;
        }

        const wallLen = Math.sqrt((w.x2 - w.x1) ** 2 + (w.y2 - w.y1) ** 2);

        for (let x = sX1; x < sX2; x++) {

            if (x < 0 || x >= 320 || occlusionLine[x]) continue;

            let t = (x - sX1) / (sX2 - sX1);

            const invZ = ((1 - t) / v1[1]) + (t / v2[1]);

            const uOverZ = ((1 - t) * (0 / v1[1])) + (t * (wallLen / v2[1]));
            let u = uOverZ / invZ;

            if (reverseTex) u = wallLen - u;

            const eyeZ = player.z + player.eye;

            const hFloor = sec.floor - eyeZ;
            const hCeil = sec.ceil - eyeZ;

            let yTop = 100 - (hCeil * 160 * invZ);
            let yBot = 100 - (hFloor * 160 * invZ);

            const drawStart = Math.max(Math.floor(yTop), upperClip[x]);
            const drawEnd = Math.min(Math.floor(yBot), lowerClip[x]);

            // parede normal
            if (!w.portal && drawStart < drawEnd) {

                const fullHeight = yBot - yTop;

                if (fullHeight > 0) {

                    let texX = Math.floor((u % 64) / 64 * tex.width);
                    texX = Math.max(0, Math.min(tex.width - 1, texX));

                    const wallOffY = drawStart - yTop;

                    let sy = (wallOffY / fullHeight) * tex.height;
                    let sh = ((drawEnd - drawStart) / fullHeight) * tex.height;

                    if (sh > 0 && sy < tex.height) {
                        ctx.drawImage(tex, texX, sy, 1, sh, x, drawStart, 1, drawEnd - drawStart);
                    }
                }
            }

            // degrau do portal (lower wall)
            if (w.portal && next) {

                const nextFloor = next.floor - eyeZ;
                let portalY = 100 - (nextFloor * 160 * invZ);

                const stepStart = Math.max(Math.floor(portalY), upperClip[x]);
                const stepEnd = Math.min(drawEnd, lowerClip[x]);

                if (stepStart < stepEnd) {

                    ctx.fillStyle = "#555"; // cor temporária do degrau
                    ctx.fillRect(x, stepStart, 1, stepEnd - stepStart);

                }
            }

            // chão
            if (yBot < lowerClip[x]) {
                ctx.fillStyle = w.color;
                ctx.fillRect(x, Math.floor(yBot), 1, lowerClip[x] - Math.floor(yBot));
            }

            // atualização de clipping
            if (w.portal) {

                upperClip[x] = Math.max(upperClip[x], drawStart);
                lowerClip[x] = Math.min(lowerClip[x], drawEnd);

            } else {

                upperClip[x] = Math.max(upperClip[x], drawEnd);
                lowerClip[x] = Math.min(lowerClip[x], drawStart);

                if (upperClip[x] >= lowerClip[x]) {
                    occlusionLine[x] = true;
                    columnsRendered++;
                }

            }

        }
    });
}

/*
function drawNode(node) {
    if (!node || !node.walls) return;

    node.walls.forEach(w => {
        // 1. Transformação de Coordenadas (Relativo ao Player)
        const tx1 = w.x1 - player.x, ty1 = w.y1 - player.y;
        const tx2 = w.x2 - player.x, ty2 = w.y2 - player.y;

        // 2. Rotação
        const x1 = tx1 * Math.cos(-player.dir) - ty1 * Math.sin(-player.dir);
        const y1 = tx1 * Math.sin(-player.dir) + ty1 * Math.cos(-player.dir);
        const x2 = tx2 * Math.cos(-player.dir) - ty2 * Math.sin(-player.dir);
        const y2 = tx2 * Math.sin(-player.dir) + ty2 * Math.cos(-player.dir);

        // 3. Clipping Z-Near (Plano de corte frontal para evitar divisão por zero)
        if (y1 <= 0 && y2 <= 0) return;

        let v1 = [x1, y1], v2 = [x2, y2];
        const clipZ = 0.15; // Aumentado levemente para maior estabilidade
        if (v1[1] < clipZ) v1 = [v1[0] + (v2[0] - v1[0]) * (clipZ - v1[1]) / (v2[1] - v1[1]), clipZ];
        if (v2[1] < clipZ) v2 = [v2[0] + (v1[0] - v2[0]) * (clipZ - v2[1]) / (v1[1] - v2[1]), clipZ];

        // 4. Projeção Horizontal
        let sX1 = Math.floor((v1[0] / v1[1]) * 160 + 160);
        let sX2 = Math.floor((v2[0] / v2[1]) * 160 + 160);

        let reverseTex = false;
        if (sX1 > sX2) {
            [sX1, sX2] = [sX2, sX1];
            [v1, v2] = [v2, v1];
            reverseTex = true;
        }

        if (sX2 < 0 || sX1 >= 320) return;


        // Portal não tem textura
        let tex = null;
        if (!w.portal) {
            // Preparação de Textura e Setor
            tex = textures[w.texIndex];
            if (!tex || !tex.complete) return;
        }
        //const tex = textures[w.texIndex];
        //if (!tex || !tex.complete) return;

        if (w.portal) {
            const next = w.neighbor;
            const curFloor = sec.floor;
            const nextFloor = next.floor;
            const curCeil = sec.ceil;
            const nextCeil = next.ceil;
        }

        const sec = w.sector || { floor: 0, ceil: 80 };
        const wallLen = Math.sqrt((w.x2 - w.x1) ** 2 + (w.y2 - w.y1) ** 2);



        //-------------------------------------------

        for (let x = sX1; x < sX2; x++) {
            if (x < 0 || x >= 320 || occlusionLine[x]) continue;

            // 1. t "linear" na tela (0 a 1)
            let t = (x - sX1) / (sX2 - sX1);

            // 2. Cálculo do Z correto nesta coluna específica (Perspectiva)
            // Usamos a regra: 1/Z = (1-t)/Z1 + t/Z2
            const invZ = ((1 - t) / v1[1]) + (t / v2[1]);

            // 3. CÁLCULO DO U CORRIGIDO (A MÁGICA AQUI)
            // No espaço 3D, interpolamos U/Z, não apenas U.
            // U1 = 0 (início da parede), U2 = wallLen (fim da parede)
            const uOverZ = ((1 - t) * (0 / v1[1])) + (t * (wallLen / v2[1]));
            let u = uOverZ / invZ; // Recupera o U real dividindo pelo invZ atual

            if (reverseTex) u = wallLen - u; // Inverte se estivermos vendo o verso

            // 4. Projeção Vertical (Clamping para estabilidade)
            const eyeZ = player.z + player.eye; // Corrige pela altura.
            const hFloor = sec.floor - eyeZ; // const hFloor = (sec.floor - 25);
            const hCeil = sec.ceil - eyeZ; // const hCeil = (sec.ceil - 25);

            let yTop = 100 - (hCeil * 160 * invZ);
            let yBot = 100 - (hFloor * 160 * invZ);
            yTop = Math.max(-2000, Math.min(2000, yTop));
            yBot = Math.max(-2000, Math.min(2000, yBot));

            const drawStart = Math.max(Math.floor(yTop), upperClip[x]);
            const drawEnd = Math.min(Math.floor(yBot), lowerClip[x]);

            if (drawStart < drawEnd) {
                const fullHeight = yBot - yTop;
                if (fullHeight > 0 && !w.portal) {
                    // texX agora usa o 'u' corrigido pela perspectiva
                    let texX = Math.floor((u % 64) / 64 * tex.width);
                    texX = Math.max(0, Math.min(tex.width - 1, texX));

                    const wallOffY = drawStart - yTop;
                    let sy = (wallOffY / fullHeight) * tex.height;
                    let sh = ((drawEnd - drawStart) / fullHeight) * tex.height;

                    sy = Math.max(0, sy);
                    if (sy + sh > tex.height) sh = tex.height - sy;

                    if (sh > 0 && sy < tex.height) {
                        if (!w.portal) {
                            ctx.drawImage(tex, texX, sy, 1, sh, x, drawStart, 1, drawEnd - drawStart);
                        }
                    }
                }
            }
           
            if (yBot < lowerClip[x]) {
                ctx.fillStyle = w.color;
                ctx.fillRect(x, Math.floor(yBot), 1, lowerClip[x] - Math.floor(yBot));
            }

            if (w.portal) {

                // portal cria uma janela vertical
                upperClip[x] = Math.max(upperClip[x], drawStart);
                lowerClip[x] = Math.min(lowerClip[x], drawEnd);
            } else {
                // parede sólida
                upperClip[x] = Math.max(upperClip[x], drawEnd);
                lowerClip[x] = Math.min(lowerClip[x], drawStart);
                if (upperClip[x] >= lowerClip[x]) {
                    occlusionLine[x] = true;
                    columnsRendered++;
                }
            }

        }
        //-------------------------------------------
    });
}*/


function updateMovement() {

    const oldX = player.x;
    const oldY = player.y;

    const moveSpeed = 2.0;
    const rotSpeed = 0.05;

    let dx = 0;
    let dy = 0;

    // Controles (ajustados para a lógica do seu motor
    if (keys['KeyW']) {
        // andar para frente
        dx += Math.cos(player.dir + 1.5) * moveSpeed;
        dy += Math.sin(player.dir + 1.5) * moveSpeed;
    }
    if (keys['KeyS']) {
        // Andar para traz
        dx -= Math.cos(player.dir + 1.5) * moveSpeed;
        dy -= Math.sin(player.dir + 1.5) * moveSpeed;
    }
    if (keys['KeyE']) {
        // andar de lado
        dx += Math.cos(player.dir) * moveSpeed;
        dy += Math.sin(player.dir) * moveSpeed;
    }
    if (keys['KeyQ']) {
        // Andar de lado
        dx -= Math.cos(player.dir) * moveSpeed;
        dy -= Math.sin(player.dir) * moveSpeed;
    }
    
    // Rotação não precisa de colisão
    if (keys['KeyA']) player.dir += rotSpeed;
    if (keys['KeyD']) player.dir -= rotSpeed;

    // --- TESTE DE COLISÃO ---
    // Tenta mover no X
    if (!checkCollision(player.x + dx, player.y)) {
        player.x += dx;
    }
    // Tenta mover no Y
    if (!checkCollision(player.x, player.y + dy)) {
        player.y += dy;
    }

    if (oldX !== player.x || oldY !== player.y) {
        updatePlayerSector();
    }
}

//----Carregando-PAREDES----------
let allWalls = [];
function extractWalls(node) {
    if (!node) return;
    if (node.walls) {
        node.walls.forEach(w => allWalls.push(w));
    }
    extractWalls(node.front);
    extractWalls(node.back);
}


// --- Renderização - render()---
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
    traverseBSP(root);
    
    requestAnimationFrame(loop);
}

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


    //root = fase_modelo1(Line, BSPNode);

    canvas = document.getElementById("game"); // Instanciando o CANVAS
    ctx = canvas.getContext("2d"); // Iniciar contexto do canvas 2D
    caoeTeto = criarCaoeTeto(ctx, canvas);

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