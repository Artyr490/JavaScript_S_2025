function muunna() {
    let vuosi = document.getElementById("käyttäjältä").value;
    if (vuosi % 4 === 0) {
        console.log("Karkausvuosi");
    } else if (vuosi % 100 === 0) {
        console.log("Ei karkausvuosi");
    } else if (vuosi % 400 === 0) {
        console.log("Karkausvuosi");
    } else {
        console.log("Ei karkausvuosi");
    }
}
         
        