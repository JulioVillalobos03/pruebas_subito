const input = require('fs').readFileSync(0, 'utf8').trim();
const habilidades = input.split(/\s+/).map(Number);

const h1 = habilidades[0];
const h2 = habilidades[1];
const h3 = habilidades[2];
const h4 = habilidades[3];

const diff1 = Math.abs((h1 + h2) - (h3 + h4));

const diff2 = Math.abs((h1 + h3) - (h2 + h4));

const diff3 = Math.abs((h1 + h4) - (h2 + h3));

const minDiff = Math.min(diff1, diff2, diff3);

console.log(minDiff);