CostoDeCitas
let cita = parseInt(prompt("Ingrese el número de cita:"));
let costo, total;

if (cita >= 1 && cita <= 3) {
  costo = 200;
  total = cita * 200;
} else if (cita >= 4 && cita <= 5) {
  costo = 150;
  total = (3 * 200) + ((cita - 3) * 150);
} else if (cita >= 6 && cita <= 8) {
  costo = 100;
  total = (3 * 200) + (2 * 150) + ((cita - 5) * 100);
} else if (cita >= 9) {
  costo = 50;
  total = (3 * 200) + (2 * 150) + (3 * 100) + ((cita - 8) * 50);
} else {
  console.log("Número de cita no válido.");
}

console.log("Costo de la cita: $" + costo.toFixed(2));
console.log("Total acumulado: $" + total.toFixed(2));
