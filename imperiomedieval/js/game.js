//import { criaPorta } from './js/bot.js';
import { criaUI } from './ui.js';
import { criaMetricas } from './metricas.js';
import { initMundoAtual } from './mundo_atual.js';
import { initRandomNumber } from './random.js';
import { carregarImagens } from './imgs.js';
import { initSons } from './sons.js';


const interfacevvc = criaUI();
var mundo = 0;
var mundoAtual = []
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const colTotal = 17; // Número de colunas no mapa
const linTotal = 9; // Número de linhas no mapa
var cursor = { x: 10, y: 5, c: 0, l: 0 };
var listImgs = {};
var moveTropasShow = { c: 0, l: 0, x: 0, y: 0, Ativo: false };
var turnoatual = 0;
var turnoJogadas = 3;
var randomNumber;
var limiteTentBot = 10;

var observeIniciarTurno = false;
var obserPlaytBot = false;
var timeGame;
var pause;
var equipes;
const sons = initSons();
const metricas = criaMetricas();


/*========================================
ui
===========================================*/
function ActionPause() {
  if (pause) {
    pause = false;
    document.getElementById('divWinPause').style.visibility = 'hidden';
    interfacevvc.atualiza(turnoatual, pause, mundoAtual[cursor.y][cursor.x].construcao.num, mundoAtual[cursor.y][cursor.x].tropas.num, mundoAtual[cursor.y][cursor.x].dominio.num, moveTropasShow.Ativo, cursor.y, cursor.x);
    updateGame();
    //winClose('pause'); // esconder menu de pause
  } else {
    pause = true;
    interfacevvc.atualiza(turnoatual, pause, 0, 0, 0, false, cursor.y, cursor.x);
    document.getElementById('divWinPause').style.visibility = 'visible';
    document.getElementById('spanTeritorio1').textContent = equipes.dados[1].totaldominios;
    document.getElementById('spanTeritorio2').textContent = equipes.dados[2].totaldominios;
    document.getElementById('spanTeritorio3').textContent = equipes.dados[3].totaldominios;
    document.getElementById('spanTeritorio4').textContent = equipes.dados[4].totaldominios;
    document.getElementById('spanTeritorio5').textContent = equipes.dados[5].totaldominios;
    document.getElementById('spanTeritorio6').textContent = equipes.dados[6].totaldominios;
    //interfacevvc.winOpen("divWinPause");
  }
}



/* ========================================
 Bot
===========================================*/

async function playBot() {
	limiteTentBot = limiteTentBot-1;
	console.log("Jogador: "+turnoatual+"-"+equipes.dados[turnoatual].cor);
	
	
	if(limiteTentBot<=0)
	{
		console.log("O jogador "+turnoatual+", limite de jogadas.");
		limiteTentBot=10;
		turnoJogadas=3;
		observeIniciarTurno = true; // iniciarTurno();
	}else{
		console.log("O jogador "+turnoatual+".jogada:"+turnoJogadas+" e limite de "+limiteTentBot+" tentativas.");
		//await sleep(1000); // Pausa por 1000 ms (1 segundos)
		
		let tempRandom = randomNumber.usarRandom();
		console.log("tempRandom="+tempRandom+" totaldominios="+equipes.dados[turnoatual].totaldominios);
		//console.log(equipes.dados[turnoatual].listaDominios);
		//console.log(equipes.dados[turnoatual].listaDominios[tempRandom]);
	
		if (tempRandom >= equipes.dados[turnoatual].totaldominios) {
			console.log("correcao de tempRandom");
			tempRandom = tempRandom - equipes.dados[turnoatual].totaldominios;
		}
		if (tempRandom >= equipes.dados[turnoatual].totaldominios) {
			console.log("correcao de tempRandom");
			tempRandom = equipes.dados[turnoatual].totaldominios-1;
		}
		if (tempRandom < 0) {
			console.log("correcao de tempRandom=0");
			tempRandom = 0;
		}

		escolheAleatoro(equipes.dados[turnoatual].listaDominios[tempRandom].l, equipes.dados[turnoatual].listaDominios[tempRandom].c)
	}
}


