// Página /paquetes: las promociones con afiche (data/promociones.js) y los
// paquetes y circuitos por Europa (data/paquetes.js).

import Image from "next/image";
import Link from "next/link";
import { Globe2, MessageCircle, ShieldCheck, TreePalm } from "lucide-react";
import { paquetes } from "@/data/paquetes";
import { promociones, promocionVencida } from "@/data/promociones";
import PaqueteCard from "@/components/paquetes/PaqueteCard";
import PromocionCard from "@/components/paquetes/PromocionCard";
import DatosPromociones from "@/components/paquetes/DatosPromociones";
import NoEncuentras from "@/components/ui/NoEncuentras";
import { metadatosPagina } from "@/lib/seo";
import { fotoFantasiaEuropa } from "@/data/galerias";
import { palabrasClave } from "@/data/palabras-clave";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { miniatura } from "@/lib/destinos";

export const metadata = metadatosPagina({
  titulo: "Paquetes turísticos y promociones desde Medellín",
  descripcion:
    "Promociones de viaje con precio: Brasil, Argentina, Cuba, Ciudad de México, Panamá, España y San Andrés. Además, Fantasía en Europa de 17 días y planes a España, Alemania y Francia con hotel, traslados y asesoría.",
  ruta: "/paquetes/",
  palabrasClave: palabrasClave.paquetes,
});

// Las vencidas se quitan al compilar (y en el navegador, con SoloVigente)
const vigentes = promociones.filter((p) => !promocionVencida(p));
const internacionales = vigentes.filter((p) => p.region === "internacional");
const nacionales = vigentes.filter((p) => p.region === "colombia");

// Encabezado de cada grupo de promociones
function TituloGrupo({ id, icono: Icono, titulo, texto }) {
  return (
    <div id={id} className="scroll-mt-28">
      <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-verde/70">
        <Icono size={16} />
        Promociones vigentes
      </p>
      <h2 className="mt-1 text-3xl font-bold text-verde md:text-4xl">{titulo}</h2>
      <p className="mt-3 max-w-2xl text-lg text-gray-600">{texto}</p>
    </div>
  );
}

export default function PaquetesPage() {
  return (
    <main className="flex-1">
      {/* Datos para Google: cada promoción con su afiche, precio y destino */}
      <DatosPromociones promociones={vigentes} pagina="/paquetes/" />

      <section className="fondo-viaje w-full px-4 py-14 md:px-10">
        <p className="inline-block rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
          Promociones con precio
        </p>
        <h1 className="mt-4 text-5xl font-bold text-rosa md:text-6xl">
          Paquetes turísticos <span className="block text-3xl text-white md:text-4xl">y promociones desde Medellín</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          Brasil, Argentina, Cuba, México, Panamá, España y San Andrés con precio, fechas y todo lo
          que incluye. También circuitos por Europa. Elige el tuyo y te armamos la cotización.
        </p>
        <nav aria-label="Secciones" className="mt-6 flex flex-wrap gap-3">
          {internacionales.length > 0 && (
            <a href="#internacionales" className="boton rounded-full bg-rosa px-4 py-2 text-sm font-semibold text-verde">
              Promociones internacionales
            </a>
          )}
          {nacionales.length > 0 && (
            <a href="#colombia" className="boton rounded-full bg-rosa px-4 py-2 text-sm font-semibold text-verde">
              Promociones en Colombia
            </a>
          )}
          <a href="#europa" className="boton rounded-full border border-rosa px-4 py-2 text-sm font-semibold text-rosa">
            Circuitos por Europa
          </a>
        </nav>
      </section>

      {/* ---------- Promociones internacionales (data/promociones.js) ---------- */}
      {internacionales.length > 0 && (
        <section className="w-full bg-gray-50 px-4 py-14 md:px-10">
          <div>
            <TituloGrupo
              id="internacionales"
              icono={Globe2}
              titulo="Promociones internacionales"
              texto="Toca el afiche para verlo completo. Abajo de cada uno está toda la información para que la leas con calma."
            />
            <div className="mt-8 space-y-8">
              {internacionales.map((p) => (
                <PromocionCard key={p.slug} promocion={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Promociones en Colombia ---------- */}
      {nacionales.length > 0 && (
        <section className="w-full bg-rosa/30 px-4 py-14 md:px-10">
          <div>
            <TituloGrupo
              id="colombia"
              icono={TreePalm}
              titulo="Promociones en Colombia"
              texto="Planes con tiquetes, hotel y alimentación incluidos. Los cupos son limitados."
            />
            <div className="mt-8 space-y-8">
              {nacionales.map((p) => (
                <PromocionCard key={p.slug} promocion={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="europa" className="w-full scroll-mt-28 bg-gray-50 px-4 py-14 md:px-10">
        <h2 className="text-3xl font-bold text-verde md:text-4xl">Paquetes a Europa</h2>
        <p className="mt-3 max-w-2xl text-lg text-gray-600">
          Paquetes para conocer un país a fondo. Fechas, hoteles y precio se arman a tu medida.
        </p>
        <div data-revelar="cascada" className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
