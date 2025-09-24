//Tehtävä 1
function laina () {
    let maksu = 5000 ;
    let korko = 1.02 ;
    let aika = 2 ;
    let maksettava = maksu * (korko ** aika) ;
    console.log ("Lainan määrä on " + maksettava + " euroa");
}
laina();

//Tehtävä 2
function kartoma (luku) {
    let kartoma = 1 ;
    for (let i = 1 ; i <= luku ; i++) {
        kartoma = kartoma * i ;
    }
    console.log (luku + " kertoma on " + kartoma);
}
kartoma (5);
kartoma (10);

//Tehtävä 3
function esiintyma () {
    let taulukko = [6, 7, 2, 4, 3, 8, 1, 9, 0, 3, 5, 7, 3, 6, 8, 2, 4, 3];
    for (let i = 0 ; i < taulukko.length ; i++) {
       if (taulukko[i] == 3) {
        console.log (i);
        esiintyma++;
         }
    }
    console.log ("Luku 3 esiintyy taulukossa " + esiintyma + " kertaa");
}
esiintyma ();   
//Tehtävä 4
function lause = "";
for (var i = teksti.length - 1; i >= 0; i--) {
    lause += teksti[i];
}
console.log(lause);
teksti("Hevonen")
//Tehtävä 5
function maksimi () {
    let taulukko = [6, 7, 2, 4, 3, 8, 1];
    let maksimi = taulukko[0];
    for (let i = 1; i < taulukko.length; i++) {
        if (taulukko[i] > maksimi) {
            maksimi = taulukko[i];
        }
    }
    console.log("Taulukon suurin luku on " + maksimi);
}
maksimi ();
function keskiarvo () {
    let taulukko = [6, 7, 2, 4, 3, 8, 1];
    let summa = 0;
    let keskiarvo = 0;
    for (let i = 0; i < taulukko.length; i++) {
        summa += taulukko[i];
    }
    keskiarvo = summa / taulukko.length;
    console.log("Taulukon keskiarvo on " + keskiarvo);
}
keskiarvo ();
//Tehtävä 6
function isoiksi() {
                    let taulukko = ["a", "b", "c", "d", "e", "f"];
                    let uusiTaulukko = [];
                    for (var i = 0; i < taulukko.length; i++) {
                        uusiTaulukko.push(taulukko[i].toUpperCase());
                    }
                    console.log(uusiTaulukko);
                }
                //isoiksi();   
