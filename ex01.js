function doublerSi(nombre, estDouble) {
	if (estDouble == true) {
		return nombre + nombre;
	} else if (estDouble == false) {
		return nombre;
	}
}

console.log(doublerSi(1, true)); // Résultat attendu: 2
console.log(doublerSi(2, false)); // Résultat attendu: 2
