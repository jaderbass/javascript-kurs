"use strict";

class RechteckGefuellt extends Rechteck {
  constructor(x, y, b, h, f, rf, rd) {
    super(x, y, b, h);
    this.f = f;   //Füllfarbe
    this.rf = rf; //Rahmenfarbe
    this.rd = rd; //Rahmendicke
  }

  fuellungFaerben(f) {
    this.f = f;
  }
  rahmenFaerben(rf) {
    this.rf = rf;
  }
  rahmenSkalieren(rd) {
    this.rd *= rd;
  }
  toString() {
    return super.toString() + ", Füllung: " + this.f + ", Rahmen: " + this.rf + "/" + this.rd;
  }
}