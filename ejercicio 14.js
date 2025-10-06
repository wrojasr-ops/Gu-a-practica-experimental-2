ViajesEnAutobus
let N = parseInt(prompt("Ingrese la cantidad de viajes:"));

for (let i = 1; i <= N; i++) {
  let tipo = prompt("Ingrese el tipo de autobús (A, B o C) para el viaje " + i + ":").toUpperCase();
  let distancia = parseFloat(prompt("Ingrese la distancia (km):"));
  let personas = parseInt(prompt("Ingrese la cantidad de personas:"));

  if (personas < 20) personas = 20;

  let tarifa = 0;
  if (tipo === "A") tarifa = 2.0;
  else if (tipo === "B") tarifa = 2.5;
  else if (tipo === "C") tarifa = 3.0;
  else console.log("Tipo de autobús inválido.");

  let costoTotal = distancia * tarifa * personas;

  console.log("Viaje " + i + " → $" + costoTotal.toFixed(2));
}
