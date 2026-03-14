import { PointerLockControls } from './PointerLockControls.js';

function controlesCamera(camera, rendererdomElement){
    // --- Pointer Lock + controles de câmera (FPS) ---
    const controls = new PointerLockControls(camera, rendererdomElement);

    // Overlay / botão para capturar mouse
    const overlay = document.getElementById('overlay');
    const lockBtn = document.getElementById('lockBtn');
    
    
    lockBtn.addEventListener('click', () => {
      console.log('Solicitando pointer lock...');
      controls.lock(); // solicita pointer lock (o navegador pedirá permissão)
    },false);
    
    controls.addEventListener('lock', () => overlay.classList.add('hidden'));
    controls.addEventListener('unlock', () => overlay.classList.remove('hidden'));

    // posição inicial
    controls.getObject().position.set(0, 2, 8);
    
    return controls
}

export { controlesCamera }