function escolheAleatoro(lin, col) {
	
	let tempRandom = randomNumber.usarRandom();

	if(mundoAtual[lin][col].dominio.num !== turnoatual){
		console.log("erro dominio!["+turnoatual+"]");
		console.log("BOT"+turnoatual+","+turnoJogadas+"---> NÃO ACHOU!");
		playBot();
	}else{

		console.log("BOT["+turnoatual+"]:jogada:"+turnoJogadas+"--->  ["+lin+"]["+col+"]");

		// 0-16 colunas
		// 0-8 linhas
		// [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
		// [0,1,2,3,4,5,6,7,8]

		// jogadores:[1,2,3,4,5,6]
		// Opções:[1ou2=mover,3=criartropa,4=evoluir,5&&6=criarpredio]
		// Movimentos possiveis:[1,2,3,4,5,6]
		
		console.log("BOT" + turnoatual + "," + turnoJogadas + "[" + lin + "][" + col + "]");
		destinoCursor(col, lin);
		//drawMap()

		if (mundoAtual[lin][col].tropas.num < 8 && tempRandom < 5) {
			console.log("BOT" + turnoatual + "," + turnoJogadas + "--->  evoluir Tropas.");
			aumentarTropa()
		} else if (mundoAtual[lin][col].tropas.num !== 0) {
			console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover");
			switch (tempRandom) {
				case 1:
				case 7:
				case 13:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(cimaesquerda)");
					preparaMoverAtacar();
					moveCursor(-1, -1);
					moverTropas();
					break;
				case 2:
				case 8:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(cima)");
					preparaMoverAtacar();
					moveCursor(0, -1);
					moverTropas();
					break;
				case 3:
				case 9:
				case 14:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(cimaDireita)");
					preparaMoverAtacar();
					moveCursor(1, -1);
					moverTropas();
					break;
				case 4:
				case 10:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(baixoEsquerda)");
					preparaMoverAtacar();
					moveCursor(-1, 0);
					moverTropas();
					break;
        case 15:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(baixoEsquerda)");
					preparaMoverAtacar();
					moveCursor(-1, 1);
					moverTropas();
					break;
				case 5:
				case 11:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(baixo)");
					preparaMoverAtacar();
					moveCursor(0, 1)
					moverTropas();
					break;
				case 6:
				case 12:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(baixoDireita)");
					preparaMoverAtacar();
					moveCursor(1, 0)
					moverTropas();
					break;
        case 16:
					console.log("BOT" + turnoatual + "," + turnoJogadas + "---> mover(baixoDireita)");
					preparaMoverAtacar();
					moveCursor(1, 1)
					moverTropas();
					break;
				default:
					console.log("ERRO no switch - BOT[" + turnoatual + "],tempRandom=" + tempRandom);
					playBot(); //obserPlaytBot = true;
			}
		} else if (mundoAtual[lin][col].construcao.num<4  && tempRandom < 5) {
			console.log("BOT" + turnoatual + "," + turnoJogadas + "--->criar Construcao.");
			criarCastelo();
		} else {
			console.log("BOT" + turnoatual + "," + turnoJogadas + "--->criar tropa.");
			criarUnidde();
		}

		console.log("BOT["+turnoatual+"]:Encerrando um jogada.");
	}

}


/* ========================================
 Principal
===========================================*/



// _______________________________________________________________
function updateGame() {
  //console.log("updateGame() pause="+pause+" timeGame="+timeGame);
  if(timeGame<0){
    timeGame=100;
  }else{
    timeGame--
  }
  

  for (let col = 0; col < colTotal; col++) {
    for (let lin = 0; lin < linTotal; lin++) {
      const isCursor = cursor.x === col && cursor.y === lin;
      mundoAtual[lin][col].terreno.draw();
      mundoAtual[lin][col].dominio.draw();
      mundoAtual[lin][col].cenografia.draw();
    }
  }

  ctx.drawImage(listImgs.mascara, 0, 0, 800, 590);

  if(moveTropasShow.Ativo){
    // Desenhar possibilidades de movimentacao da tropa.
    drawShowMove(moveTropasShow.l,  moveTropasShow.c);
  }

  for (let col = 0; col < colTotal; col++) {
    for (let lin = 0; lin < linTotal; lin++) {
      //const x = col * 46;
      //let y = 10 + lin * hexagonosTamanho;

      if (cursor.x === col && cursor.y === lin) {
      // Desenhar cursor
        mundoAtual[lin][col].cursor.draw();
      }
      mundoAtual[lin][col].construcao.draw();
      mundoAtual[lin][col].tropas.draw();
      if (mundoAtual[lin][col].tropas.num !== 0) {
        mundoAtual[lin][col].dominio.drawBandeira();
      } 
    }
  }

  if (observeIniciarTurno){
    iniciarTurno();
  }

  drawTurno();

  if(obserPlaytBot){
    obserPlaytBot=false;
    playBot();
  }

  if(pause==false){
    //console.log("Play");
    setTimeout(() => updateGame(), 500)
  }

}
// _______________________________________________________________


