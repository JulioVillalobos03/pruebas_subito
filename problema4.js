const fs = require("fs");
let N = BigInt(fs.readFileSync(0, "utf8").trim());

const digitosHex = "0123456789abcdef";

if (N === 0n) {
  return;
}

let resultado = "";

while (N > 0n) {
  let residuo = N % 16n;
  resultado = digitosHex[Number(residuo)] + resultado;
  N = N / 16n;
}

console.log(resultado);