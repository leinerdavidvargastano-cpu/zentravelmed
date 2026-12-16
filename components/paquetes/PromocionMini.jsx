// Tarjeta pequeña de una promoción (para la franja de /destinos): el afiche,
// el nombre, el precio "desde" y un enlace a la ficha completa en /paquetes.

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { afichePequeno, formatoPrecio } from "@/data/promociones";
import SoloVigente from "@/components/paquetes/SoloVigente";

export default function PromocionMini({ promocion: p }) {
  const ficha = `/paquetes#${p.slug}`;
  const duracion = p.duracion || p.opciones.map((o) => o.duracion).filter(Boolean)[0];

  return (
    <SoloVigente promocion={p}>
      <article className="group flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <Link href={ficha} className="esqueleto relative block h-80 overflow-hidden bg-negro" aria-label={`Ver la promoción ${p.titulo}`}>
          <Image
            src={afichePequeno(p)}
            alt={`Afiche de la promoción ${p.titulo}${p.subtitulo ? ` (${p.subtitulo})` : ""}`}
            fill
            sizes="256px"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
          {p.aviso && (
            <span className="absolute left-3 top-3 rounded-full bg-amarillo px-3 py-1 text-xs font-bold text-negro">
              {p.aviso}
            </span>
          )}
        </Link>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-bold leading-tight text-verde">{p.titulo}</h3>
          {p.subtitulo && <p className="mt-0.5 line-clamp-1 text-sm text-negro/60">{p.subtitulo}</p>}
          <p className="mt-3 text-sm text-negro/60">
            Desde <strong className="text-xl text-verde">{formatoPrecio(p.precio.valor, p.precio.moneda)}</strong>
          </p>
          {duracion && (
            <p className="mt-1 flex items-center gap-1.5 text-sm text-negro/70">
              <CalendarDays size={14} className="text-verde" />
              {p.opciones.length > 1 && !p.duracion ? `${p.opciones.length} planes, desde ${duracion}` : duracion}
            </p>
          )}
          <Link
            href={ficha}
            className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-verde hover:underline"
          >
            Ver la ficha completa
            <ArrowRight size={14} className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </SoloVigente>
  );
}
