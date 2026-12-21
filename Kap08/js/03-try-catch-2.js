"use strict";

const ausgabe = document.querySelector("#ausgabe");

function lesen(id) {
  try{
    const absatz = document.getElementById(id);
    // ein erfolgloser Zugriff liefert null

    if(!absatz) {
      throw new Error(`Die ID ${id} fehlt im Dokument.`);
    }
  } catch (fehler) {
    console.log(fehler);
    ausgabe.textContent = "catch -> " + fehler.message;
  } finally {
    ausgabe.textContent += "\nfinally -> Suche abgeschlossen.";
  }
}

document.querySelector('#finden').addEventListener("click", () => lesen("quelle"));
document.querySelector('#fehlen').addEventListener("click", () => lesen("brd"));