"use client";
// Mapamundi de puntos de la página /destinos que sigue a la búsqueda.
//
//  - Sin filtros: se ve el mundo entero con todos los destinos.
//  - Con una búsqueda (?q=, ?tipo=, ?region=): el mapa "vuela" hasta donde
//    quedan los destinos encontrados y los marca en amarillo con su nombre.
//    Los demás destinos quedan como puntos tenues para dar contexto.
//
// Usa el mismo dibujo que el mapa de la portada (data/mapa-mundi.js).
// El acercamiento se hace cambiando el "viewBox" del SVG poco a poco.
// Al acercarse, los puntos cada 2° se desvanecen y aparecen los de cada 1°
// (data/mapa-mundi-fino.js), para que costas e islas se vean mejor.
// Los puntos y letras se escalan al revés del zoom para que se vean
// siempre del mismo tamaño en pantalla.

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { destinos as todos } from "@/data/destinos";
import { MAPA, PUNTOS_TIERRA, aPunto } from "@/data/mapa-mundi";
import { PUNTOS_TIERRA_FINOS, SEPARACION_FINA } from "@/data/mapa-mundi-fino";

const VERDE = "#0a4834";
const ROSA = "#ebcad0";
const AMARILLO = "#d3c511";

const MUNDO = { x: 0, y: 0, w: MAPA.ancho, h: MAPA.alto };
const PROPORCION = MAPA.alto / MAPA.ancho;
const ANCHO_MINIMO = 210; // zoom máximo (≈ 52° de longitud a lo ancho)
const MARGEN = 45; // espacio alrededor de los destinos encontrados
const MAX_NOMBRES = 8; // con más resultados, el nombre sale al pasar el mouse
const MAX_LISTA = 6; // hasta cuántos nombres se listan bajo el mapa
const DURACION_MS = 1100;

// Destinos con coordenadas, ya convertidos a posición en el dibujo
const ubicados = todos
  .filter((d) => d.coordenadas)
  .map((d) => {
    const [x, y] = aPunto(d.coordenadas);
    return { slug: d.slug, nombre: d.nombre, x, y };
  });

const limitar = (v, min, max) => Math.min(Math.max(v, min), max);
const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Rectángulo del mapa que encierra a todos los lugares de la lista
function encuadre(lugares) {
  if (lugares.length === 0) return MUNDO;
  const xs = lugares.map((l) => l.x);
  const ys = lugares.map((l) => l.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys) - 18; // un poco más arriba: ahí va el nombre
  const maxY = Math.max(...ys);

  let w = Math.max(maxX - minX + MARGEN * 2, ANCHO_MINIMO);
  let h = Math.max(maxY - minY + MARGEN * 2, ANCHO_MINIMO * PROPORCION);
  // Mantener la forma del mapa (sin estirarlo)
  if (h / w > PROPORCION) w = h / PROPORCION;
  else h = w * PROPORCION;
  if (w >= MAPA.ancho * 0.85) return MUNDO;

  return {
    x: limitar((minX + maxX) / 2 - w / 2, 0, MAPA.ancho - w),
    y: limitar((minY + maxY) / 2 - h / 2, 0, MAPA.alto - h),
    w,
    h,
  };
}

