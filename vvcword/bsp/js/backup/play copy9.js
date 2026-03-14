// Arquivo play.js
// TODO: este arquivo já tem muita lógica; considere extrair
//  - BSP traversal / renderização para bspRenderer.js
//  - piso / floor casting para floor.js
//  - colisões para collision.js
//  - movimento do jogador para movement.js
//  - utilitários de buffer/textura para utils.js
// dissecar em módulos melhora legibilidade e facilita testes.

import { fase_modelo1 } from "./fases/fase1.js"; // Level 1
import { funImgList } from "./imglist/imglist.js"; // Lista de imagens
import { Line } from "./line.js"; // Definição de uma linha (parede ou partição)
import { BSPNode } from "./bspnode.js"; // Estrutura da Árvore BSP 
import {criarCaoeTeto} from "./caoeteto.js"; // Cão e teto degrade.

var canvas;// = document.getElementById("game");
var ctx;// = canvas.getContext("2d");

// No topo do play.js, fora do loop
let screenBuffer = null;
let screenData = null;

let floorTextureData = null;
let floorTexWidth = 64;
let floorTexHeight = 64;

// carregamento e cache de textura de piso para leitura de pixels
// poderia ser movida para um módulo `floor.js` ou `textures.js`
function cacheFloorTexture() {
    const tex = textures[3];
    // Verifica se a imagem existe e se já foi carregada pelo navegador
    if (!tex || !tex.complete || tex.naturalWidth === 0) return false;

    const tempCanvas = document.createElement("canvas");
    floorTexWidth = tex.width;
    floorTexHeight = tex.height;
    tempCanvas.width = floorTexWidth;
    tempCanvas.height = floorTexHeight;
    
    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.drawImage(tex, 0, 0);
    
    // Pegamos os dados brutos (RGBA)
    floorTextureData = tempCtx.getImageData(0, 0, floorTexWidth, floorTexHeight).data;
    return true;
}

// cria e prepara buffer de pixel para operações aceleradas
// este utilitário poderia ficar em seu próprio arquivo, pois é genérico.
function prepareBuffer() {
    screenBuffer = ctx.createImageData(320, 200);
    // Criamos uma visão de 32 bits para facilitar a escrita de cores (RGBA)
    screenData = new Uint32Array(screenBuffer.data.buffer);
}

// Função de Floor Casting Ultra Rápida
// comum às várias rotinas de floor casting
// calcula coordenadas de mundo para um pixel do piso
// baseado em player.pos/dir e na distância vertical
// esta função envolve matemática de projeção e é um bom candidato a virar um arquivo próprio
function computeFloorWorld(screenX, screenY, floorHeight) {
    const eyeZ = player.z + player.eye;
    const distZ = eyeZ - floorHeight;
    const rowDistance = (160 * distZ) / (screenY - 100);
    // a projeção deve incluir deslocamento horizontal da coluna
    const cosDir = Math.cos(-player.dir);
    const sinDir = Math.sin(-player.dir);
    const xOffset = (screenX - 160) / 160;
    const lx = cosDir * rowDistance - sinDir * xOffset * rowDistance;
    const ly = sinDir * rowDistance + cosDir * xOffset * rowDistance;
    return { worldX: player.x + lx, worldY: player.y + ly };
}

// variação de floor casting que escreve diretamente no buffer
// usada quando há cache de textura; mantém código separado mas
// poderia estar junto com renderFloorScanline em módulo de piso.
function renderFloorOptimized(screenX, yStart, yEnd, floorHeight) {
    const tex = textures[3];
    if (!tex || !tex.complete) return;

    for (let screenY = yStart; screenY < yEnd; screenY++) {
        const { worldX, worldY } = computeFloorWorld(screenX, screenY, floorHeight);
        const tx = Math.floor(worldX) & 63;
        const ty = Math.floor(worldY) & 63;
        screenData[screenY * 320 + screenX] = 0xFF666666; // placeholder
    }
}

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

