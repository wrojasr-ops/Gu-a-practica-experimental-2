AumentoDeCredito
let tipo = parseInt(prompt("Ingrese el tipo de tarjeta (1, 2, 3 u otra):"));
let credito = parseFloat(prompt("Ingrese el límite de crédito actual:"));
let aumento;

if (tipo === 1) {
  aumento = credito * 0.25;
} else if (tipo === 2) {
  aumento = credito * 0.35;
} else if (tipo === 3) {
  aumento = credito * 0.40;
} else {
  aumento = credito * 0.50;
}

let nuevoCredito = credito + aumento;

console.log("Aumento: $" + aumento.toFixed(2));
console.log("Nuevo límite de crédito: $" + nuevoCredito.toFixed(2));
