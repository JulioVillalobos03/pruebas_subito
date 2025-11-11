const fs = require("fs");
let N = Number(fs.readFileSync(0, "utf8").trim());

const MODULAR = 10000000;

function potenciaModular(base, exponente) {
  let resultado = 1;
  base %= MODULAR;

  while (exponente > 0) {
    if (exponente & 1) {
      resultado = (resultado * base) % MODULAR;
    }
    base = (base * base) % MODULAR;
    exponente >>= 1;
  }
  return resultado;
}

let suma = 0;

for (let i = 1; i <= N; i++) {
  suma = (suma + potenciaModular(i, i)) % MODULAR;
}

console.log(suma);