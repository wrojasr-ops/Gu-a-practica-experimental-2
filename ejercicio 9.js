ClasificacionDeEdades
let edad = parseInt(prompt("Ingrese la edad:"));

if (edad >= 1 && edad <= 3) {
  console.log("Infante");
} else if (edad >= 4 && edad <= 13) {
  console.log("Niño");
} else if (edad >= 14 && edad <= 17) {
  console.log("Adolescente");
} else if (edad >= 18 && edad <= 35) {
  console.log("Joven");
} else if (edad >= 36 && edad <= 64) {
  console.log("Adulto");
} else if (edad >= 65) {
  console.log("Adulto mayor");
} else {
  console.log("Edad no válida.");
}