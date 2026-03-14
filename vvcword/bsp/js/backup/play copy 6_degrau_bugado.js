// Arquivo play.js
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

// Desenhar o chão com textura
function drawTexturedFloor(x, yStart, yEnd, sec, invZ_at_yBot) {
    const eyeZ = player.z + player.eye;
    const floorHeight = eyeZ - sec.floor; // Distância vertical da câmera ao chão

    for (let y = yStart; y < yEnd; y++) {
        // Distância direta do player até o ponto no chão na linha 'y'
        // Baseado na relação: distance = (FocalLength * Height) / (y - Horizon)
        const distance = (160 * floorHeight) / (y - 100);
        
        // Ângulo do raio para a coluna 'x'
        const rayAngle = player.dir + Math.atan2(x - 160, 160);
        
        // Coordenadas no mundo (World Space)
        const worldX = player.x + Math.cos(rayAngle) * distance;
        const worldY = player.y + Math.sin(rayAngle) * distance;

        // Mapeamento de textura (ex: repetição a cada 64 unidades)
        const tx = Math.floor(worldX % 64);
        const ty = Math.floor(worldY % 64);

        // Aqui você usaria ctx.drawImage ou manipularia ImageData. 
        // Para performance em JS puro, fillRect 1x1 é lento, mas funcional para teste:
        // Idealmente, use um buffer de pixels (ImageData).
        ctx.fillStyle = `rgb(${(tx * 4) % 255}, ${(ty * 4) % 255}, 100)`; // Exemplo de padrão
        ctx.fillRect(x, y, 1, 1);
    }
}


function drawNode(node) {

    if (!node || !node.walls) return;

    node.walls.forEach(w => {

        const sec = w.sector || { floor: 0, ceil: 80 };
        const next = w.portal ? w.neighbor : null;

        const tx1 = w.x1 - player.x;
        const ty1 = w.y1 - player.y;
        const tx2 = w.x2 - player.x;
        const ty2 = w.y2 - player.y;

        const x1 = tx1 * Math.cos(-player.dir) - ty1 * Math.sin(-player.dir);
        const y1 = tx1 * Math.sin(-player.dir) + ty1 * Math.cos(-player.dir);

        const x2 = tx2 * Math.cos(-player.dir) - ty2 * Math.sin(-player.dir);
        const y2 = tx2 * Math.sin(-player.dir) + ty2 * Math.cos(-player.dir);

        if (y1 <= 0 && y2 <= 0) return;

        let v1 = [x1, y1];
        let v2 = [x2, y2];

        const clipZ = 0.15;

        if (v1[1] < clipZ)
            v1 = [
                v1[0] + (v2[0] - v1[0]) * (clipZ - v1[1]) / (v2[1] - v1[1]),
                clipZ
            ];

        if (v2[1] < clipZ)
            v2 = [
                v2[0] + (v1[0] - v2[0]) * (clipZ - v2[1]) / (v1[1] - v2[1]),
                clipZ
            ];

        let sX1 = Math.floor((v1[0] / v1[1]) * 160 + 160);
        let sX2 = Math.floor((v2[0] / v2[1]) * 160 + 160);

        if (sX1 > sX2) {
            [sX1, sX2] = [sX2, sX1];
            [v1, v2] = [v2, v1];
        }

        if (sX2 < 0 || sX1 >= 320) return;

        const eyeZ = player.z + player.eye;

        for (let x = sX1; x < sX2; x++) {

            if (x < 0 || x >= 320) continue;

            let t = (x - sX1) / (sX2 - sX1);

            const invZ = ((1 - t) / v1[1]) + (t / v2[1]);

            const hFloor = sec.floor - eyeZ;
            const hCeil = sec.ceil - eyeZ;

            let yTop = 100 - (hCeil * 160 * invZ);
            let yBot = 100 - (hFloor * 160 * invZ);

            const drawTop = Math.max(Math.floor(yTop), upperClip[x]);
            const drawBottom = Math.min(Math.floor(yBot), lowerClip[x]);

            if (drawTop >= drawBottom) continue;


            // CHÃO
            if (yBot < lowerClip[x]) {

                ctx.fillStyle = w.color;

                ctx.fillRect(
                    x,
                    Math.floor(yBot),
                    1,
                    lowerClip[x] - Math.floor(yBot)
                );

            }

            // PAREDE NORMAL COM TEXTURA
            if (!w.portal) {

                const tex = textures[w.texIndex];

                if (tex && tex.complete) {

                    const wallLen = Math.sqrt((w.x2 - w.x1) ** 2 + (w.y2 - w.y1) ** 2);
                    //let u = t * wallLen;

                    const uOverZ = ((1 - t) * (0 / v1[1])) + (t * (wallLen / v2[1]));
                    let u = uOverZ / invZ;

                    let texX = Math.floor((u % 64) / 64 * tex.width);
                    texX = Math.max(0, Math.min(tex.width - 1, texX));

                    const fullHeight = yBot - yTop;

                    if (fullHeight > 0) {

                        const wallOffset = drawTop - yTop;

                        let sy = (wallOffset / fullHeight) * tex.height;
                        let sh = ((drawBottom - drawTop) / fullHeight) * tex.height;

                        if (sh > 0 && sy < tex.height) {

                            ctx.drawImage(
                                tex,
                                texX,
                                sy,
                                1,
                                sh,
                                x,
                                drawTop,
                                1,
                                drawBottom - drawTop
                            );

                        }

                    }

                }
                upperClip[x] = drawBottom;
            }

            // PORTAL
            else if (w.portal && next) {

                const nextFloor = next.floor - eyeZ;
                const nextCeil = next.ceil - eyeZ;

                let nextTop = 100 - (nextCeil * 160 * invZ);
                let nextBottom = 100 - (nextFloor * 160 * invZ);

                const portalTop = Math.floor(nextTop);
                const portalBottom = Math.floor(nextBottom);

                // parede superior do portal
                if (portalTop > drawTop) {

                    ctx.fillStyle = w.color;
                    ctx.fillRect(
                        x,
                        drawTop,
                        1,
                        portalTop - drawTop
                    );
                }

                // DEGRAU (lower wall)
                if (portalBottom < drawBottom) {

                    ctx.fillStyle = "yellow";
                    ctx.fillRect(
                        x,
                        portalBottom,
                        1,
                        drawBottom - portalBottom
                    );
                }

                // atualiza janela visível do portal
                upperClip[x] = Math.max(upperClip[x], portalTop);
                lowerClip[x] = Math.min(lowerClip[x], portalBottom);

            }

        }

    });

}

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