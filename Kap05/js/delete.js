const kd = new Kunde("Meier", "Frank", 24, "männlich");

console.log(kd.vorname);

console.log(kd);

// delete kd.vorname; // Eigenschaft wird entfernt
// ! sehr kritisch, dies zu tun

// Besser: den Wert der Eigenschaft auf "undefined" zu setzen.

kd.vorname = undefined;

console.log(kd);