PrecioDeVenta
let clave = parseInt(prompt("Ingrese la clave del producto (1-6):"));
let mp = parseFloat(prompt("Ingrese el costo de la materia prima:"));

let manoObra, gastos;

switch (clave) {
  case 1:
    manoObra = mp * 0.80;
    gastos = mp * 0.28;
    break;
  case 2:
    manoObra = mp * 0.85;
    gastos = mp * 0.30;
    break;
  case 3:
    manoObra = mp * 0.75;
    gastos = mp * 0.35;
    break;
  case 4:
    manoObra = mp * 0.75;
    gastos = mp * 0.28;
    break;
  case 5:
    manoObra = mp * 0.80;
    gastos = mp * 0.30;
    break;
  case 6:
    manoObra = mp * 0.85;
    gastos = mp * 0.35;
    break;
  default:
    console.log("Clave inválida.");
    throw new Error("Clave fuera de rango");
}

let costoProd = mp + manoObra + gastos;
let precioVenta = costoProd * 1.45;

console.log("Mano de obra: $" + manoObra.toFixed(2));
console.log("Gastos de fabricación: $" + gastos.toFixed(2));
console.log("Costo de producción: $" + costoProd.toFixed(2));
console.log("Precio de venta: $" + precioVenta.toFixed(2));