function criarCastelo() {
  if (mundoAtual[cursor.y][cursor.x].dominio.num === turnoatual) {
    sons.play("./sons/corneta.mp3");
    mundoAtual[cursor.y][cursor.x].cenografia.num=0;
    mundoAtual[cursor.y][cursor.x].construcao.criarCastelo();
    subtraiJogada();
  } else {
    console.log("ERRO : Construção fora do dominio.");
  }
}


function criarUnidde() {
  if (mundoAtual[cursor.y][cursor.x].dominio.num === turnoatual) {
    sons.play("./sons/ferro.mp3");
    mundoAtual[cursor.y][cursor.x].tropas.criarUnidde();
    interfacevvc.atualiza(turnoatual, pause, mundoAtual[cursor.y][cursor.x].construcao.num, mundoAtual[cursor.y][cursor.x].tropas.num, mundoAtual[cursor.y][cursor.x].dominio.num, moveTropasShow.Ativo, cursor.y, cursor.x);
    subtraiJogada();
  } else {
    console.log("ERRO : Criando tropas no dominio errado.");
  }
}


function aumentarTropa() {
  if (mundoAtual[cursor.y][cursor.x].dominio.num === turnoatual) {
    sons.play("./sons/lord.mp3");
    mundoAtual[cursor.y][cursor.x].tropas.aumentarTropa();
    subtraiJogada();
  } else {
    console.log("ERRO : Aumentando tropas no dominio errado.");
  }
}



function iniciarTurno() {

  observeIniciarTurno = false;
  turnoJogadas=3;
   
  let Repete = true;
  while(Repete)
  {
    turnoatual++;
    console.log("**turnoatual** -->"+turnoatual);
    if (turnoatual > 6) {
      Repete=false;
      turnoatual=1;
    }else if (equipes.dados[turnoatual].ativo) {
      Repete=false;
    }
  }

  console.log("Proximo turno "+turnoatual+". jogadas:"+turnoJogadas)
  
  if (turnoatual !== 1) {
    // Proximo a jogar é o Bot.
    limiteTentBot=10;
    obserPlaytBot=true; //playBot();
  }
}


function subtraiJogada() {
  turnoJogadas--;
  console.log("| Subtraindo jogada:"+turnoJogadas)
  
  if (turnoJogadas < 1) {
    console.log("| Iniciar outro turno:"+turnoJogadas)
    turnoJogadas = 3;
    observeIniciarTurno = true; // iniciarTurno();
  }else if (turnoatual !== 1) {
    console.log("| Bot jogando ["+turnoJogadas+"]");
    // Bot jogando.
    obserPlaytBot=true; //playBot();
  }
}



function drawTurno() {
  var tempTurno
  if (turnoatual == 1) {
    tempTurno = listImgs.bandeiraA;
  } else if (turnoatual == 2) {
    tempTurno = listImgs.bandeiraB;
  } else if (turnoatual == 3) {
    tempTurno = listImgs.bandeiraC;
  } else if (turnoatual == 4) {
    tempTurno = listImgs.bandeiraD;
  } else if (turnoatual == 5) {
    tempTurno = listImgs.bandeiraE;
  } else if (turnoatual == 6) {
    tempTurno = listImgs.bandeiraF;
  }
  ctx.drawImage(listImgs.bandeiraSombra, 20, 5, 15, 30);
  ctx.drawImage(listImgs.bandeiraSombra, 35, 5, 15, 30);
  if (turnoJogadas > 0) { ctx.drawImage(tempTurno, 5, 5, 15, 30) };
  if (turnoJogadas > 1) { ctx.drawImage(tempTurno, 20, 5, 15, 30) };
  if (turnoJogadas > 2) { ctx.drawImage(tempTurno, 35, 5, 15, 30) };
  document.getElementById('spanTurno').textContent = "Jogador "+equipes.dados[turnoatual].nomecor + ". Jogadas:" + turnoJogadas + ".";

  const imgFotoRei = document.getElementById('imgFotoRei');
  const spanFotoRei = document.getElementById('spanFotoRei');
  const spanResume = document.getElementById('spanResume');
  imgFotoRei.style.borderColor = equipes.dados[turnoatual].cor;
  imgFotoRei.src = equipes.dados[turnoatual].imgrei;
  spanFotoRei.textContent = "Jogador " + turnoatual;
  spanResume.textContent = "Territorios:" + equipes.dados[turnoatual].totaldominios
}



