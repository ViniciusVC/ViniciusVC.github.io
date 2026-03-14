
/* =========================
   COLISAO
========================= */
// testa se o ponto (nx,ny) está muito próximo de qualquer parede sólida.
// Esta lógica de colisão é independente por isso está em um módulo.
function checkCollision(nx, ny, allWalls) {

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

export {checkCollision};