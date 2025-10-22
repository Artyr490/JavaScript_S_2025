// ...existing code...
function muunna() {
   let syote = document.getElementById("käyttäjältä").value;

    // Jos syöte on pilkuilla eroteltu lista, lasketaan summa ja keskiarvo
    const parts = syote.split(',').map(s => s.trim()).filter(s => s !== '');  if (parts.length > 1) {
        const nums = parts.map(Number);
        if (nums.some(isNaN)) {
            console.log("Virheellinen syöte: käytä numeroita tai muodosta '1, 2, 3'");
            return;
        }
        const summa = nums.reduce((a, b) => a + b, 0);
        const keskiarvo = summa / nums.length;
        console.log("lukujen summa on: " + summa + " ja\nkeskiarvo on: " + keskiarvo);
        return;
    }

    // Muussa tapauksessa käsitellään yksittäinen luku (parillinen/pariton)
    const num = Number(syote);
    if (isNaN(num)) {
        console.log("Virheellinen syöte: anna numero tai lista numeroita pilkuilla eroteltuna");
        return;
    }

    else if (num % 2 === 0) {
        console.log("Parillinen luku");
    } else {
        console.log("Pariton luku");
    }
}
// ...existing code...