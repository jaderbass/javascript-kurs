"use strict";

const datum = {
  jetzt: new Date()
}

console.log(datum, typeof datum);
console.log(datum.jetzt, typeof datum.jetzt);

let datumString = JSON.stringify(datum);
console.log(datumString, typeof datumString);

let jetztRepro = JSON.parse(datumString);
console.log(jetztRepro, typeof jetztRepro);
