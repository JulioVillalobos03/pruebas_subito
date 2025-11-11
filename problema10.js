const fs = require("fs");

const frecuenciaActual = Number(fs.readFileSync(0, "utf8").trim());

if (frecuenciaActual < 540 || frecuenciaActual > 1520) {
  console.log("error");
  process.exit(0);
}

const estacionesDisponibles = [580, 980, 1190, 1250, 1420];

let estacionMasCercana = -1;
let distanciaMinima = Infinity;

for (const estacion of estacionesDisponibles) {
  const distancia = Math.abs(frecuenciaActual - estacion);

  if (distancia < distanciaMinima) {
    distanciaMinima = distancia;
    estacionMasCercana = estacion;
  } else if (distancia === distanciaMinima && estacion > estacionMasCercana) {
    estacionMasCercana = estacion;
  }
}

if (estacionMasCercana > frecuenciaActual) {
  console.log("adelante " + (estacionMasCercana - frecuenciaActual));
} else if (estacionMasCercana < frecuenciaActual) {
  console.log("atras " + (frecuenciaActual - estacionMasCercana));
} else {
  console.log("adelante 0");
}