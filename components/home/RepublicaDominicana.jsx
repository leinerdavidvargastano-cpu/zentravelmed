// Sección destacada "República Dominicana": el destino que más piden hoy.
// Va arriba en la portada, justo después de las experiencias, con fotos
// reales del hotel (Bahia Principe Grand Turquesa) y botones para cotizar.
// Las fotos y sus textos están en data/galerias.js (fotosPuntaCana).

import Image from "next/image";
import Link from "next/link";
import { Check, Flame, MessageCircle } from "lucide-react";
import { fotosPuntaCana } from "@/data/galerias";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { miniatura } from "@/lib/destinos";

const ventajas = [
  "Hoteles todo incluido frente al mar",
  "Planes en familia, en pareja y en grupo",
  "Vuelos, traslados y hotel en un solo plan",
];

// Mosaico: una foto grande y dos pequeñas
const [grande, ...pequenas] = [fotosPuntaCana[0], fotosPuntaCana[3], fotosPuntaCana[5]];

export default function RepublicaDominicana() {
  return (
    <section className="w-full bg-rosa/30 px-4 py-20 md:px-10">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* Texto */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
            <Flame size={16} />
            El destino del momento
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight text-verde md:text-6xl">
            República Dominicana
            <span className="block text-2xl text-negro/70 md:text-3xl">Punta Cana todo incluido desde Medellín</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-negro/75">
            Playas de arena blanca, mar turquesa y resorts donde todo está incluido: comidas,
            bebidas, piscinas y actividades. Te armamos el plan completo a Punta Cana, con hoteles
            como el Bahia Principe Grand Turquesa, para que solo te preocupes por descansar.
          </p>

          <ul className="mt-6 space-y-3">
            {ventajas.map((v) => (
              <li key={v} className="flex items-center gap-3 text-negro/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-verde text-rosa">
                  <Check size={14} strokeWidth={3} />
                </span>
                {v}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/destinos/punta-cana"
              className="boton rounded-xl bg-verde px-6 py-3 font-semibold text-rosa hover:bg-amarillo hover:text-negro"
            >
              Ver planes a Punta Cana
            </Link>
            <a
              href={enlaceWhatsApp("Hola, quiero cotizar un viaje a República Dominicana (Punta Cana).")}
              target="_blank"
              rel="noopener noreferrer"
              className="boton boton-contorno [--relleno:var(--color-verde)] inline-flex items-center gap-2 rounded-xl border-2 border-verde px-6 py-3 font-semibold text-verde hover:text-rosa"
            >
              <MessageCircle size={18} />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>

        {/* Fotos: una grande arriba y dos abajo. Cada una lleva a Punta Cana */}
        <Link href="/destinos/punta-cana" data-revelar="cascada" className="grid grid-cols-2 gap-4" aria-label="Ver fotos y planes de Punta Cana">
          <Foto foto={grande} className="col-span-2 aspect-[16/9]" />
          {pequenas.map((f) => (
            <Foto key={f.foto} foto={f} className="aspect-square" />
          ))}
        </Link>
      </div>
    </section>
  );
}

function Foto({ foto, className }) {
  return (
    <div className={`esqueleto group relative overflow-hidden rounded-3xl shadow-lg ${className}`}>
      <Image
        src={miniatura(foto.foto)}
        alt={foto.alt}
        fill
        loading="lazy"
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}
