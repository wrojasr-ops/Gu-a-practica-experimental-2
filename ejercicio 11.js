NumerosPositivosONegativos
let N = parseInt(prompt("Ingrese la cantidad de números a evaluar:"));

for (let i = 1; i <= N; i++) {
  let num = parseFloat(prompt("Ingrese el número " + i + ":"));

  if (num > 0) {
    console.log(num + " → Positivo");
  } else if (num < 0) {
    console.log(num + " → Negativo");
  } else {
    console.log(num + " → Cero");
  }
}
