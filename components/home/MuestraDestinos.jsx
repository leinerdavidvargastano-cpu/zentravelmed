// Muestra de destinos en la portada: unas cuantas tarjetas de un tema
// (ej. islas del Caribe) para que la gente vea qué hay sin tener que entrar
// al catálogo. Abajo, un botón lleva al catálogo ya filtrado.
//
// Uso:
//   <MuestraDestinos etiqueta="Caribe" titulo="..." texto="..."
//     slugs={["punta-cana", "aruba"]} enlace="/destinos?tipo=playa" textoEnlace="Ver todas las playas" />

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DestinoCard from "@/components/destinos/DestinoCard";
import { obtenerDestino } from "@/lib/destinos";

export default function MuestraDestinos({ etiqueta, titulo, texto, slugs, enlace, textoEnlace, fondo = "bg-white" }) {
  // Si un slug no existe en data/destinos.js, simplemente no se muestra
  const lista = slugs.map(obtenerDestino).filter(Boolean);

  return (
    <section className={`w-full px-4 py-20 md:px-10 ${fondo}`}>
      <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">{etiqueta}</p>
      <h2 className="mt-2 text-4xl font-bold text-verde md:text-5xl">{titulo}</h2>
      <p className="mt-3 max-w-3xl text-lg text-gray-600">{texto}</p>

      <div data-revelar="cascada" className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {lista.map((d) => (
          <DestinoCard key={d.slug} destino={d} />
        ))}
      </div>

      <Link
        href={enlace}
        className="boton mt-10 inline-flex items-center gap-2 rounded-xl bg-amarillo px-6 py-3 font-semibold text-negro"
      >
        {textoEnlace}
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}
