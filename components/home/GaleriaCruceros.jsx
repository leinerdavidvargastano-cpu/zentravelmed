// Sección "Así se vive un crucero": fotos de la vida a bordo en Royal
// Caribbean y de los barcos Celebrity. Va justo después de "Cruceros".
// Las fotos y sus textos están en data/galerias.js.

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Galeria from "@/components/ui/Galeria";
import { barcosCelebrity, fotosRoyalCaribbean } from "@/data/galerias";

export default function GaleriaCruceros() {
  return (
    <section className="w-full bg-white px-4 py-20 md:px-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">
        Galería de cruceros
      </p>
      <h2 className="mt-2 text-4xl font-bold text-verde md:text-5xl">Así se vive un crucero</h2>
      <p className="mt-3 max-w-3xl text-lg text-gray-600">
        Parques acuáticos, piscinas con vista al mar, shows para los niños y noches inolvidables.
        Viajes en crucero por el Caribe con Royal Caribbean para familias, parejas y grupos de amigos.
      </p>

      <div className="mt-10">
        <Galeria fotos={fotosRoyalCaribbean.slice(0, 6)} />
      </div>

      <h3 className="mt-16 text-3xl font-bold text-verde">Barcos de Celebrity Cruises</h3>
      <p className="mt-3 max-w-3xl text-lg text-gray-600">
        Cruceros premium de las clases Edge y Millennium, y el Celebrity Flora para explorar
        las islas Galápagos.
      </p>
      <div className="mt-8">
        <Galeria fotos={barcosCelebrity} aspecto="aspect-[1200/629]" />
      </div>

      <Link
        href="/destinos/cruceros-caribe"
        className="mt-10 inline-flex items-center gap-2 rounded-xl bg-amarillo px-6 py-3 font-semibold text-negro hover:brightness-110"
      >
        Ver más fotos de cruceros
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}
