// Página /paquetes: los paquetes turísticos de la agencia.
// Los datos están en data/paquetes.js.

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { paquetes } from "@/data/paquetes";
import PaqueteCard from "@/components/paquetes/PaqueteCard";
import NoEncuentras from "@/components/ui/NoEncuentras";
import { metadatosPagina } from "@/lib/seo";
import { fotoFantasiaEuropa } from "@/data/galerias";
import { palabrasClave } from "@/data/palabras-clave";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { miniatura } from "@/lib/destinos";

export const metadata = metadatosPagina({
  titulo: "Paquetes turísticos a Europa desde Medellín",
  descripcion:
    "Paquetes turísticos a Europa desde Medellín: Fantasía en Europa de 17 días por España, Francia, Italia y Suiza, y planes a España, Alemania y Francia con hotel, traslados y asesoría.",
  ruta: "/paquetes/",
  palabrasClave: palabrasClave.paquetes,
});

export default function PaquetesPage() {
  return (
    <main className="flex-1">
      <section className="fondo-viaje w-full px-4 py-14 md:px-10">
        <p className="inline-block rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
          Circuitos por Europa
        </p>
        <h1 className="mt-4 text-5xl font-bold text-rosa md:text-6xl">
          Paquetes turísticos <span className="block text-3xl text-white md:text-4xl">a Europa desde Medellín</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          Circuitos que recorren varios países en un solo viaje, con salidas garantizadas, y
          paquetes para conocer un país a fondo. Elige el tuyo y te armamos la cotización con tus fechas.
        </p>
      </section>

      <section className="w-full bg-gray-50 px-4 py-14 md:px-10">
        <div data-revelar="cascada" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {paquetes.map((p) => (
            <PaqueteCard key={p.slug} paquete={p} />
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-gray-500">
          <ShieldCheck size={16} className="text-verde" />
          Fechas, hoteles y precios se ajustan a tu viaje en la cotización.
        </p>

        <NoEncuentras
          texto="¿Quieres otro país, más ciudades o un viaje a tu medida? Lo armamos contigo."
          mensaje="Hola, quiero un paquete a la medida. Me gustaría viajar a:"
        />
      </section>

      {/* ---------- Promoción: Fantasía en Europa (afiche) ---------- */}
      <section className="fondo-viaje w-full px-4 py-16 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="inline-block rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
              Promoción temporada 2026
            </p>
            <h2 className="mt-4 text-4xl font-bold text-rosa md:text-5xl">Fantasía en Europa: 17 días</h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">
              Un circuito por España, Francia, Italia y Suiza visitando Madrid, Barcelona, la Costa
              Azul, Roma, Florencia, Venecia, Zúrich, París y Burdeos. Incluye audiencia papal y
              tiene salidas garantizadas todo el año.
            </p>
            <p className="mt-4 text-2xl font-bold text-amarillo">Desde USD 2.265 por persona</p>
            <p className="text-sm text-white/60">
              En habitación doble. Precio de referencia sujeto a disponibilidad y cambios.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/cotizar?destino=francia"
                className="boton rounded-xl bg-amarillo px-6 py-3 font-semibold text-negro"
              >
                Cotizar Fantasía en Europa
              </Link>
              <a
                href={enlaceWhatsApp("Hola, quiero información del plan Fantasía en Europa de 17 días.")}
                target="_blank"
                rel="noopener noreferrer"
                className="boton boton-contorno [--relleno:var(--color-rosa)] inline-flex items-center gap-2 rounded-xl border border-rosa px-6 py-3 font-semibold text-rosa hover:text-verde"
              >
                <MessageCircle size={18} />
                Preguntar por WhatsApp
              </a>
            </div>
          </div>

          <a
            href={fotoFantasiaEuropa.foto}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto block w-72 overflow-hidden rounded-3xl shadow-2xl shadow-black/50 md:w-80"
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
          </a>
        </div>
      </section>

      {/* Texto para Google */}
      <section className="w-full bg-white px-4 py-16 md:px-10">
        <div className="mx-auto max-w-4xl space-y-4 text-lg leading-relaxed text-negro/75">
          <h2 className="text-3xl font-bold text-verde md:text-4xl">Viaja a Europa con todo organizado</h2>
          <p>
            Nuestros paquetes turísticos a España, Alemania y Francia están pensados para que viajes
            tranquilo: incluyen hotel, desayuno, traslados, city tour y la asesoría de una persona
            real durante todo el viaje. Tú eliges las fechas y nosotros armamos el resto.
          </p>
          <h3 className="pt-2 text-xl font-bold text-verde">¿Para quién son estos paquetes?</h3>
          <p>
            Son ideales para tu primer viaje a Europa, para lunas de miel, viajes en pareja y
            familias que quieren conocer las grandes ciudades sin preocuparse por la logística.
            También podemos combinar varios países en un mismo viaje.
          </p>
          <h3 className="pt-2 text-xl font-bold text-verde">¿Quieres otro destino?</h3>
          <p>
            Además de Europa, organizamos viajes a{" "}
            <Link href="/destinos?region=internacional" className="font-semibold text-verde underline">destinos internacionales</Link>{" "}
            como Cancún, Punta Cana o Miami, y planes por{" "}
            <Link href="/destinos?region=colombia" className="font-semibold text-verde underline">toda Colombia</Link>.
            Si buscas algo especial,{" "}
            <Link href="/cotizar" className="font-semibold text-verde underline">cotiza tu viaje a la medida</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
