"use strict";

const formular = document.querySelector("form");
const ausgabe = document.querySelector("#ausgabe");

function positiveZahl(text) {
  const eingabe = text.trim().replace(",", ".");
  const zahl = Number(eingabe);

  if (eingabe === "" || !Number.isFinite(zahl)) {
    throw new TypeError("Bitte eine gültige Zahl eingeben.");
  }
  if (zahl <= 0) {
    throw new RangeError("Die Zahl muss größer als 0 sein.");
  }
  return zahl;
}

formular.addEventListener("submit", event => {
  event.preventDefault();
  try {
    const zahl = positiveZahl(document.querySelector("#wert").value);
    ausgabe.textContent = "Gültige Zahl -> " + zahl;
  } catch (fehler) {
    ausgabe.textContent = `${fehler.name} -> ${fehler.message}`;
  }
});