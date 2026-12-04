// Buscador rápido en una tarjeta
// blanca bien visible, con botones de búsquedas populares debajo.
// Se usa en la portada y en la página de destinos.
//  - q, tipo, region: rellenan los campos con la búsqueda actual.
//  - soloDestino: solo "¿A dónde quieres ir?" + Buscar (portada, lo más simple).
//  - compacto: campos en 2 columnas.
//    Sin compacto: todo en una sola fila en pantallas grandes.
//
// <Form> de Next.js funciona como un formulario normal: al enviar,
// va a /destinos con los filtros en la URL, por ejemplo:
// /destinos?q=cartagena&tipo=playa&region=colombia

import Form from "next/form";
import Link from "next/link";
import { Compass, Globe2, MapPin, Search } from "lucide-react";
import { experiencias } from "@/data/experiencias";
import Selector from "@/components/ui/Selector";
import BotonEnviar from "@/components/ui/BotonEnviar";

const regiones = [
  { valor: "colombia", texto: "Colombia" },
  { valor: "internacional", texto: "Internacional" },
];

// Atajos de un clic debajo del buscador
const populares = [
  { texto: "República Dominicana", enlace: "/destinos/punta-cana" },
  { texto: "Cartagena", enlace: "/destinos?q=cartagena" },
  { texto: "San Andrés", enlace: "/destinos?q=san+andres" },
  { texto: "Cruceros", enlace: "/destinos?tipo=cruceros" },
  { texto: "Playas", enlace: "/destinos?tipo=playa" },
  { texto: "Internacional", enlace: "/destinos?region=internacional" },
];

const etiqueta = "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-verde/60";
const campo = "rounded-2xl bg-rosa/25 px-4 py-3 transition focus-within:bg-rosa/45 focus-within:ring-2 focus-within:ring-verde/30";

export default function Buscador({ q = "", tipo = "", region = "", compacto = false, soloDestino = false }) {
  // Versión sencilla (portada): solo "¿A dónde quieres ir?" y el botón
  if (soloDestino) {
    return (
      <div>
        <Form
          action="/destinos"
          className="flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-2xl shadow-black/30 sm:flex-row sm:items-center"
        >
          <label className="flex flex-1 items-center gap-3 rounded-2xl px-3 py-2 sm:py-1">
            <MapPin size={24} className="shrink-0 text-verde" aria-hidden="true" />
            <span className="sr-only">Destino</span>
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="¿A dónde quieres ir?"
              className="w-full bg-transparent py-2 text-lg font-semibold text-verde outline-none placeholder:font-normal placeholder:text-negro/45"
            />
          </label>
          <BotonEnviar
            icono={<Search size={20} />}
            textoCargando="Buscando…"
            className="rounded-2xl bg-amarillo px-8 py-4 text-lg font-bold text-negro shadow-lg shadow-amarillo/30 enabled:hover:scale-[1.02] enabled:hover:brightness-105"
          >
            Buscar
          </BotonEnviar>
        </Form>
        <Populares />
      </div>
    );
  }

  return (
    <div>
      <Form
        action="/destinos"
        className={`grid gap-3 rounded-3xl bg-white p-4 shadow-2xl shadow-black/30 md:p-5 ${
          compacto ? "sm:grid-cols-2" : "md:grid-cols-[1.3fr_1fr_1fr_auto]"
        }`}
      >
        <label className={`${campo} ${compacto ? "sm:col-span-2" : ""}`}>
          <span className={etiqueta}>
            <MapPin size={14} /> Destino
          </span>
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="¿A dónde quieres ir?"
            className="mt-1 w-full bg-transparent text-lg font-semibold text-verde outline-none placeholder:font-normal placeholder:text-negro/40"
          />
        </label>

        <div className={campo}>
          <span className={etiqueta}>
            <Compass size={14} /> Experiencia
          </span>
          <Selector
            name="tipo"
            tema="claro"
            valorInicial={tipo}
            opciones={experiencias.map((exp) => ({ valor: exp.id, texto: exp.nombre }))}
          />
        </div>

        <div className={campo}>
          <span className={etiqueta}>
            <Globe2 size={14} /> Región
          </span>
          <Selector name="region" tema="claro" valorInicial={region} opciones={regiones} />
        </div>

        <BotonEnviar
          icono={<Search size={20} />}
          textoCargando="Buscando…"
          className={`rounded-2xl bg-amarillo px-8 py-4 text-lg font-bold text-negro shadow-lg shadow-amarillo/30 enabled:hover:scale-[1.02] enabled:hover:brightness-105 ${
            compacto ? "sm:col-span-2" : ""
          }`}
        >
          Buscar viaje
        </BotonEnviar>
      </Form>

      <Populares />
    </div>
  );
}

// Búsquedas populares (atajos de un clic)
function Populares() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-white/70">Populares:</span>
      {populares.map((p) => (
        <Link
          key={p.texto}
          href={p.enlace}
          className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm font-semibold text-white transition hover:border-amarillo hover:bg-amarillo hover:text-negro"
        >
          {p.texto}
        </Link>
      ))}
    </div>
  );
}
