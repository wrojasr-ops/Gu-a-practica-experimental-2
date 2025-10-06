CostoDeLapices
let cantidad = parseInt(prompt("Ingrese la cantidad de lápices:"));
let costo;

if (cantidad >= 1000) {
  costo = 0.85;
} else {
  costo = 0.90;
}

let total = cantidad * costo;
console.log("El costo total es: $" + total.toFixed(2));
