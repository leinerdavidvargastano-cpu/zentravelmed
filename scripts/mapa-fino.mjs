// Crea data/mapa-mundi-fino.js: los puntos de tierra cada 1° (el doble de
// detalle que data/mapa-mundi.js) que el mapa de /destinos muestra al hacer zoom.
//
// Datos: Natural Earth (dominio público), paquete world-atlas, tierra a escala
// 1:50 millones (land-50m), que trae costas e islas con buen detalle.
//
// Para que el archivo pese poco, cada tramo seguido de tierra en una fila se
// guarda como UNA línea ("M x y h largo"). El mapa la dibuja punteada
// (stroke-dasharray "0 4" con puntas redondas), así cada línea se ve como una
// fila de puntos separados 4 unidades (= 1°).
//
// Uso:  node scripts/mapa-fino.mjs
// Solo hay que correrlo de nuevo si se cambia el recorte o el detalle.

import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

// Mismo recorte y tamaño que data/mapa-mundi.js
const MAPA = { ancho: 780, alto: 476, lon: [-125, 70], lat: [-57, 62] };
const PASO = 1; // grados entre puntos
const UNIDAD = MAPA.ancho / (MAPA.lon[1] - MAPA.lon[0]); // 4 unidades por grado

const mundo = JSON.parse(readFileSync(new URL("../node_modules/world-atlas/land-50m.json", import.meta.url)));
const tierra = feature(mundo, mundo.objects.land);

// Todos los anillos (contornos de tierra y de lagos)
const anillos = [];
for (const f of tierra.features ?? [tierra]) {
  const g = f.geometry;
  const poligonos = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
  for (const p of poligonos) anillos.push(...p);
}

const redondear = (n) => Math.round(n * 10) / 10;
let d = "";
let tramos = 0;
let puntos = 0;

const columnas = Math.round((MAPA.lon[1] - MAPA.lon[0]) / PASO);
const filas = Math.round((MAPA.lat[1] - MAPA.lat[0]) / PASO);

for (let fila = 0; fila < filas; fila++) {
  const lat = MAPA.lat[1] - (fila + 0.5) * PASO; // centro de la celda

  // Dónde cruza esta latitud los bordes de la tierra (regla par-impar)
  const cruces = [];
  for (const anillo of anillos) {
    for (let i = 0; i < anillo.length - 1; i++) {
      const [x1, y1] = anillo[i];
      const [x2, y2] = anillo[i + 1];
      if (y1 > lat !== y2 > lat) cruces.push(x1 + ((lat - y1) / (y2 - y1)) * (x2 - x1));
    }
  }
  cruces.sort((a, b) => a - b);

  // Columnas (centros de celda) que caen en tierra
  const enTierra = new Array(columnas).fill(false);
  for (let i = 0; i + 1 < cruces.length; i += 2) {
    for (let c = 0; c < columnas; c++) {
      const lon = MAPA.lon[0] + (c + 0.5) * PASO;
      if (lon >= cruces[i] && lon <= cruces[i + 1]) enTierra[c] = true;
    }
  }

  // Juntar columnas seguidas en un solo tramo
  const y = redondear((fila + 0.5) * PASO * UNIDAD);
  for (let c = 0; c < columnas; c++) {
    if (!enTierra[c]) continue;
    let fin = c;
    while (fin + 1 < columnas && enTierra[fin + 1]) fin++;
    const x = redondear((c + 0.5) * PASO * UNIDAD);
    d += `M${x} ${y}h${redondear((fin - c) * PASO * UNIDAD)}`;
    tramos++;
    puntos += fin - c + 1;
    c = fin;
  }
}

const salida = `// Puntos de tierra cada 1° para el zoom del mapa de /destinos
// (components/destinos/MapaBusqueda.jsx). Lo crea scripts/mapa-fino.mjs con
// datos de Natural Earth (dominio público, paquete world-atlas). No editar a mano.
// Cada "M x y h largo" es una fila de puntos: se dibuja punteada cada ${PASO * UNIDAD} unidades.
// Mismo recorte y tamaño que data/mapa-mundi.js.

export const SEPARACION_FINA = ${PASO * UNIDAD};

export const PUNTOS_TIERRA_FINOS = "${d}";
`;

writeFileSync(new URL("../data/mapa-mundi-fino.js", import.meta.url), salida);
console.log(`${puntos} puntos en ${tramos} tramos · ${(salida.length / 1024).toFixed(1)} KB`);