// Move o cursor no mapa
function destinoCursor(newX, newY) {
  if (newX >= 0 && newX < colTotal && newY >= 0 && newY < linTotal) {
    mundoAtual[cursor.y][cursor.x].dominio.draw(); // Limpa possicao atual do cursor.
    cursor.x = newX;
    cursor.y = newY;
    mundoAtual[cursor.y][cursor.x].cursor.draw(); // marca nova posicao do cursor.
    interfacevvc.atualiza(turnoatual, pause, mundoAtual[newY][newX].construcao.num, mundoAtual[newY][newX].tropas.num, mundoAtual[newY][newX].dominio.num, moveTropasShow.Ativo, newY, newX);
  } else {
    console.log("LIMITE DE MAPA!");
  }
}


function drawShowMove(tempCursorL,tempCursorC) {

  const hexagonosTamanho = 60;
  const terrenoWidth = 60;
  
  // var moveTropasShow = {c:0,l:0,Ativo:false};
  if (moveTropasShow.Ativo) {

    //Esquerda cima
    let tempC = tempCursorC - 46;  //(col-1) * 46;
    let tempL = tempCursorL - hexagonosTamanho / 2; //(lin-1) * hexagonosTamanho + 10 + hexagonosTamanho/2;
    ctx.drawImage(listImgs.cursorImageDestino, tempC, tempL, terrenoWidth, terrenoWidth);

    // Cima
    tempC = tempCursorC; //(col) * 46
    tempL = tempCursorL - hexagonosTamanho; //(lin-1) * hexagonosTamanho + 10;
    ctx.drawImage(listImgs.cursorImageDestino, tempC, tempL, terrenoWidth, terrenoWidth);

    // Direita cima
    tempC = tempCursorC + 46 //(col+1) * 46
    tempL = tempCursorL - hexagonosTamanho / 2; //(lin-1) * hexagonosTamanho + 10;
    ctx.drawImage(listImgs.cursorImageDestino, tempC, tempL, terrenoWidth, terrenoWidth);

    //Esquera baixo
    tempC = tempCursorC - 46//(col-1) * 46
    tempL = tempCursorL + hexagonosTamanho / 2//(lin) * hexagonosTamanho + 10;
    ctx.drawImage(listImgs.cursorImageDestino, tempC, tempL, terrenoWidth, terrenoWidth);

    // Baixo
    tempC = tempCursorC;
    tempL = tempCursorL + hexagonosTamanho;
    ctx.drawImage(listImgs.cursorImageDestino, tempC, tempL, terrenoWidth, terrenoWidth);

    // Direita baixo
    tempC = tempCursorC + 46;
    tempL = tempCursorL + hexagonosTamanho / 2;
    ctx.drawImage(listImgs.cursorImageDestino, tempC, tempL, terrenoWidth, terrenoWidth);

  }
}


function aguarda(){
  console.log('...');
	//setTimeout(() => {
	//	console.log('...')
	//}, 4000)
}


// Move o cursor no mapa
function moveCursor(dx, dy) {
  const newX = cursor.x + dx;
  const newY = cursor.y + dy;
  destinoCursor(newX, newY)
}

function preparaMoverAtacar() {
  if(mundoAtual[cursor.y][cursor.x].dominio.num == turnoatual){
    // Territorio de origem das tropas
    moveTropasShow.x = cursor.x; 
    moveTropasShow.y = cursor.y;
    moveTropasShow.c = mundoAtual[cursor.y][cursor.x].cursor.x;
    moveTropasShow.l = mundoAtual[cursor.y][cursor.x].cursor.y;
    moveTropasShow.Ativo = true; 
    // Desenhar possibilidades de movimentacao da tropa.
    drawShowMove(mundoAtual[cursor.y][cursor.x].cursor.y, mundoAtual[cursor.y][cursor.x].cursor.x);
    destinoCursor(cursor.x, cursor.y) 
  }else{
    console.log("ERRO do bot: Tropas("+cursor.y+","+cursor.x+") nao sao do jogador("+turnoatual+")");
  }

}




