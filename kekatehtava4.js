
function muunna() {
    const inputElem = document.getElementById("käyttäjältä") || document.getElementById("käyttäjältä");
    const lukuStr = inputElem ? inputElem.value : prompt("Anna luku:");
    const luku = Number(lukuStr);
    if (isNaN(luku)) {
        console.log("Virhe: anna kelvollinen numero");
        return;
    }

    let lause = "";
    for (let i = 1; i <= 10; i++) {
        lause += luku + "x " + i + " = " + (luku * i);
        if (i < 10) lause += "\n";
    }

    console.log(lause);
}
