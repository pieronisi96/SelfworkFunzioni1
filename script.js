function sommaLancioDadi(lancioDadi) {
    
    // definizione della funzione
    let somma = 0;
    for(let i = 1; i <= lancioDadi; i++) {
        somma += Math.floor(Math.random() * (6 + 1 - 1) + 1);
    }

    return somma;

}



let lancioDadi; // variabile alla quale va assegnato il numero delle volte in cui si lanciano i dadi

do {
    lancioDadi = prompt('Quante volte deve essere lanciato il dato?');
} while (lancioDadi <= 0);

// assegnazione della funzione al giocatore 1 e al giocatore 2
let giocatore1 = sommaLancioDadi(lancioDadi);
let giocatore2 = sommaLancioDadi(lancioDadi);

// controllo dei possibili vincitori o del pari merito
if (giocatore1 > giocatore2) {
    console.log(`Vince il giocatore 1 con un totale di ${giocatore1}`);
    
} else if (giocatore1 == giocatore2) {
    console.log(`Pari merito`);
    
} else {
    console.log(`Vince il giocatore 2 con un totale di ${giocatore2}`);
    
}

