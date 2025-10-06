ComprasDeLapices
let N = parseInt(prompt("Ingrese la cantidad de pedidos:"));

for (let i = 1; i <= N; i++) {
  let cantidad = parseInt(prompt("Ingrese la cantidad de lápices del pedido " + i + ":"));
  let costo = cantidad >= 1000 ? 0.85 : 0.90;
  let total = cantidad * costo;

  console.log("Pedido " + i + " → $" + total.toFixed(2));
}