// testa se o ponto (nx,ny) está muito próximo de qualquer parede sólida
// esta lógica de colisão é independente; facilmente exportável para um módulo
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

// exemplo simples de desenhar o chão sem textura real, usado para debug
// poderia ser removido ou combinado com renderFloorScanline
function drawTexturedFloor(x, yStart, yEnd, sec, invZ_at_yBot) {
    const floorHeight = (player.z + player.eye) - sec.floor;
    for (let y = yStart; y < yEnd; y++) {
        const { worldX, worldY } = computeFloorWorld(x, y, sec.floor);
        const tx = Math.floor(worldX % 64);
        const ty = Math.floor(worldY % 64);
        ctx.fillStyle = `rgb(${(tx * 4) % 255}, ${(ty * 4) % 255}, 100)`;
        ctx.fillRect(x, y, 1, 1);
    }
}


// renderiza piso usando scanline e dados de textura cacheados
// parte fundamental do floor casting, poderia residir em outro arquivo
/*
function renderFloorScanline(screenX, yStart, yEnd, floorHeight) {
    if (!floorTextureData) { if (!cacheFloorTexture()) return; }

    for (let y = yStart; y < yEnd; y++) {
        const { worldX, worldY } = computeFloorWorld(screenX, y, floorHeight);
        const tx = Math.floor(worldX % 64 + 64) % 64;
        const ty = Math.floor(worldY % 64 + 64) % 64;

        const offset = (ty * 64 + tx) * 4;
        ctx.fillStyle = `rgb(${floorTextureData[offset]},${floorTextureData[offset+1]},${floorTextureData[offset+2]})`;
        ctx.fillRect(screenX, y, 1, 1);
    }
}
*/

function renderFloorScanline(screenX, yStart, yEnd, floorHeight) {
    if (!floorTextureData) { if (!cacheFloorTexture()) return; }

    const eyeZ = player.z + player.eye;
    const distZ = eyeZ - floorHeight;
    // usar a mesma convenção de rotação das paredes (ângulo negativo)
    const cosDir = Math.cos(-player.dir);
    const sinDir = Math.sin(-player.dir);

    for (let y = yStart; y < yEnd; y++) {
        // Distância baseada na linha Y da tela
        const rowDistance = (160 * distZ) / (y - 100);
        if (rowDistance < 0) continue;

        // Projeção corrigida para o ângulo da coluna X
        const xOffset = (screenX - 160) / 160;
        const worldX = player.x + (cosDir * rowDistance - sinDir * xOffset * rowDistance);
        const worldY = player.y + (sinDir * rowDistance + cosDir * xOffset * rowDistance);

        const tx = Math.floor(worldX % 64 + 64) % 64;
        const ty = Math.floor(worldY % 64 + 64) % 64;

        const offset = (ty * 64 + tx) * 4;
        ctx.fillStyle = `rgb(${floorTextureData[offset]},${floorTextureData[offset+1]},${floorTextureData[offset+2]})`;
        ctx.fillRect(screenX, y, 1, 1);
    }
}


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
                renderFloorScanline(x, floorStart, floorEnd, sec.floor);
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
    const forwardX = Math.cos(player.dir);
    const forwardY = Math.sin(player.dir);
    const rightX = Math.cos(player.dir + Math.PI / 2);
    const rightY = Math.sin(player.dir + Math.PI / 2);

    if (keys['KeyW']) {
        // andar para frente
                dx += rightX * moveSpeed;
        dy += rightY * moveSpeed;
      
    }
    if (keys['KeyS']) {
        // andar para trás
                dx -= rightX * moveSpeed;
        dy -= rightY * moveSpeed;

    }
    if (keys['KeyE']) {
        // strafing direita
  dx += forwardX * moveSpeed;
        dy += forwardY * moveSpeed;
    }
    if (keys['KeyQ']) {
        // strafing esquerda
        dx -= forwardX * moveSpeed;
        dy -= forwardY * moveSpeed;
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
    traverseBSP(root);
    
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