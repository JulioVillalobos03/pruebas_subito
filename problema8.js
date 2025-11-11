const fs = require("fs");
const A = Number(fs.readFileSync(0, "utf8").trim());

const div = (x, y) => Math.floor(x / y);

let B = div(A, 100) + 1;

let C = div(3 * B, 4) - 12;

let E = (A % 19) + 1;

let F = div(8 * B + 5, 25) - (5 + C);

let G = div(5 * A, 4) - (C + 10);

let H = (11 * E + 20 + F) % 30;

if (H === 25) {

  if (E > 11) {
    H = H + 1;
  }
}

if (H === 24) {
  H = H + 1;
}

let I = 44 - H;

if (I < 21) {
  I = I + 30;
}

let J = I + 7 - ((G + I) % 7);

let dia, mes;

if (J <= 31) {
  dia = J;
  mes = 3;
} else {
  dia = J - 31;
  mes = 4;
}

console.log(dia + " " + mes);