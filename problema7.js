const fs = require("fs");
const datos = fs.readFileSync(0, "utf8").trim().split(/\s+/).map(Number);

let indice = 0;

const cantidadPuertas = datos[indice++];

const puertas = {};

for (let numeroPuerta = 1; numeroPuerta <= cantidadPuertas; numeroPuerta++) {
  const tamañoPuerta = datos[indice++];
  puertas[tamañoPuerta] = numeroPuerta;
}

const cantidadLlaves = datos[indice++];

let resultados = [];

for (let i = 0; i < cantidadLlaves; i++) {
  const tamañoLlave = datos[indice++];
  const puertaQueAbre = puertas[tamañoLlave] || 0;
  resultados.push(puertaQueAbre);
}

console.log(resultados.join(" "));