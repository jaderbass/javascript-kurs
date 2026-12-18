"use strict";

const datum = {
    jetzt: new Date(),
};

console.log(datum, typeof datum); // object
console.log(datum.jetzt, typeof datum.jetzt); // date-object
console.log("Eigenschaft 'jetzt': " + datum.jetzt, typeof datum.jetzt); // date-object formatiert

let datumString = JSON.stringify(datum); // legt einen JSON-String mit den Objekteigenschften an.

for(let i = 1; i <= 1000000000; i++) {
    let w = Math.sqrt(i);
}

console.log(datumString, typeof datumString);

let jetztRepro = JSON.parse(datumString);

console.log(jetztRepro, typeof jetztRepro); // object
console.log(jetztRepro.jetzt, typeof jetztRepro.jetzt); //string
console.log("Eigenschaft 'jetzt': ", jetztRepro.jetzt, typeof jetztRepro.jetzt); // string


    /**
     * ! Übungen
     * ? Kap05
     * ? Übungsaufgaben 1.9 u_klasse, 1.10 u_vererbung
     */
