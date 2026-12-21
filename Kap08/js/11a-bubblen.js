"use strict";

const protokoll = document.querySelector("#antwort");
const elemente = document.querySelectorAll("#wrapper, #klickbereich, #klickmich");

function protokollieren(event) {
  const phasen = ["", "Capture", "Ziel", "Bubble"];
  const phase = phasen[event.eventPhase];
  console.log(event.eventPhase);
  protokoll.textContent += `${phase} -> ${event.currentTarget.id} (Ziel: ${event.target.id})` + "\n";
}

for (const element of elemente) {
  element.addEventListener("click", protokollieren);
}

document.querySelector("#leeren").addEventListener("click", () => {
  protokoll.textContent = "";
});