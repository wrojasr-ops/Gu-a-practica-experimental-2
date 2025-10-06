DiasDeLaSemana
let N = parseInt(prompt("Ingrese la cantidad de números:"));

for (let i = 1; i <= N; i++) {
  let num = parseInt(prompt("Ingrese el número " + i + " (1 a 7):"));
  let dia = "";

  switch (num) {
    case 1: dia = "Lunes"; break;
    case 2: dia = "Martes"; break;
    case 3: dia = "Miércoles"; break;
    case 4: dia = "Jueves"; break;
    case 5: dia = "Viernes"; break;
    case 6: dia = "Sábado"; break;
    case 7: dia = "Domingo"; break;
    default: dia = "Número inválido"; break;
  }

  console.log("Número " + i + " → " + dia);
}