// Mueve la vista del mapa con una animación suave hasta "objetivo"
function useVistaAnimada(objetivo) {
  const [vista, setVista] = useState(MUNDO);
  const actual = useRef(MUNDO);

  useEffect(() => {
    const desde = actual.current;
    const poner = (v) => {
      actual.current = v;
      setVista(v);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      poner(objetivo);
      return;
    }
    let inicio = null;
    let cuadro;
    const paso = (ahora) => {
      inicio ??= ahora;
      const p = suave(Math.min(1, (ahora - inicio) / DURACION_MS));
      poner({
        x: desde.x + (objetivo.x - desde.x) * p,
        y: desde.y + (objetivo.y - desde.y) * p,
        w: desde.w + (objetivo.w - desde.w) * p,
        h: desde.h + (objetivo.h - desde.h) * p,
      });
      if (p < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(cuadro);
  }, [objetivo]);

  return vista;
}

export default function MapaBusqueda({ resultado, filtrado }) {
  const [encima, setEncima] = useState(null); // destino bajo el mouse

  // Slugs encontrados que se pueden ubicar en el mapa
  const clave = resultado.map((d) => d.slug).join(",");
  const { marcados, objetivo } = useMemo(() => {
    const slugs = new Set(clave.split(","));
    const marcados = filtrado ? ubicados.filter((u) => slugs.has(u.slug)) : [];
    return { marcados, objetivo: filtrado ? encuadre(marcados) : MUNDO };
  }, [clave, filtrado]);

  const vista = useVistaAnimada(objetivo);
  const s = vista.w / MAPA.ancho; // 1 = mundo entero; menos = más zoom
  // 0 = solo puntos cada 2°, 1 = solo puntos cada 1° (cambia entre s 0,75 y 0,5)
  const finos = limitar((0.75 - s) / 0.25, 0, 1);
  const marcadosSet = new Set(marcados.map((m) => m.slug));

  // Nombres fijos: solo los que caben sin taparse entre sí (los lugares muy
  // cercanos, como los del Eje Cafetero, muestran su nombre al pasar el mouse)
  const conNombre = new Set();
  if (marcados.length <= MAX_NOMBRES) {
    const cajas = [];
    for (const m of marcados) {
      const ancho = m.nombre.length * 11 * s;
      const caja = { x1: m.x - ancho / 2, x2: m.x + ancho / 2, y1: m.y - 36 * s, y2: m.y + 6 * s };
      const choca = cajas.some((c) => caja.x1 < c.x2 && caja.x2 > c.x1 && caja.y1 < c.y2 && caja.y2 > c.y1);
      if (!choca) {
        cajas.push(caja);
        conNombre.add(m.slug);
      }
    }
  }

  // Texto bajo el mapa
  let leyenda;
  if (!filtrado) leyenda = `${ubicados.length} destinos en el mapa · toca un punto para verlo`;
  else if (resultado.length === 0) leyenda = "No hay destinos para esta búsqueda";
  else if (marcados.length === 0) leyenda = "Estos viajes recorren varios puertos, por eso no tienen un solo punto";
  else if (marcados.length === 1) leyenda = `Aquí queda ${marcados[0].nombre}`;
  else if (marcados.length <= MAX_LISTA)
    leyenda = `${marcados.length} destinos disponibles: ${marcados.map((m) => m.nombre).join(", ")}`;
  else leyenda = `${marcados.length} destinos disponibles para tu búsqueda`;

  const nombre = (l, destacado) => (
    <text
      x={l.x}
      y={l.y - 14 * s}
      textAnchor="middle"
      fontSize={(destacado ? 21 : 18) * s}
      fontWeight="700"
      fill="#ffffff"
      stroke={VERDE}
      strokeWidth={5 * s}
      paintOrder="stroke"
      className="pointer-events-none select-none"
    >
      {l.nombre}
    </text>
  );

  return (
    <div className="relative w-full rounded-[2rem] bg-verde/75 p-3 ring-1 ring-white/10 backdrop-blur-[2px] sm:p-5">
      <svg
        viewBox={`${vista.x} ${vista.y} ${vista.w} ${vista.h}`}
        className="h-auto w-full rounded-2xl"
        style={{ aspectRatio: `${MAPA.ancho} / ${MAPA.alto}` }}
        role="group"
        aria-label={
          marcados.length > 0
            ? `Mapa con los destinos encontrados: ${marcados.map((m) => m.nombre).join(", ")}`
            : "Mapa con todos nuestros destinos"
        }
      >
        {/* Tierra lejos: un punto cada 2° (se desvanece al acercarse) */}
        {finos < 1 && (
          <path
            d={PUNTOS_TIERRA}
            stroke={ROSA}
            strokeOpacity={0.5 * (1 - finos)}
            strokeWidth={3.6 * s ** 0.35}
            strokeLinecap="round"
          />
        )}

        {/* Tierra cerca: un punto cada 1°. Cada línea punteada es una fila de puntos */}
        {finos > 0 && (
          <path
            d={PUNTOS_TIERRA_FINOS}
            fill="none"
            stroke={ROSA}
            strokeOpacity={0.6 * finos}
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeDasharray={`0 ${SEPARACION_FINA}`}
          />
        )}

        {/* Todos los destinos: los encontrados en amarillo, el resto tenue */}
        {ubicados.map((l) => {
          const marcado = marcadosSet.has(l.slug);
          const tenue = filtrado && !marcado;
          return (
            <Link
              key={l.slug}
              href={`/destinos/${l.slug}`}
              aria-label={`Ver ${l.nombre}`}
              onMouseEnter={() => setEncima(l.slug)}
              onMouseLeave={() => setEncima(null)}
              onFocus={() => setEncima(l.slug)}
              onBlur={() => setEncima(null)}
              className="cursor-pointer outline-none"
            >
              {/* Área para tocar más grande que el punto */}
              <circle cx={l.x} cy={l.y} r={12 * s} fill="transparent" />
              {marcado && marcados.length <= 3 && (
                <circle cx={l.x} cy={l.y} r={6 * s} fill="none" stroke={AMARILLO} strokeWidth={2 * s}>
                  <animate attributeName="r" values={`${6 * s};${20 * s}`} dur="1.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite" />
                </circle>
              )}
              <circle
                cx={l.x}
                cy={l.y}
                r={(marcado ? 6 : tenue ? 3 : 4.5) * s * (encima === l.slug ? 1.4 : 1)}
                fill={marcado ? AMARILLO : ROSA}
                fillOpacity={tenue ? 0.45 : 1}
                stroke={VERDE}
                strokeWidth={(tenue ? 1 : 2) * s}
              />
            </Link>
          );
        })}

        {/* Nombres encima de todo (para que ningún punto los tape) */}
        {marcados
          .filter((m) => conNombre.has(m.slug) && m.slug !== encima)
          .map((m) => (
            <g key={`nombre-${m.slug}`}>{nombre(m, true)}</g>
          ))}
        {encima && nombre(ubicados.find((u) => u.slug === encima), marcadosSet.has(encima))}
      </svg>

      <p className="mt-3 flex items-center gap-2 px-1 text-sm font-semibold text-white/80" aria-live="polite">
        <MapPin size={16} className="shrink-0 text-amarillo" aria-hidden="true" />
        {leyenda}
      </p>
    </div>
  );
}
