CostoDeEnvio
let zona = parseInt(prompt("Ingrese la zona de destino (1 a 5):"));
let peso = parseFloat(prompt("Ingrese el peso del paquete (kg):"));

if (peso > 5) {
  console.log("El paquete excede el peso máximo permitido (5 kg). No puede enviarse.");
} else {
  let costoKg;

  switch (zona) {
    case 1:
      costoKg = 24;
      break;
    case 2:
      costoKg = 20;
      break;
    case 3:
      costoKg = 21;
      break;
    case 4:
      costoKg = 10;
      break;
    case 5:
      costoKg = 18;
      break;
    default:
      console.log("Zona inválida.");
      throw new Error("Zona fuera de rango");
  }

  let total = peso * costoKg;
  console.log("Costo total: $" + total.toFixed(2));
}
