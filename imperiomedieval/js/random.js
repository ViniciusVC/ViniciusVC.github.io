function initRandomNumber(){
	const randomNumber = [14, 7, 2, 11, 5, 13, 4, 1, 8, 10, 3, 12, 6, 0, 16, 9, 15]
	var randomNumberPont = 0
  	randomNumberPont = Math.floor(Math.random() * (10 - 0) + 0); // Unico valor realmente randomico.
	console.log("Sorteio randomico real  : "+randomNumberPont);

	const temRandom = {
		randomNumber: randomNumber,
		randomNumberPont: randomNumberPont,
		usarRandom: function() {
			if (this.randomNumberPont < 16) {
				this.randomNumberPont++
			} else {
				this.randomNumberPont = 0; //randomNumberPont-16;//-17
			}
			return this.randomNumber[this.randomNumberPont]
		},
		sleep: function(ms) {
			return new Promise(resolve => setTimeout(resolve, ms));
		},
	}
	return temRandom
}

export { initRandomNumber };