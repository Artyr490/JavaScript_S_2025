function muunna() {
    let lukku = document.getElementById("käyttäjältä").value;
    if (lukku >= "0") {
        console.log("Positiivinen luku");
    } else if (lukku <= "0") {
        console.log("Negatiivinen luku");
    }
}