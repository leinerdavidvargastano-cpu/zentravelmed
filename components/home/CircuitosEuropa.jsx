// Sección "Circuitos por Europa" en la portada: el afiche de la promoción
// Fantasía en Europa y los países que recorren los circuitos.
// El afiche está en data/galerias.js (fotoFantasiaEuropa).

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Route } from "lucide-react";
import DestinoCard from "@/components/destinos/DestinoCard";
import { fotoFantasiaEuropa } from "@/data/galerias";
import { miniatura, obtenerDestino } from "@/lib/destinos";

const paises = ["espana", "francia", "italia", "alemania"].map(obtenerDestino).filter(Boolean);

export default function CircuitosEuropa() {
  return (
    <section className="fondo-viaje w-full px-4 py-20 md:px-10">
      <p className="inline-flex items-center gap-2 rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
        <Route size={16} />
        Circuitos por Europa
      </p>
      <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-rosa md:text-5xl">
        Recorre varios países de Europa en un solo viaje
      </h2>
      <p className="mt-4 max-w-3xl text-lg text-white/80">
        Circuitos con salidas garantizadas todo el año: hoteles, traslados y asesoría antes y
        durante el viaje. Madrid, Barcelona, París, Roma, Florencia, Venecia, Zúrich y más, con todo
        organizado de principio a fin.
      </p>

      {/* Afiche a la izquierda solo en pantallas grandes: en las medianas las
          tarjetas quedarían muy angostas, así que el afiche va arriba */}
      <div className="mt-10 grid items-start gap-8 xl:grid-cols-[320px_1fr]">
        {/* Afiche de la promoción */}
        <Link
          href="/paquetes"
          className="mx-auto block w-72 overflow-hidden rounded-3xl shadow-2xl shadow-black/50 transition hover:scale-[1.02] md:w-80"
        >
          <Image
            src={miniatura(fotoFantasiaEuropa.foto)}
            alt={fotoFantasiaEuropa.alt}
            width={fotoFantasiaEuropa.ancho}
            height={fotoFantasiaEuropa.alto}
            loading="lazy"
            sizes="320px"
            className="h-auto w-full"
          />
        </Link>

        {/* Países del circuito */}
        <div data-revelar="cascada" className="grid gap-6 sm:grid-cols-2">
          {paises.map((d) => (
            <DestinoCard key={d.slug} destino={d} />
          ))}
        </div>
      </div>

      <Link
        href="/paquetes"
        className="boton mt-10 inline-flex items-center gap-2 rounded-xl bg-amarillo px-6 py-3 font-semibold text-negro"
      >
        Ver circuitos y paquetes a Europa
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}
