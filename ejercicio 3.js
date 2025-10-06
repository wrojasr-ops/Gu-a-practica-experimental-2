CostoDeTrajes
let precio = parseFloat(prompt("Ingrese el precio del traje:"));
let descuento;

if (precio > 2500) {
  descuento = precio * 0.15;
} else {
  descuento = precio * 0.08;
}

let total = precio - descuento;

console.log("Descuento: $" + descuento.toFixed(2));
console.log("Precio final: $" + total.toFixed(2));
