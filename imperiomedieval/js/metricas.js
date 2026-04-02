function criaMetricas() {
  const imgvitoria = document.getElementById('imgvitoria');
  const divWinVitoria = document.getElementById("divWinVitoria");
  const spanVitoria = document.getElementById("spanVitoria");
  const divescolherMapa1 = document.getElementById('divescolherMapa1');
  const divescolherMapa2 = document.getElementById('divescolherMapa2');
  const divescolherMapa3 = document.getElementById('divescolherMapa3');
  const divescolherMapa4 = document.getElementById('divescolherMapa4');
  const divescolherMapa5 = document.getElementById('divescolherMapa5');
  const divescolherMapa6 = document.getElementById('divescolherMapa6');
  const divescolherMapa7 = document.getElementById('divescolherMapa7');
  const divescolherMapa8 = document.getElementById('divescolherMapa8');
  return {
    imgvitoria: imgvitoria, 
    divWinVitoria: divWinVitoria,
    spanVitoria: spanVitoria,
    divEscolherMapa: [0, divescolherMapa1, divescolherMapa2, divescolherMapa3, divescolherMapa4, divescolherMapa5, divescolherMapa6, divescolherMapa7, divescolherMapa8],
    fazesLiberadas: [true, true, false, false, false, false, false, false, false],
    fazeAtual: 4,
    imgVitoria: 1,
    JogandoAtual: function (num) {
      this.fazeAtual = num;
    },
    vitoria: function () {
      alert("PARABENS! GANHOU a partida!"+ this.fazeAtual);
      if (this.fazeAtual < 8) {
        this.fazesLiberadas[this.fazeAtual + 1] = true;
      }
      if (this.imgVitoria === 1) {
        this.imgVitoria = 2;
      } else {
        this.imgVitoria = 1;
      }
      if(this.fazesLiberadas[1] && this.fazesLiberadas[2] && this.fazesLiberadas[3] && this.fazesLiberadas[4] && this.fazesLiberadas[5] && this.fazesLiberadas[6] && this.fazesLiberadas[7] && this.fazesLiberadas[8]){
        alert("PARABENS! VOCÊ LIBEROU TODOS OS MAPAS! Volte e jogue novamente. Boa diversão!");
        this.spanVitoria.textContent = "PARABENS! VOCÊ LIBEROU TODOS OS MAPAS! Volte e jogue novamente. Boa diversão!";
      }
      console.warn("img/vitoria_rei_azul_"+this.imgVitoria+".jpg");
      this.imgvitoria.src = "img/vitoria_rei_azul_"+this.imgVitoria+".jpg";
      this.atualizaWinMapas();
      this.divWinVitoria.style.visibility = 'visible';
      //this.divWinVitoria.style.display = 'block';
    },
    atualizaWinMapas: function () {
      for (let i = 1; i < this.fazesLiberadas.length; i++) {
        if (this.fazesLiberadas[i]) {
          this.divEscolherMapa[i].style.display = 'block';
        } else {
          this.divEscolherMapa[i].style.display = 'none'
        }
      }


    }
  }
}

export { criaMetricas };