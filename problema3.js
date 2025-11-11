const fs = require("fs");
const datos = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

const cantidad = datos[0];
const lista = datos.slice(1);

function mcd(a, b) {
  while (b !== 0) {
    let temporal = b;
    b = a % b;
    a = temporal;
  }
  return a;
}

function mcm(a, b) {
  return (a / mcd(a, b)) * b;
}

let resultado = lista[0];

for (let i = 1; i < cantidad; i++) {
  resultado = mcm(resultado, lista[i]);
}

console.log(resultado);