//import { musica1, musica2, musica3, musica4, musica5 } from './musicas.js';
import { musicas } from './musicas.js';
window.graveagudo = 25;
window.alturaSoSom = 0.3;
window.duracao = 0.7;
window.velocidadeMusica = 300;

const inputGraveAgudo = document.getElementById('graveAgudoRange');
const inputAlturaSoSom = document.getElementById('alturaSoSomRange');
const inputDuracao = document.getElementById('duracaoRange');
const inputVelocidadeMusica = document.getElementById('velocidadeMusicaRange');

const spanGraveAgudo = document.getElementById('valGraveAgudo');
const spanAlturaSoSom = document.getElementById('valAlturaSoSom');
const spanDuracao = document.getElementById('valDuracao');
const spanVelocidadeMusica = document.getElementById('valVelocidadeMusica');
const logTextarea = document.getElementById('logTextarea');
const notasTextarea = document.getElementById('NotasTextarea');

inputGraveAgudo.addEventListener('input', (event) => {
    window.graveagudo = Number(event.target.value);
    spanGraveAgudo.textContent = window.graveagudo;
});

inputAlturaSoSom.addEventListener('input', (event) => {
    window.alturaSoSom = Number(event.target.value);
    spanAlturaSoSom.textContent = window.alturaSoSom.toFixed(1);
});

inputDuracao.addEventListener('input', (event) => {
    window.duracao = Number(event.target.value);
    spanDuracao.textContent = window.duracao.toFixed(1);
});

inputVelocidadeMusica.addEventListener('input', (event) => {
    window.velocidadeMusica = Number(event.target.value);
    spanVelocidadeMusica.textContent = `${window.velocidadeMusica} ms`;
});

const audioCtx = new AudioContext();

async function tocaSom(tempFrequency) {
    if (audioCtx.state === 'suspended') {
        await audioCtx.resume();
    }

    const graveagudo = window.graveagudo;
    const alturaSoSom = window.alturaSoSom;
    const duracao = window.duracao;
    const tempsom2 = 1.1;
    const alturaSoSom2 = 0.1;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.frequency.value = tempFrequency + graveagudo - 200;
    gain.gain.setValueAtTime(alturaSoSom, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        alturaSoSom2,
        audioCtx.currentTime + tempsom2
    );

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duracao);
}

function pressionaTeclaVisual(tecla) {
    tecla.classList.add('ativa');

    setTimeout(() => {
        tecla.classList.remove('ativa');
    }, 100);
}

function obterNotaTecla(tecla) {
    if (tecla.classList.contains('tecla-preta')) {
        return tecla.getAttribute('aria-label') || tecla.innerText.trim();
    }

    const partes = tecla.innerText.split(/\r?\n/);
    return partes[partes.length - 1].trim();
}

function tocarTecla(tecla, registrar = true) {
    if (registrar) {
        logTextarea.value += tecla.dataset.key;
        logTextarea.scrollTop = logTextarea.scrollHeight;

        const notas = notasTextarea.value
            ? notasTextarea.value.split(',').map((nota) => nota.trim())
            : [];
        notas.push(obterNotaTecla(tecla));
        notasTextarea.value = notas.join(', ');
        notasTextarea.scrollTop = notasTextarea.scrollHeight;
    }

    tocaSom(Number(tecla.dataset.freq));
    pressionaTeclaVisual(tecla);
}

document.querySelectorAll('.tecla').forEach((tecla) => {
    tecla.addEventListener('click', () => {
        tocarTecla(tecla);
    });
});

document.querySelectorAll('.tecla-preta').forEach((teclaPreta) => {
    teclaPreta.addEventListener('click', () => {
        tocarTecla(teclaPreta);
    });

    teclaPreta.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;

        event.preventDefault();
        tocarTecla(teclaPreta);
    });
});

document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const tecla = document.querySelector(
        `.tecla[data-key="${key}"], .tecla-preta[data-key="${key}"]`
    );

    if (!tecla) return;

    tocarTecla(tecla);
});

/*
const musicas = {
    1: musica1,
    2: musica2,
    3: musica3,
    4: musica4,
    5: musica5
};*/

let tocandoMusica = false;

function esperar(milliseconds) {
    return new Promise((resolve) => {
        setTimeout(resolve, milliseconds);
    });
}

async function tocarmusica(numero) {
    if (tocandoMusica) return;

    const musica = musicas[numero];
    if (!musica) return;

    tocandoMusica = true;

    try {
        for (const teclaMusical of musica) {
            if (teclaMusical) {
                const tecla = document.querySelector(
                    `.tecla[data-key="${teclaMusical}"], .tecla-preta[data-key="${teclaMusical}"]`
                );

                if (tecla) {
                    tocarTecla(tecla);
                }
            }

            await esperar(window.velocidadeMusica);
        }
    } finally {
        tocandoMusica = false;
    }
}

async function tocarTeclasGravadas() {
    if (tocandoMusica) return;

    const teclasGravadas = logTextarea.value.trim().toLowerCase();
    if (!teclasGravadas) return;

    tocandoMusica = true;

    try {
        for (const teclaGravada of teclasGravadas) {
            if (!/\s/.test(teclaGravada)) {
                const tecla = document.querySelector(
                    `.tecla[data-key="${teclaGravada}"], .tecla-preta[data-key="${teclaGravada}"]`
                );

                if (tecla) {
                    tocarTecla(tecla);
                }
            }

            await esperar(window.velocidadeMusica);
        }
    } finally {
        tocandoMusica = false;
    }
}

function limparLog() {
    logTextarea.value = '';
    notasTextarea.value = '';
}

window.tocarmusica = tocarmusica;
window.tocarTeclasGravadas = tocarTeclasGravadas;
window.limparLog = limparLog;
