ArticulosDeLaFabrica
let N = parseInt(prompt("Ingrese la cantidad de artículos a procesar:"));

for (let i = 1; i <= N; i++) {
  let clave = parseInt(prompt("Ingrese la clave del artículo (1 a 6):"));
  let mp = parseFloat(prompt("Ingrese el costo de materia prima:"));

  let mo = 0, gf = 0;

  switch (clave) {
    case 1: mo = mp * 0.80; gf = mp * 0.28; break;
    case 2: mo = mp * 0.85; gf = mp * 0.30; break;
    case 3: mo = mp * 0.75; gf = mp * 0.35; break;
    case 4: mo = mp * 0.75; gf = mp * 0.28; break;
    case 5: mo = mp * 0.80; gf = mp * 0.30; break;
    case 6: mo = mp * 0.85; gf = mp * 0.35; break;
    default:
      console.log("Clave inválida.");
      continue;
  }

  let cp = mp + mo + gf;
  let pv = cp + (cp * 0.45);

  console.log("Artículo " + i + ": Costo producción $" + cp.toFixed(2) + " → Precio venta $" + pv.toFixed(2));
}
