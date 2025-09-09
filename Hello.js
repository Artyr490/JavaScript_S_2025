//Tehtävä 1
console.log ("Hello, World!");
console.log ("Pieni possu sanoi,"+ "\" Olen iloinen \"");
//Tehtävä 2
var l1,l2;
l1 = 3;
l2 = 4;
console.log(l1+l2);
//Tehtävä 3
console.log(l1-l2);
//Tehtävä 4
console.log(l1*l2);
//Tehtävä 5
console.log(l1/l2);
//Tehtävä 6
var cel = 0 ;
var fah = cel + 1.8 + 32 ;
console.log(cel + " celsius on " + fah + " fahrenheitia");
//Tehtävä 7
Fahrenheit = 50;
Celsius = (Fahrenheit - 32) / 1.8;
console.log (Fahrenheit + " fahrenheitia on " + Celsius + " celsiusta");
//Tehtävä 8
var km,maili, qa = 100;
maili = 100 ;
km = qa * maili ;
console.log (qa + " mailia on " + km + " kilometriä");
//Tehtävä 9
var km, maili, muunnos = 1.60934;
km = 100 ;
maili = km / muunnos ;
console.log (km + " kilometriä on " + maili + " mailia");
//Tehtävä 10
 var sent, tummat ;
 muunnos = 2,52 ;
 tummat = 5 ;
    sent = tummat * muunnos ;
    console.log (tummat + " tummaa on " + sent + " senttiä");
//Tehtävä 11    
sentit = 5 ; 
tummat = sentit / muunnos ;
console.log (sentit + " senttiä on " + tummat + " tummaa");
//Tehtävä 12
var yardit, metrit ;
yardit = 10 ;
muunnos = 0.9144 ;
metrit = yardit * muunnos ;
console.log (yardit + " yardia on " + metrit + " metriä");
//Tehtävä 13
metrit = 10 ;
yardit = metrit / muunnos ;
console.log (metrit + " metriä on " + yardit + " yardia");
//Tehtävä 14
functionsumma(a,b){
console.log("Lukujen"+ a + "ja" + b + "summa on" + (a+b));
}
function erotusfunktio(a,b){
    console.log("Lukujen"+ a + "ja" + b + "erotus on" + (a-b));
}
function tulofunktio(a,b){
    console.log("Lukujen"+ a + "ja" + b + "tulo on" + (a*b));
}
function osamaarafunktio(a,b) {
    console.log("Lukujen"+ a + "ja" + b + "osamäärä on" + (a/b));
}
summafunktio(6,3);
erotusfunktio(6,3);
tulofunktio(6,3);
osamaarafunktio(6,3);
//Tehtävä 15
var pii = 3.14 ;
function ympyranAla(sade) {
    console.log("Ympyrän pinta-ala on" + (pii * sade * sade) +  " kun säde on: " + sade);
}
ympyranAla(2); 
//Tehtävä 16
function nelionAla(sivu) {
    console.log (sivu * sivu);

}
nelionAla(2);
//Tehtävä 17
function suorakulmionAla(kanta, korkeus) {
    console.log (kanta * korkeus);
}   
//Tehtävä 18
function muunnaVuosiksi(paivat) {
                    let vuodet = parseInt(paivat / 365);
                    let kuukaudet = parseInt((paivat % 365) / (365 / 12));
                    let pvt = parseInt((paivat % 365) - kuukaudet * (365 / 12));
                    console.log(paivat + " päivää on " + vuodet + " vuotta " + kuukaudet + " kuukautta ja " + pvt + " päivää.")
                }
               






