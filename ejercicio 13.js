CompraDeTrajes
let N = parseInt(prompt("Ingrese la cantidad de trajes a procesar:"));

for (let i = 1; i <= N; i++) {
  let precio = parseFloat(prompt("Ingrese el precio del traje " + i + ":"));
  let descuento = precio > 2500 ? precio * 0.15 : precio * 0.08;
  let precioFinal = precio - descuento;

  console.log(
    "Traje " + i + 
    " → Descuento: $" + descuento.toFixed(2) + 
    " → Precio final: $" + precioFinal.toFixed(2)
  );
}
