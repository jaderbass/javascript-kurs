"use strict";

const feld = document.querySelector("#eingabe");
const antwort = document.querySelector("#antwort");

function anzeigen( event ) {
  // key berücksichtigt die Tastaturbelegung,
  // code die physische Taste
  antwort.textContent = `${event.type} -> key = ${event.key}, code = ${event.code}`;

  console.log(event.type, event.key, event.code);
}

feld.addEventListener("keydown", anzeigen);
feld.addEventListener("keyup", anzeigen);