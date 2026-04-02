import { getFaze } from './fases.js';
import { initEquipes } from './equipes.js';

function initMundoAtual(indexMapa, ctx, listImgs){
	console.log("initMundoAtual("+indexMapa+")");
	var mundoTemp = [
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	  [ {},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
	]

  const faseTemp = getFaze(indexMapa);
  const colTotal = mundoTemp[0].length; // 17 - Número de colunas no mapa
  const linTotal = mundoTemp.length; // 9 - Número de linhas no mapa
  const equipes = initEquipes();

	var LinhaImpar = false
	for (let col = 0; col < colTotal; col++) {
	
		if (LinhaImpar) LinhaImpar = false;
		else LinhaImpar = true;
	
		for (let lin = 0; lin < linTotal; lin++) {

			// Calcular dominios de todos os jogadores/equipes.
			if (faseTemp.dominio[lin][col] !== 0) {
				equipes.dados[faseTemp.dominio[lin][col]] = InitCargaEquipe(equipes.dados[faseTemp.dominio[lin][col]], lin, col)
			}

			const x = col * 46;
			let y = 10 + lin * 60;
			if (LinhaImpar) {
				y = y + 60 / 2;
			}

			mundoTemp[lin][col].x = x;
			mundoTemp[lin][col].y = y;
			mundoTemp[lin][col].impar= LinhaImpar;
			mundoTemp[lin][col].terreno = initTerreno(faseTemp.terreno[lin][col], x, y, listImgs, ctx);
			mundoTemp[lin][col].cenografia = initCenografia(faseTemp.cenografia[lin][col], x, y, listImgs, ctx);
			mundoTemp[lin][col].dominio = initDominio(faseTemp.dominio[lin][col], x, y, listImgs, ctx);
			mundoTemp[lin][col].construcao = initConstrucao(faseTemp.construcao[lin][col], x, y, listImgs, ctx);
			mundoTemp[lin][col].tropas = initTropa(faseTemp.tropas[lin][col], x, y, listImgs, ctx);
			mundoTemp[lin][col].cursor = initCursor(x, y, listImgs.cursorImage, ctx);
			mundoTemp[lin][col].moverparaterritorio = function(jogadorID, jogadorTropas){
				console.log("moverparaterritorio("+jogadorTropas+") Tropas do jogador")

				if ((this.terreno.num == 6 || this.terreno.num == 5 || this.terreno.num == 0)){
					console.log("(Agua ou lava) Nao pode mover para este ponto do mapa.")
					return "Nao mover";

				}else if(this.dominio.num === jogadorID){
					if(this.tropas.num==0){
						console.log("Andando por seu territorio.");
						this.tropas.num = jogadorTropas;
						this.cenografia.num = 0;
						this.tropas.draw();
						return "Mover";
					}else{
						console.log("Seu territorio ja esta ocupado.");
						return "Nao mover";
					}				

				}else{
					if(this.construcao.num + this.tropas.num < jogadorTropas){
						console.log("Dominou um novo territorio.");
						this.construcao.num = 0; // Derrrubou predio.
						this.dominio.num = jogadorID;
						this.tropas.num = jogadorTropas;
						this.tropas.draw();
						return "Tomar terreno";
					}else{
                        if (this.tropas.num > 0) {
                            this.tropas.num = this.tropas.num - jogadorTropas;
                            if (this.tropas.num <= 0) {
                                this.tropas.num = 1;
                            }                           
                        } else {
                           this.construcao.num = this.construcao.num - jogadorTropas;
                            if (this.construcao.num <= 0) {
                                this.construcao.num = 1;
                            }
                        }
						console.log("Perdeu a batalha");
						return "Perdeu batalha";
					}				
				}
			};
		}
	}

	return {
        mundoTemp:mundoTemp, 
        equipes:equipes
    };
}

function InitCargaEquipe(JogadorAtual, lin, col){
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
}

function initCursor(x, y, imagemTemp, ctx){
	return {
	  x:x,
	  y:y,
      ctx: ctx,
	  draw: function() {
		this.ctx.drawImage(imagemTemp, this.x, this.y, 60, 60);
	  }
	}
  }

  

  function initTerreno(tempNum, x, y, listImgs, ctx){
    let imgs;
    if (tempNum == 1) {
        imgs = [listImgs.terreno01];
	} else if (tempNum == 2) {
        imgs = [listImgs.terreno02];
	} else if (tempNum == 3) {
        imgs = [listImgs.terreno03];
    } else if (tempNum== 4) {
        imgs = [listImgs.terreno04];
    } else if (tempNum == 5) {
        imgs = [listImgs.terreno05];
    } else if (tempNum == 6) {
        imgs = [listImgs.terreno06, listImgs.terreno06b];
    }
	return {
	  num: tempNum,
	  width: 60,
	  x:x,
	  y:y,
	  frame:0,
      ctx: ctx,
      img: imgs, 
	  draw: function() {
		if (this.num == 1 || this.num == 2 || this.num == 3 || this.num == 4 || this.num == 5) {
		  this.ctx.drawImage(this.img[0], this.x, this.y, this.width, this.width);
		} else if (this.num == 6) {
		  if(this.frame==0)	{
			this.frame=1;
			this.ctx.drawImage(this.img[0], this.x, this.y, this.width, this.width);
		  }else{
			this.frame=0;
			this.ctx.drawImage(this.img[1], this.x, this.y, this.width, this.width);
		  }
		}
	  }
	}
  }


  function initCenografia(tempNum, x, y, listImgs, ctx){
	return {
	  num: tempNum,
	  width: 40,
	  x:x+10,
	  y:y-15,
	  frame:0,
      ctx: ctx,
	  draw: function() {
		if (this.num == 1) {
		  this.ctx.drawImage(listImgs.cenario001, this.x, this.y, this.width, this.width);
		} else if (this.num == 2) {
		  this.ctx.drawImage(listImgs.cenario002, this.x, this.y, this.width, this.width);
		} else if (this.num == 3) {
		  this.ctx.drawImage(listImgs.cenario003, this.x, this.y, this.width, this.width);
		} else if (this.num == 4) {
		  this.ctx.drawImage(listImgs.cenario004, this.x, this.y, this.width, this.width);
		} else if (this.num == 5) {
		  this.ctx.drawImage(listImgs.cenario005, this.x, this.y, this.width, this.width);
		} else if (this.num == 6) {
		  this.ctx.drawImage(listImgs.cenario006, this.x-20, this.y, 80, 80);
		} else {
		  // Nao existe cenografia.
		}
	  }
	}
  }

  function initDominio(tempNum, x, y, listImgs, ctx){
	return {
	  num: tempNum,
	  width: 60,
	  x:x,
	  y:y,
	  frame:0,
      ctx: ctx,
	  draw: function() {
		if (this.num == 1) {
		  this.ctx.drawImage(listImgs.dominioA, this.x, this.y, this.width, this.width);
		} else if (this.num == 2) {
		  this.ctx.drawImage(listImgs.dominioB, this.x, this.y, this.width, this.width);
		} else if (this.num == 3) {
		  this.ctx.drawImage(listImgs.dominioC, this.x, this.y, this.width, this.width);
		} else if (this.num == 4) {
		  this.ctx.drawImage(listImgs.dominioD, this.x, this.y, this.width, this.width);
		} else if (this.num == 5) {
		  this.ctx.drawImage(listImgs.dominioE, this.x, this.y, this.width, this.width);
		} else if (this.num == 6) {
		  this.ctx.drawImage(listImgs.dominioF, this.x, this.y, this.width, this.width);
		}
	  },
	  drawBandeira: function() {
		if(this.frame==0)	{
		  this.frame=2;
		}else{
		  this.frame=0;
		}
		if (this.num == 1) {
		  this.ctx.drawImage(listImgs.bandeiraA, this.x + 18, this.y + 15, 15+this.frame, 30);
		} else if (this.num == 2) {
		  this.ctx.drawImage(listImgs.bandeiraB, this.x + 18, this.y + 15, 15+this.frame, 30);
		} else if (this.num == 3) {
		  this.ctx.drawImage(listImgs.bandeiraC, this.x + 18, this.y + 15, 15+this.frame, 30);
		} else if (this.num == 4) {
		  this.ctx.drawImage(listImgs.bandeiraD, this.x + 18, this.y + 15, 15+this.frame, 30);
		} else if (this.num == 5) {
		  this.ctx.drawImage(listImgs.bandeiraE, this.x + 18, this.y + 15, 15+this.frame, 30);
		} else if (this.num == 6) {
		  this.ctx.drawImage(listImgs.bandeiraF, this.x + 18, this.y + 15, 15+this.frame, 30);
		} else {
		  this.ctx.drawImage(listImgs.bandeiraSombra, this.x + 18, this.y + 15, 15+this.frame, 30);
		}
	  }
	}
  }
   
  function initConstrucao(tempNum, x, y, listImgs, ctx){
	return {
	  num: tempNum,
	  width: 55,
	  x:x,
	  y:y,
      ctx: ctx,
	  draw: function() {
		if (this.num===1) {
			this.ctx.drawImage(listImgs.casebre, this.x, this.y - 15, this.width, this.width);
		}else if (this.num===2) {
			this.ctx.drawImage(listImgs.estabulo, this.x, this.y - 15, this.width, this.width);
		}else if (this.num===3) {
			this.ctx.drawImage(listImgs.torre, this.x, this.y - 15, this.width, this.width);
		}else if (this.num===4) {
			this.ctx.drawImage(listImgs.castelo, this.x, this.y - 15, this.width, this.width);
		}

	  },
	  criarCastelo: function() {
		if (this.num===0) {
			//alert('Criar cazinha.');
			this.num = 1;
			this.ctx.drawImage(listImgs.casebre, this.x, this.y - 15, this.width, this.width);
		}else if (this.num===1) {
			//alert('Criar fazenda.');
			this.num=2;
			this.ctx.drawImage(listImgs.estabulo, this.x, this.y - 15, this.width, this.width);
		}else if (this.num===2) {
			//alert('Criar torre.');
			this.num=3;
			this.ctx.drawImage(listImgs.torre, this.x, this.y - 15, this.width, this.width);
		}else if (this.num===3) {
			//alert('Criar castelo.');
			this.num=4;
			this.ctx.drawImage(listImgs.castelo, this.x, this.y - 15, this.width, this.width);
		}
	  }
	}
  }
  
  function initTropa(tempNum, x, y, listImgs, ctx){
	return {
	  num: tempNum,
	  width: 20,
	  x:x,
	  y:y,
	  frame:0,
      ctx: ctx,
	  draw: function() {
		
		if (this.num == 1) {
		    this.ctx.drawImage(listImgs.campones, this.x + 20, this.y + 17, 20, 30);
		} else if (this.num === 2) {
            this.ctx.drawImage(listImgs.espadachin, this.x + 20, this.y + 17, 20, 30);
        } else if (this.num === 3) {
		    this.ctx.drawImage(listImgs.campones, this.x + 5, this.y + 15, 20, 30);
		    this.ctx.drawImage(listImgs.espadachin, this.x + 30, this.y + 15, 20, 30);
		} else if (this.num === 4) {
		    this.ctx.drawImage(listImgs.espadachin, this.x + 5, this.y + 15, 20, 30);
		    this.ctx.drawImage(listImgs.espadachin, this.x + 30, this.y + 15, 20, 30);
        } else if (this.num === 5) {
		    this.ctx.drawImage(listImgs.espadachin, this.x + 5, this.y + 15, 20, 30);
		    this.ctx.drawImage(listImgs.campones, this.x + 18, this.y + 25, 20, 30);
		    this.ctx.drawImage(listImgs.espadachin, this.x + 30, this.y + 15, 20, 30);
		} else if (this.num === 6) {
		    this.ctx.drawImage(listImgs.espadachin, this.x + 5, this.y + 15, 20, 30);
		    this.ctx.drawImage(listImgs.espadachin, this.x + 18, this.y + 25, 20, 30);
		    this.ctx.drawImage(listImgs.espadachin, this.x + 30, this.y + 15, 20, 30);
		} else if (this.num === 7) {
            this.ctx.drawImage(listImgs.espadachin, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 18, this.y + 25, 20, 30);
			this.ctx.drawImage(listImgs.espadachin, this.x + 30, this.y + 15, 20, 30);
		} else if (this.num === 8) {
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.espadachin, this.x + 18, this.y + 25, 20, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 30, this.y + 15, 20, 30);
		} else if (this.num === 9) {
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 18, this.y + 25, 20, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 30, this.y + 15, 20, 30);
	  	}else if (this.num === 10) {
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 18, this.y + 25, 20, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 30, this.y + 15, 20, 30);
	  	}else if (this.num === 11) {
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 18, this.y + 25, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 30, this.y + 15, 20, 30);
	  	}else if (this.num === 12) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 10, this.y + 25, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.campones, this.x + 29, this.y + 25, 20, 30);
	  	}else if (this.num === 13) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 10, this.y + 25, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.espadachin, this.x + 29, this.y + 25, 20, 30);
	  	}else if (this.num === 14) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 10, this.y + 25, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 29, this.y + 28, 20, 30);
	  	}else if (this.num === 15) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 5, this.y + 28, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.catapulta, this.x + 29, this.y + 28, 25, 30);
	  	}else if (this.num === 16) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 5, this.y + 28, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.catapulta, this.x + 29, this.y + 28, 25, 30);
            this.ctx.drawImage(listImgs.campones, this.x + 20, this.y + 17, 20, 30);
	  	}else if (this.num === 17) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 5, this.y + 28, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.catapulta, this.x + 29, this.y + 28, 25, 30);
            this.ctx.drawImage(listImgs.espadachin, this.x + 20, this.y + 17, 20, 30);
	  	}else if (this.num === 18) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 5, this.y + 28, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.catapulta, this.x + 29, this.y + 28, 25, 30);
            this.ctx.drawImage(listImgs.espadachin, this.x + 20, this.y + 17, 20, 30);
            this.ctx.drawImage(listImgs.campones, this.x + 20, this.y + 31, 20, 30);
	  	}else if (this.num === 19) {
            this.ctx.drawImage(listImgs.cavaleiro, this.x + 5, this.y + 15, 20, 30);
			this.ctx.drawImage(listImgs.catapulta, this.x + 5, this.y + 28, 25, 30);
			this.ctx.drawImage(listImgs.cavaleiro, this.x + 34, this.y + 15, 20, 30);
            this.ctx.drawImage(listImgs.catapulta, this.x + 29, this.y + 28, 25, 30);
            this.ctx.drawImage(listImgs.espadachin, this.x + 20, this.y + 17, 20, 30);
            this.ctx.drawImage(listImgs.espadachin, this.x + 20, this.y + 31, 20, 30);
	  	}
	  },
	  criarUnidde: function() {
		if (this.num == 0) {
		  //alert('Criar unidde.');
		  this.num = 1;
		  //listImgs.campones
		  //listImgs.espadachin
		  //listImgs.cavaleiro
		  this.ctx.drawImage(listImgs.campones, this.x + 20, this.y + 17, 20, 30);
		}
	  },
	  aumentarTropa: function() {
		if (this.num < 10) {
			this.num = this.num+1;
		}
		this.draw();
	  },
	}
  }

export { initMundoAtual};