ClientesDelBanco
let N = parseInt(prompt("Ingrese la cantidad de clientes:"));

for (let i = 1; i <= N; i++) {
  let tipo = parseInt(prompt("Ingrese el tipo de tarjeta del cliente " + i + ":"));
  let credito = parseFloat(prompt("Ingrese el crédito actual del cliente " + i + ":"));
  let aumento = 0;

  switch (tipo) {
    case 1: aumento = 0.25; break;
    case 2: aumento = 0.35; break;
    case 3: aumento = 0.40; break;
    default: aumento = 0.50; break;
  }

  let nuevoCredito = credito + (credito * aumento);
  console.log("Cliente " + i + " → Nuevo límite de crédito: $" + nuevoCredito.toFixed(2));
}
