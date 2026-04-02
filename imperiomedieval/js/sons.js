//<audio id="idAudioAmbiente" src="/sons/luta.wav" loop>
// ERRO : Seu navegador nao suporta o elemento <code>audio</code>.
//</audio>

function initSons() {
	return{
		idAudioFX: document.getElementById('idAudioFX'),
		icodesom: document.getElementById('icodesom'),
		somAtivo: true,
		play: function(varSom) {
			if (!this.somAtivo) {
				console.log("Sons.play() - Som desativado. Ignorando.")
				return;
			}
			console.log("Sons.play(" + varSom + ")")
			//-Tocvar-som---------------------------------
			this.idAudioFX.src = varSom;
      		//idAudioAmbiente.volume = 0.2;
			this.idAudioFX.play().catch(error => {
				console.log("Error ao tocar som! Ignore este erro.["+varSom+"]");
			})
		},
		ativar: function() {
			
			if(this.somAtivo){
				this.icodesom.src = "img/ico_som_off.png";
				this.somAtivo = false;
			} else {
				this.icodesom.src = "img/ico_som_on.png";
				this.somAtivo = true;
			}
		}
	}
}


export { initSons };