function moverTropas() {
  // Clicou em um terreno.

  if (moveTropasShow.Ativo) {

    // Limite de movimento é relativo adepender se a casa é impar ou parent.
    let movimentoValido = false;

    //@@@@@@@@@@@@@@@
    if (cursor.y == moveTropasShow.y-1 && cursor.x == moveTropasShow.x){
        console.log(" ^ Movimento valido: Cima");  
        movimentoValido = true;
    }else if (cursor.y == moveTropasShow.y+1 && cursor.x == moveTropasShow.x){
        console.log(" v Movimento valido: Baixo");
        movimentoValido = true;
    } else if (cursor.y == moveTropasShow.y && cursor.x == moveTropasShow.x-1){
        console.log(" < Movimento valido: esquerda") // ok
        movimentoValido = true;
    }else if (cursor.y == moveTropasShow.y && cursor.x == moveTropasShow.x+1){
        console.log(" > Movimento valido: direita");
        movimentoValido = true;
    }else if(mundoAtual[cursor.y][cursor.x].impar){
      console.log("IMPAR");
      if (cursor.y == moveTropasShow.y-1 && cursor.x == moveTropasShow.x-1){
        console.log(" ^< Movimento valido: Cima esquerda"); // ok
        movimentoValido = true;
      }else if (cursor.y == moveTropasShow.y-1 && cursor.x == moveTropasShow.x+1){
        console.log(" ^> Movimento valido: Cima direita"); // ok
        movimentoValido = true;
      }
    }else if(!mundoAtual[cursor.y][cursor.x].impar){
      console.log("PAR");
      if (cursor.y == moveTropasShow.y+1 && cursor.x == moveTropasShow.x-1){
        console.log(" v< Movimento valido: Baixo esquerda") // ok
        movimentoValido = true;
      } else if (cursor.y == moveTropasShow.y+1 && cursor.x == moveTropasShow.x+1){
        console.log(" v> Movimento valido: Baixo direita");
        movimentoValido = true;
      }
    }
    

    if(movimentoValido){
      console.log("Movendo tropas de ["+moveTropasShow.y+","+moveTropasShow.x+"] para ["+cursor.y+","+cursor.x+"]");
    }else{
      if (turnoatual!==1){
        console.log("Chamar bot novamente.")
        obserPlaytBot=true; //playBot();
      }else{
        console.log("Não pode mover  de ["+moveTropasShow.y+","+moveTropasShow.x+"] para ["+cursor.y+","+cursor.x+"]");
        moveTropasShow.Ativo = false;
      }
      return false;
    }

    moveTropasShow.Ativo = false;
    
    let perdeu = mundoAtual[cursor.y][cursor.x].dominio.num;
    let ganhou = mundoAtual[moveTropasShow.y][moveTropasShow.x].dominio.num
    let nextAction = mundoAtual[cursor.y][cursor.x].moverparaterritorio(turnoatual, mundoAtual[moveTropasShow.y][moveTropasShow.x].tropas.num);
    console.log("- [ "+nextAction+" ] -")

    if(nextAction==="Mover"){ 
      sons.play("./sons/passos.mp3");
      mundoAtual[moveTropasShow.y][moveTropasShow.x].tropas.num = 0; // Limpar posicao anterior.
      interfacevvc.atualiza(turnoatual, pause, mundoAtual[cursor.y][cursor.x].construcao.num, mundoAtual[cursor.y][cursor.x].tropas.num, mundoAtual[cursor.y][cursor.x].dominio.num, moveTropasShow.Ativo, cursor.y, cursor.x);
      subtraiJogada();

    }else if(nextAction==="Tomar terreno"){
      sons.play("./sons/luta.mp3");

      mundoAtual[moveTropasShow.y][moveTropasShow.x].tropas.num = mundoAtual[moveTropasShow.y][moveTropasShow.x].tropas.num - 1
      let retorno = equipes.equipeTrocaDominio(perdeu, ganhou, cursor.y, cursor.x, mundoAtual);

      if(retorno.mensagem=="Ganhou"){
        sons.play("./sons/musica.mp3");
        metricas.vitoria();
        pause=true;
      }else if(retorno.mensagem=="Perdeu"){
        alert(console.log("Você perdeu. O jogador [" + retorno.id + "] " + retorno.nomecor + " GANHOU esta partida!"))
      }else if(retorno.mensagem=="Eliminado"){
        alert("Jogador [" + retorno.id + "] " + retorno.nomecor + " foi eliminado!");
      }else{
        console.log("Falha ao tomar terreno.");
      }
      mundoAtual[moveTropasShow.y][moveTropasShow.x].tropas.num = 0; // Limpar posicao anterior.
      interfacevvc.atualiza(turnoatual, pause, mundoAtual[cursor.y][cursor.x].construcao.num, mundoAtual[cursor.y][cursor.x].tropas.num, mundoAtual[cursor.y][cursor.x].dominio.num, moveTropasShow.Ativo, cursor.y, cursor.x);
      subtraiJogada();

    }else if(nextAction==="Perdeu batalha"){
      sons.play("./sons/luta.mp3");
      mundoAtual[moveTropasShow.y][moveTropasShow.x].tropas.num = 0; // Limpar posicao anterior.
      interfacevvc.atualiza(turnoatual, pause, mundoAtual[cursor.y][cursor.x].construcao.num, mundoAtual[cursor.y][cursor.x].tropas.num, mundoAtual[cursor.y][cursor.x].dominio.num, moveTropasShow.Ativo, cursor.y, cursor.x);
      subtraiJogada();

    }else if (turnoatual!==1){
      console.log("Chamar bot novamente.")
      obserPlaytBot=true; //playBot();
    }
    
  }
  return true;

}



