PersonasConClasificacionDeEdades
let N = parseInt(prompt("Ingrese la cantidad de personas:"));

for (let i = 1; i <= N; i++) {
  let edad = parseInt(prompt("Ingrese la edad de la persona " + i + ":"));
  let categoria = "";

  if (edad >= 1 && edad <= 3) categoria = "Infante";
  else if (edad >= 4 && edad <= 13) categoria = "Niño";
  else if (edad >= 14 && edad <= 17) categoria = "Adolescente";
  else if (edad >= 18 && edad <= 35) categoria = "Joven";
  else if (edad >= 36 && edad <= 64) categoria = "Adulto";
  else if (edad >= 65) categoria = "Adulto mayor";
  else categoria = "Edad no válida";

  console.log("Persona " + i + " → " + categoria);
}
