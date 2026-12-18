"use strict";

class Raumschiff {

  // Konstruktor-Methode liefert Initialwerte für bestimmte Eigenschaften
  constructor(name, modell) {
    this.name = name;
    this.modell = modell;
    this.entfernung = 0;
  }

  setEntfernen(lichtjahre) {
    this.entfernung += lichtjahre;
    return `<b>${this.name}</b> => aktuelle Reise: <b>${lichtjahre} Lj</b> -> Entfernung: <b>${this.entfernung} Lj</b><br>`;
  }

  setZurueck(lichtjahre) {
    this.entfernung -= lichtjahre;
    let output = "";

    if(this.entfernung > 0) {
      output = `<b>${this.name}</b> kommt zurück zur Erde: nur noch <b>${this.entfernung} Lj</b>.<br>`;
    } else if (this.entfernung === 0){
      output = `Willkommen zu Hause auf der Erde <b>${this.name}</b>!<br>`;
    } else {
      output = `<br><b>${this.name}</b> ist bereits auf der Erde gelandet.<br>`;
    }

    return output;
  }

}