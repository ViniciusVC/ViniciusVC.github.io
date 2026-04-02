function initEquipes() {

	var equipes = [{},
	{ totaldominios: 0, cor: "#1100ff", nomecor: "azul", listaDominios: [], imgrei: "img/rei_1_azul.jpg", ativo: true },
	{ totaldominios: 0, cor: "#ff0000", nomecor: "vermelho", listaDominios: [], imgrei: "img/rei_2_vermelho.jpg", ativo: true },
	{ totaldominios: 0, cor: "#009a00", nomecor: "verde", listaDominios: [], imgrei: "img/rei_3_verde.jpg", ativo: true },
	{ totaldominios: 0, cor: "#fff400", nomecor: "amarelo", listaDominios: [], imgrei: "img/rei_4_amarelo.jpg", ativo: true },
	{ totaldominios: 0, cor: "#ff00e1", nomecor: "roza", listaDominios: [], imgrei: "img/rei_5_roza.jpg", ativo: true },
	{ totaldominios: 0, cor: "#00afff", nomecor: "azul claro", listaDominios: [], imgrei: "img/rei_6_azul_claro.jpg", ativo: true }]


	return {
		dados: equipes,
		equipeTrocaDominio: function (jogadorPerdeuDominio, jogadorGanhouDominio, tempL, tempC, mundoAtual) {
			let retorno = {mensagem: "Falha", id: 0, nomecor: "", totaldominios: 0};
			let itemExcluir = 0;

			// identificar item da lista de dominios a ser excluido:
			for (let i in this.dados[jogadorPerdeuDominio].listaDominios) {
				if (tempL === this.dados[jogadorPerdeuDominio].listaDominios[i].l && tempC === this.dados[jogadorPerdeuDominio].listaDominios[i].c) {
					itemExcluir = i;
				}
			}

			// Retirar dominio a lista de equipes do jogador que perdeu territorio.
			console.log("Retirar dominio(l" + tempL + ",c" + tempC + ") a lista do jogador " + jogadorPerdeuDominio + ". totaldominios:" + this.dados[jogadorPerdeuDominio].totaldominios + ".")
			this.dados[jogadorPerdeuDominio].totaldominios = this.dados[jogadorPerdeuDominio].totaldominios - 1
			this.dados[jogadorPerdeuDominio].listaDominios.splice(itemExcluir, 1);

			// Incluir novo dominio a lista de equipes do atual jogador.
			console.log("incluindo novo dominio(l" + tempL + ",c" + tempC + ") a lista do jogador " + jogadorGanhouDominio + ". totaldominios:" + this.dados[jogadorGanhouDominio].totaldominios + ".")
			this.dados[jogadorGanhouDominio].listaDominios.push({ l: tempL, c: tempC });
			this.dados[jogadorGanhouDominio].totaldominios = this.dados[jogadorGanhouDominio].totaldominios + 1

			if (this.dados[jogadorPerdeuDominio].ativo & this.dados[jogadorPerdeuDominio].totaldominios < 4) {
				
				alert("Jogador [" + jogadorPerdeuDominio + "] " + this.dados[jogadorPerdeuDominio].nomecor + " ELIMINADO!");
				console.log("Jogador [" + jogadorPerdeuDominio + "] " + this.dados[jogadorPerdeuDominio].nomecor + " ELIMINADO!");
				this.dados[jogadorPerdeuDominio].ativo = false
				retorno = {mensagem: "Eliminado", id: jogadorPerdeuDominio, nomecor: this.dados[1].nomecor, totaldominios: this.dados[jogadorGanhouDominio].totaldominios};
				this.limparPessasJogador(jogadorPerdeuDominio, mundoAtual);
			}

			if (this.dados[jogadorGanhouDominio].totaldominios > 55) {
				if (jogadorGanhouDominio === 1) {
					console.log("Jogador [" + jogadorGanhouDominio + "] " + this.dados[1].nomecor + " GANHOU!")
					retorno = {mensagem: "Ganhou", id: 1, nomecor: this.dados[1].nomecor, totaldominios: this.dados[jogadorGanhouDominio].totaldominios};
				} else {
					console.log("Jogador [" + jogadorGanhouDominio + "] " + this.dados[jogadorPerdeuDominio].nomecor + " GANHOU!")
					retorno ={mensagem: "Perdeu", id: jogadorGanhouDominio, nomecor: this.dados[jogadorPerdeuDominio].nomecor, totaldominios: this.dados[jogadorGanhouDominio].totaldominios};
				}
			}
			return retorno;

		},
		InitCargaEquipe2: function(JogadorAtual, lin, col){
			// Calcular dominios de todos os jogadores/equipes.
			if(JogadorAtual.totaldominios<1){
				// Isto é uma gambiarra para eliminar o primeiro item que não sei porque esta aparecendo.
				JogadorAtual.totaldominios = 1;
				JogadorAtual.listaDominios[0] = ({ l: lin, c: col });
			}else{
				JogadorAtual.totaldominios = JogadorAtual.totaldominios + 1;
				JogadorAtual.listaDominios.push({ l: lin, c: col });
			}
			return JogadorAtual;
		},
		InitCargaEquipe: function(idJogador, lin, col) {
			// Apagar depois
			if (this.dados[idJogador].totaldominios < 1) {
				// Isto é uma gambiarra para eliminar o primeiro item que não sei porque esta aparecendo.
				this.dados[idJogador].totaldominios = 1;
				this.dados[idJogador].listaDominios[0] = ({ l: lin, c: col });
			} else {
				this.dados[idJogador].totaldominios = this.dados[idJogador].totaldominios + 1;
				this.dados[idJogador].listaDominios.push({ l: lin, c: col });
			}
		},
		mostraTropasEquipe: function(idJogador) {
			console.log("### mostraTropasEquipe(" + idJogador + ")");
			for (let i in this.dados[idJogador].listaDominios) {
				mundoAtual[this.dados[idJogador].listaDominios[i].l][this.dados[idJogador].listaDominios[i].c].dominio.draw();
			}
		},
		limparPessasJogador: function (idJogador, mundoAtual) {
			let i = 0;
			for (let i in this.dados[idJogador].listaDominios) {
				mundoAtual[this.dados[idJogador].listaDominios[i].l][this.dados[idJogador].listaDominios[i].c].tropas.num = 0;
				mundoAtual[this.dados[idJogador].listaDominios[i].l][this.dados[idJogador].listaDominios[i].c].construcao.num = 0;
			}
			return mundoAtual;
		}

	}

}

export { initEquipes };
