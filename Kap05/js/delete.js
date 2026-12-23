kd = new Kunde("Müller", "Manfred", 52, "männlich");

console.log(kd.vorname);

kd.haarfarbe = "blond";

console.log(kd.haarfarbe);
console.log(kd);

// delete kd.haarfarbe;
// console.log(kd);

// ! delete funktioniert, es wird aber davon abgeraten

// alternativer Weg
kd.haarfarbe = undefined;
console.log(kd);

console.log(kd.haarfarbe);

const kd2 = new Kunde("Sorglos", "Susi", 25, "weiblich", "braun");
console.log(kd2);
