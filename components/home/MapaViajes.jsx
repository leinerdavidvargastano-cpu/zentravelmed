"use client";
// Mapamundi de puntos de la portada, con un avión que viaja de un destino a
// otro. Sale de Medellín, recorre el itinerario y vuelve a empezar.
//
//  - Los puntos del mapa vienen de data/mapa-mundi.js (ya calculados).
//  - Las coordenadas de cada destino salen de data/destinos.js.
//  - Para cambiar el recorrido, edita ITINERARIO (slugs de data/destinos.js).
//
// La animación mueve el avión con requestAnimationFrame cambiando el SVG
// directamente (sin volver a dibujar React en cada cuadro). Se pausa cuando
// el mapa no se ve, y no se anima si la persona pidió "reducir movimiento".

import { useEffect, useRef, useState } from "react";
import { destinos } from "@/data/destinos";
import { MAPA, PUNTOS_TIERRA, aPunto } from "@/data/mapa-mundi";

const ITINERARIO = ["medellin", "cancun", "nueva-york", "espana", "turquia", "dubai", "buenos-aires", "cusco"];

// Nombres cortos para las etiquetas del mapa
const ETIQUETA = { cancun: "Cancún", "cusco": "Cusco", turquia: "Estambul" };

const PAUSA_MS = 900; // tiempo quieto en cada destino

// Avión dibujado mirando a la derecha, centrado en (0, 0)
const AVION =
  "M13 0 4 -1.6 -2 -10 -5.5 -10 -1.5 -1.6 -8 -1.6 -10.5 -5 -12.5 -5 -11 0 -12.5 5 -10.5 5 -8 1.6 -1.5 1.6 -5.5 10 -2 10 4 1.6Z";

// Lugares del recorrido con su posición en el dibujo
const lugares = ITINERARIO.map((slug) => {
  const d = destinos.find((x) => x.slug === slug);
  const [x, y] = aPunto(d.coordenadas);
  return { slug, nombre: ETIQUETA[slug] ?? d.nombre, x, y };
});

// Cada tramo es una curva (arco hacia arriba) entre dos lugares
const tramos = lugares.map((a, i) => {
  const b = lugares[(i + 1) % lugares.length];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const largo = Math.hypot(dx, dy);
  let nx = -dy / largo;
  let ny = dx / largo;
  if (ny > 0) [nx, ny] = [-nx, -ny]; // que el arco siempre suba
  const cx = (a.x + b.x) / 2 + nx * largo * 0.28;
  const cy = (a.y + b.y) / 2 + ny * largo * 0.28;
  return { desde: a, hasta: b, d: `M${a.x} ${a.y}Q${cx} ${cy} ${b.x} ${b.y}` };
});

// Suave al despegar y al aterrizar
const suave = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export default function MapaViajes() {
  const [tramo, setTramo] = useState(0); // tramo que se está volando
  const contenedor = useRef(null);
  const ruta = useRef(null); // curva del tramo actual (para medirla)
  const estela = useRef(null); // línea amarilla que va dejando el avión
  const avion = useRef(null);

  useEffect(() => {
    // Se guardan aquí porque al salir de la página React vacía los "ref"
    // un instante antes de detener la animación.
    const curva = ruta.current;
    const lineaEstela = estela.current;
    const elAvion = avion.current;
    const largo = curva.getTotalLength();
    lineaEstela.style.strokeDasharray = `${largo}`;

    const pintar = (p) => {
      const punto = curva.getPointAtLength(largo * p);
      const adelante = curva.getPointAtLength(Math.min(largo, largo * p + 1));
      const atras = curva.getPointAtLength(Math.max(0, largo * p - 1));
      const angulo = (Math.atan2(adelante.y - atras.y, adelante.x - atras.x) * 180) / Math.PI;
      elAvion.setAttribute("transform", `translate(${punto.x} ${punto.y}) rotate(${angulo})`);
      lineaEstela.style.strokeDashoffset = `${largo * (1 - p)}`;
    };

    // "Reducir movimiento": el avión queda quieto a mitad del primer tramo
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pintar(0.5);
      return;
    }

    const duracion = 1400 + largo * 6; // tramos largos tardan más
    let visible = true;
    let transcurrido = 0;
    let anterior = null;
    let cuadro;
    let espera;

    const observador = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    observador.observe(contenedor.current);

    const animar = (ahora) => {
      if (visible && anterior !== null) transcurrido += ahora - anterior;
      anterior = ahora;
      const p = Math.min(1, transcurrido / duracion);
      pintar(suave(p));
      if (p < 1) cuadro = requestAnimationFrame(animar);
      else espera = setTimeout(() => setTramo((t) => (t + 1) % tramos.length), PAUSA_MS);
    };
    pintar(0);
    cuadro = requestAnimationFrame(animar);

    return () => {
      cancelAnimationFrame(cuadro);
      clearTimeout(espera);
      observador.disconnect();
    };
  }, [tramo]);

  const actual = tramos[tramo];

  return (
    <div ref={contenedor} className="relative w-full rounded-[2rem] bg-verde/75 p-3 ring-1 ring-white/10 backdrop-blur-[2px] sm:p-5">
      <svg
        viewBox={`0 0 ${MAPA.ancho} ${MAPA.alto}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={`Mapa con un avión viajando por nuestros destinos: ${lugares.map((l) => l.nombre).join(", ")}`}
      >
        {/* Tierra: un punto rosa cada 2 grados */}
        <path d={PUNTOS_TIERRA} stroke="#ebcad0" strokeOpacity="0.5" strokeWidth="3.6" strokeLinecap="round" />

        {/* Todas las rutas, punteadas y suaves */}
        {tramos.map((t) => (
          <path
            key={t.desde.slug}
            d={t.d}
            fill="none"
            stroke="#ebcad0"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        ))}

        {/* Tramo actual: curva invisible para medir + estela amarilla */}
        <path ref={ruta} d={actual.d} fill="none" stroke="none" />
        <path
          ref={estela}
          d={actual.d}
          fill="none"
          stroke="#d3c511"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Destinos */}
        {lugares.map((l) => {
          const esCasa = l.slug === "medellin";
          const esDestino = l.slug === actual.hasta.slug;
          return (
            <g key={l.slug}>
              {esDestino && (
                <circle cx={l.x} cy={l.y} r="6" fill="none" stroke="#d3c511" strokeWidth="2">
                  <animate attributeName="r" values="6;18" dur="1.4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite" />
                </circle>
              )}
              <circle
                cx={l.x}
                cy={l.y}
                r={esCasa ? 6.5 : 5}
                fill={esCasa || esDestino ? "#d3c511" : "#ebcad0"}
                stroke="#0a4834"
                strokeWidth="2"
              />
              {(esCasa || esDestino || l.slug === actual.desde.slug) && (
                <text
                  x={l.x}
                  y={l.y - 16}
                  textAnchor="middle"
                  className="fill-white text-[24px] font-bold"
                  stroke="#0a4834"
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  {l.nombre}
                </text>
              )}
            </g>
          );
        })}

        {/* El avión */}
        <g ref={avion} transform={`translate(${actual.desde.x} ${actual.desde.y})`}>
          <path d={AVION} fill="#ffffff" stroke="#0a4834" strokeWidth="1.2" transform="scale(2)" />
        </g>
      </svg>
    </div>
  );
}
