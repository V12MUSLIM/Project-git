
const counterDisplay = document.getElementById("counter-digit");
const plus = document.getElementById("increase");
const reset = document.getElementById("reset");
const minus = document.getElementById("decrease");
let counter = 0;
function updateDisplay() {
 counterDisplay.textContent = counter;
}

function increasetment() {
  counter++;
  updateDisplay();
}

function decreasement() {
  counter--;
  updateDisplay();
}
function resetCounter() {
  counter = 0;
  updateDisplay();
}

plus.addEventListener("click", increasetment);
minus.addEventListener("click", decreasement);
reset.addEventListener("click", resetCounter);
