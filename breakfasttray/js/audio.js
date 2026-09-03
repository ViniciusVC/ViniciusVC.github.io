/*
Sistema de Áudio (audio.js)
Está classe utilizando a API Web Audio nativa (Sintetizador Procedural de Áudio)
para sintetizar bipes, sons de explosão e melodias de vitória de forma procedural.
Arquivo: /js/audio.js 
*/

export class AudioManager {

    // Construtor da classe AudioManager, inicializa o estado do áudio e configura o contexto de áudio.
    constructor() {
        this.enabled = true;
        this.audioCtx = null;

        // Inicializa o contexto de áudio na primeira interação do usuário para cumprir políticas dos navegadores
        const initAudio = () => {
            if (!this.audioCtx) {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                this.audioCtx = new AudioContext();
            }
            window.removeEventListener('click', initAudio);
            window.removeEventListener('keydown', initAudio);
        };

        window.addEventListener('click', initAudio);
        window.addEventListener('keydown', initAudio);
    }

    // Método para reproduzir o som de troca de peças
    playSwapSound() {
        this.playTone(440, 0.08, 'sine');
    }

    // Método para reproduzir o som de correspondência de peças
    playMatchSound() {
        this.playTone(587.33, 0.12, 'triangle'); // Nota D5
    }

    // Método para reproduzir o som de cascata (quando peças caem)
    playCascadeSound() {
        this.playTone(880, 0.15, 'sine'); // Nota A5
    }

    // Método para reproduzir o som de explosão (para peças especiais)
    playExplosionSound() {
        if (!this.enabled || !this.audioCtx) return;
        
        try {
            const bufferSize = this.audioCtx.sampleRate * 0.3;
            const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1; // Ruído branco para explosão
            }

            const noise = this.audioCtx.createBufferSource();
            noise.buffer = buffer;

            const filter = this.audioCtx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(800, this.audioCtx.currentTime);
            filter.frequency.exponentialRampToValueAtTime(50, this.audioCtx.currentTime + 0.3);

            const gain = this.audioCtx.createGain();
            gain.gain.setValueAtTime(0.5, this.audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.3);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(this.audioCtx.destination);

            noise.start();
        } catch (e) {
            console.warn('Erro ao reproduzir som de explosão:', e);
        }
    }

    // Método para reproduzir a melodia de vitória
    playWinSound() {
        if (!this.enabled || !this.audioCtx) return;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // Acorde de vitória (C5, E5, G5, C6)
        notes.forEach((freq, index) => {
            setTimeout(() => {
                this.playTone(freq, 0.2, 'triangle');
            }, index * 150);
        });
    }

    // Método genérico para reproduzir um tom específico
    playTone(frequency, duration, type = 'sine') {
        if (!this.enabled || !this.audioCtx) return;

        try {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(frequency, this.audioCtx.currentTime);

            gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(this.audioCtx.destination);

            osc.start();
            osc.stop(this.audioCtx.currentTime + duration);
        } catch (e) {
            console.warn('Erro ao reproduzir tom de áudio:', e);
        }
    }

    // Método para alternar o estado do áudio (ativar/desativar)    
    toggleMute() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}