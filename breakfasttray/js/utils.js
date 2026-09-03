
// Classe que inicializa o gerador de números aleatórios de 0 a 16.
class temRandom {

    // Construtor da classe temRandom, inicializa o array de números aleatórios e seleciona um índice inicial aleatório.
	constructor() {
		this.randomNumber = [14, 7, 2, 11, 5, 13, 4, 1, 8, 10, 3, 12, 6, 0, 16, 9, 15];
		this.randomNumberPont = Math.floor(Math.random() * 10); // Unico valor realmente randomico. De 0 a 10, para iniciar o array de forma aleatória.
		console.log("Sorteio randomico real  : " + this.randomNumberPont);
	}

    // Método usarRandom() retorna o próximo número aleatório do array, incrementando o índice e reiniciando-o quando atinge o final do array.
	usarRandom() {
        if (this.randomNumberPont < 16) {
			this.randomNumberPont++;
		} else {
			this.randomNumberPont = 0; //randomNumberPont-16;//-17
		}
		return this.randomNumber[this.randomNumberPont];
	}

	sleep(ms) {
		return new Promise(resolve => setTimeout(resolve, ms));
	}
}

export { temRandom };