// Controle do teclado
document.addEventListener('keydown', (event) => {
  console.log("=========>"+event.key);
  if (turnoatual == 1) {
    if (event.key == 'ArlinLeft' || event.key == 'a' || event.key == 'A') {
      moveCursor(-1, 0) ; // Para esquerda/baixo
    } else if (event.key == 'ArlinRight' || event.key == 'd' || event.key == 'D') {
      moveCursor(1, 0); // Para direita/baixo
    } else if (event.key == 'ArlinUp' || event.key == 'w' || event.key == 'W') {
      moveCursor(0, -1); // Para cima
    } else if (event.key == 'ArlinDown' || event.key == 's' || event.key == 'S') {
      moveCursor(0, 1); // Para baixo
    } else if (event.key == 'p' || event.key == 'P') {
      ActionPause();
    }
  }
});


canvas.addEventListener('click', function (event) {
  if (turnoatual == 1) {
    // Obtém as coordenadas do mouse em relação ao canvas
    const rect = canvas.getBoundingClientRect(); // Retângulo do canvas na tela
    const tempX = event.clientX - rect.left; // Coordenada X relativa ao canvas
    const tempY = event.clientY - rect.top; // Coordenada Y relativa ao canvas

    //mouseCordenadas.clicou=true;
    //mouseCordenadas.c=x;
    //mouseCordenadas.l=y;

    const col = parseInt(tempX / 46);
    let desloca = 0
    if (col % 2 === 0) desloca = -1;
    const lin = parseInt(tempY / 60) + desloca;

    destinoCursor(col, lin);
    moverTropas();

    spanCoordenadas.textContent = `X:${tempX},Y:${tempY}|${col},${lin}`;
  }
});






function initBotoes() {
  document.getElementById('escolherMenuInicial').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    //abreWinMapas();
    metricas.atualizaWinMapas();
    interfacevvc.winOpen('divWinMapas');
  });

  document.getElementById('escolherMapa1').addEventListener('click', () => playGame(1));
  document.getElementById('escolherMapa2').addEventListener('click', () => playGame(2));
  document.getElementById('escolherMapa3').addEventListener('click', () => playGame(3));
  document.getElementById('escolherMapa4').addEventListener('click', () => playGame(4));
  document.getElementById('escolherMapa5').addEventListener('click', () => playGame(5));
  document.getElementById('escolherMapa6').addEventListener('click', () => playGame(6));
  document.getElementById('escolherMapa7').addEventListener('click', () => playGame(7));
  document.getElementById('escolherMapa8').addEventListener('click', () => playGame(8));

  document.getElementById('voltarWinMapas').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    interfacevvc.winOpen('divMenuInicial');
  });
  document.getElementById('voltarWinPause').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    ActionPause();
  });
  document.getElementById('inicioWinVitoria').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    interfacevvc.winOpen('divMenuInicial');
  });
  document.getElementById('voltarWinHelp').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    interfacevvc.winOpen('divMenuInicial');
  });
  document.getElementById('voltarWinConfig').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    interfacevvc.winOpen('divMenuInicial');
  });

  document.getElementById('sobreMenuInicial').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    interfacevvc.winOpen('divWinHelp');
  });
  document.getElementById('escolherMenuConfig').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    interfacevvc.winOpen('divWinConfig');
  });
  document.getElementById('btAtivaSom').addEventListener('click', () => {
    sons.play("./sons/espada.mp3");
    sons.ativar();
  });
  document.getElementById('btCriarUnidade').addEventListener('click', () =>  criarUnidde());
  document.getElementById('btCriarCastelo').addEventListener('click', () => criarCastelo());
  document.getElementById('btAumentarTropa').addEventListener('click', () => aumentarTropa());
  document.getElementById('btMoverAtacar').addEventListener('click', () => preparaMoverAtacar());
  document.getElementById('btMover').addEventListener('click', () => moverTropas());
  document.getElementById('btPause').addEventListener('click', () => ActionPause());
}



