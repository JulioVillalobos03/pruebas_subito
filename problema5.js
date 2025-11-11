const fs = require("fs");
const K = Number(fs.readFileSync(0, "utf8").trim());

function esPrimo(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

let contador = 0;
let numero = 1;

while (contador < K) {
  numero++;
  if (esPrimo(numero)) {
    contador++;
  }
}

console.log(numero);