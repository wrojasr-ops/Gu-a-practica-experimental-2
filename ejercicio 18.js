PaquetesEnPaqueteria
let N = parseInt(prompt("Ingrese la cantidad de paquetes:"));

for (let i = 1; i <= N; i++) {
  let zona = parseInt(prompt("Ingrese la zona del paquete " + i + " (1 a 5):"));
  let peso = parseFloat(prompt("Ingrese el peso del paquete (kg):"));

  if (peso > 5) {
    console.log("Paquete " + i + " → No se puede enviar (excede 5 kg)");
    continue;
  }

  let tarifa = 0;
  switch (zona) {
    case 1: tarifa = 24; break;
    case 2: tarifa = 20; break;
    case 3: tarifa = 21; break;
    case 4: tarifa = 10; break;
    case 5: tarifa = 18; break;
    default:
      console.log("Paquete " + i + " → Zona inválida");
      continue;
  }

  let costo = peso * tarifa;
  console.log("Paquete " + i + " → Costo de envío: $" + costo.toFixed(2));
}