function initFaze(indexMundo) {
  
  randomNumber = initRandomNumber(); // Sorteio aleatorio real.
  // Zerar posição do cursor
  cursor.x = 10 // Linha  
  cursor.y = 5; // Coluna

  timeGame = 500 // tempo do jogo
  //funSound(1);
  
  const tempMundoAtual = initMundoAtual(indexMundo, ctx, listImgs); // Iniciar mundo atual.
  mundoAtual = tempMundoAtual.mundoTemp;
  equipes = tempMundoAtual.equipes;

  turnoatual = 0;
  iniciarTurno(); // observeIniciarTurno = true;

  //winClose('menu')
  pause = false; // Sair da pausa.
 
  updateGame(); // Rodar o jogo.
}


function playGame(temMap){
  // Inicializa o jogo quando as imagens forem carregadas
  sons.play("./sons/musica.mp3");
  console.log("Iniciando jogo com mapa "+temMap);
  metricas.JogandoAtual(temMap);
  listImgs = carregarImagens();
  Promise.all([
    new Promise((resolve) => (listImgs.cursorImage.onload = resolve)),
    new Promise((resolve) => (listImgs.cursorImageDestino.onload = resolve)),
    new Promise((resolve) => (listImgs.terrenoImg.onload = resolve)),
    new Promise((resolve) => (listImgs.terreno01.onload = resolve)),
    new Promise((resolve) => (listImgs.terreno02.onload = resolve)),
    new Promise((resolve) => (listImgs.terreno03.onload = resolve)),
    new Promise((resolve) => (listImgs.terreno04.onload = resolve)),
    new Promise((resolve) => (listImgs.terreno05.onload = resolve)),
    new Promise((resolve) => (listImgs.terreno06.onload = resolve)),

    new Promise((resolve) => (listImgs.dominioA.onload = resolve)),
    new Promise((resolve) => (listImgs.dominioB.onload = resolve)),
    new Promise((resolve) => (listImgs.dominioC.onload = resolve)),
    new Promise((resolve) => (listImgs.dominioD.onload = resolve)),
    new Promise((resolve) => (listImgs.dominioE.onload = resolve)),
    new Promise((resolve) => (listImgs.dominioF.onload = resolve)),

    new Promise((resolve) => (listImgs.bandeiraA.onload = resolve)),
    new Promise((resolve) => (listImgs.bandeiraB.onload = resolve)),
    new Promise((resolve) => (listImgs.bandeiraC.onload = resolve)),
    new Promise((resolve) => (listImgs.bandeiraD.onload = resolve)),
    new Promise((resolve) => (listImgs.bandeiraE.onload = resolve)),
    new Promise((resolve) => (listImgs.bandeiraF.onload = resolve)),

    new Promise((resolve) => (listImgs.castelo.onload = resolve)),
    new Promise((resolve) => (listImgs.estabulo.onload = resolve)),
    new Promise((resolve) => (listImgs.torre.onload = resolve)),
    new Promise((resolve) => (listImgs.espadachin.onload = resolve)),
  ]).then(() => {   
    document.getElementById('divWinMapas').style.visibility = 'hidden'; // interfacevvc.winOpen("");
    initFaze(temMap);
  });
}


function initGame(){
  initBotoes();
}

initGame()