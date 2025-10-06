PacientesEnConsultorio
let N = parseInt(prompt("Ingrese la cantidad de pacientes:"));
let totalAcumulado = 0;

for (let i = 1; i <= N; i++) {
  let cita = parseInt(prompt("Ingrese el número de cita del paciente " + i + ":"));
  let costo = 0;

  if (cita >= 1 && cita <= 3) {
    costo = 200;
  } else if (cita >= 4 && cita <= 5) {
    costo = 150;
  } else if (cita >= 6 && cita <= 8) {
    costo = 100;
  } else {
    costo = 50;
  }

  totalAcumulado += costo;
  console.log("Paciente " + i + ": Cita #" + cita + " → Costo: $" + costo);
}

console.log("Total acumulado de todas las citas: $" + totalAcumulado);
