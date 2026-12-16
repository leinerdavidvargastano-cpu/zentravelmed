// Página de detalle de un destino: /destinos/cartagena, /destinos/aruba, etc.
// La carpeta se llama [slug] (con corchetes): eso le dice a Next.js que esa
// parte de la URL cambia. El valor llega en "params.slug".

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Camera, Check, ChevronRight, MapPin, MessageCircle, Navigation, Plane } from "lucide-react";
import { destinos } from "@/data/destinos";
import { nombreExperiencia } from "@/data/experiencias";
import { creditoFoto, destinosParecidos, fotoDestino, obtenerDestino } from "@/lib/destinos";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { metadatosPagina } from "@/lib/seo";
import DestinoCard from "@/components/destinos/DestinoCard";
import Destacados from "@/components/destinos/Destacados";
import GuiaDestino from "@/components/destinos/GuiaDestino";
import { destacados } from "@/data/destacados";
import { galeriasDestinos } from "@/data/galerias";
import { palabrasDestino } from "@/data/palabras-clave";
import Galeria from "@/components/ui/Galeria";
import PromocionCard from "@/components/paquetes/PromocionCard";
import DatosPromociones from "@/components/paquetes/DatosPromociones";
import { promociones, promocionVencida } from "@/data/promociones";
import PreguntasFrecuentes from "@/components/ui/PreguntasFrecuentes";
import { preguntasDestinos, requisitosRevisados } from "@/data/preguntas";

// Crea todas las páginas de destinos de una vez al compilar (build).
// Así cada página ya está lista y abre al instante.
export function generateStaticParams() {
  return destinos.map((d) => ({ slug: d.slug }));
}

// Solo existen los destinos de la lista: cualquier otra URL (ej: /destinos/xyz)
// responde directamente "404 - no encontrado".
export const dynamicParams = false;

// Título y descripción de la pestaña (y de Google) para cada destino
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destino = obtenerDestino(slug);
  if (!destino) return { title: "Destino no encontrado" };
  return metadatosPagina({
    titulo: `Viajes a ${destino.nombre}: planes y paquetes`,
    descripcion: `${destino.descripcion}${imperdibles(destino)} Planes y paquetes a ${destino.nombre} desde Medellín con atención 100% humana. Cotiza gratis con Zen Travel Medellín.`,
    ruta: `/destinos/${destino.slug}/`,
    imagen: fotoDestino(destino),
    altImagen: textoFoto(destino),
    palabrasClave: palabrasDestino(destino),
  });
}

// " Imperdibles: Castillo San Felipe, Playas e islas y Gastronomía caribeña." (para Google)
function imperdibles(destino) {
  const lista = destacados[destino.slug]?.map((d) => d.titulo) ?? [];
  if (lista.length === 0) return "";
  return ` Imperdibles: ${lista.slice(0, -1).join(", ")} y ${lista.at(-1)}.`;
}

// Texto alternativo de la foto (lo leen Google Imágenes y los lectores de pantalla)
function textoFoto(destino) {
  const lugar = destino.region === "colombia" ? `${destino.zona}, Colombia` : destino.zona;
  return `${destino.nombre} (${lugar}): ${destino.descripcion}`;
}

// Lo que se puede armar en el plan (los mismos puntos de la página actual de la agencia)
const incluye = ["Hotel", "Desayuno", "Traslados", "Tours y City Tour", "Asesoría personalizada"];

export default async function DestinoPage({ params }) {
  const { slug } = await params;
  const destino = obtenerDestino(slug);
  if (!destino) notFound(); // muestra la página 404 si el slug no existe

  const credito = creditoFoto(destino);
  const parecidos = destinosParecidos(destino);
  const esColombia = destino.region === "colombia";
  const mensaje = `Hola, quiero cotizar un viaje a ${destino.nombre}.`;
  const galeria = galeriasDestinos[destino.slug];
  const preguntas = preguntasDestinos[destino.slug];
  const promos = promociones.filter((p) => p.destino === destino.slug && !promocionVencida(p));

  return (
    <main className="flex-1">
      {/* ---------- Portada con la foto grande ---------- */}
      <section className="esqueleto relative flex h-[60vh] min-h-96 items-end overflow-hidden">
        <Image
          src={fotoDestino(destino)}
          alt={textoFoto(destino)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Degradado para que el texto se lea */}
        <div className="absolute inset-0 bg-gradient-to-t from-negro/90 via-negro/30 to-negro/10" />

        <div className="relative w-full px-4 pb-10 md:px-10">
          {/* Migas de pan: Inicio > Destinos > Cartagena */}
          <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-white/75">
            <Link href="/" className="hover:text-rosa">Inicio</Link>
            <ChevronRight size={14} />
            <Link href="/destinos" className="hover:text-rosa">Destinos</Link>
            <ChevronRight size={14} />
            <span className="text-white">{destino.nombre}</span>
          </nav>

          <h1 className="mt-3 text-5xl font-bold text-rosa md:text-7xl">{destino.nombre}</h1>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-sm text-white backdrop-blur">
              <MapPin size={14} />
              {destino.zona}
            </span>
            <span className="rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
              {esColombia ? "Colombia" : "Internacional"}
            </span>
          </div>
        </div>

        {/* Crédito de la foto */}
        {credito && (
          <a
            href={credito.fuente}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 flex max-w-[60%] items-center gap-1 rounded-full bg-negro/60 px-3 py-1 text-xs text-white/80 backdrop-blur hover:text-white"
          >
            <Camera size={12} className="shrink-0" />
            <span className="truncate">
              Foto: {credito.autor} · {credito.licencia} · Wikimedia Commons
            </span>
          </a>
        )}
      </section>

      {/* ---------- Lo imperdible: 3 cosas destacadas (data/destacados.js) ----------
          Solo si el destino tiene; si no, quedaba una franja rosa vacía */}
      {destacados[destino.slug]?.length > 0 && (
        <section className="w-full bg-rosa/30 px-4 py-14 md:px-10">
          <Destacados destino={destino} />
        </section>
      )}

      {/* ---------- Promociones con precio para este destino (data/promociones.js) ---------- */}
      {promos.length > 0 && (
        <section className="w-full bg-gray-50 px-4 py-14 md:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Promociones vigentes</p>
            <h2 className="mt-1 text-3xl font-bold text-verde md:text-4xl">
              {promos.length === 1 ? "Promoción" : "Promociones"} a {destino.nombre}
            </h2>
            <DatosPromociones promociones={promos} pagina={`/destinos/${destino.slug}/`} />
            <div className="mt-8 space-y-8">
              {promos.map((p) => (
                <PromocionCard key={p.slug} promocion={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Galería de fotos (solo si el destino tiene, data/galerias.js) ---------- */}
      {galeria && (
        <section className="w-full bg-white px-4 py-14 md:px-10">
          <h2 className="text-3xl font-bold text-verde">Fotos de {destino.nombre}</h2>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">
            Así se ve tu próximo viaje. Haz clic en una foto para verla en grande.
          </p>
          <div className="mt-8">
            <Galeria fotos={galeria} />
          </div>
        </section>
      )}

      {/* ---------- Contenido ---------- */}
      <section className="grid w-full gap-10 px-4 py-14 md:px-10 lg:grid-cols-[1fr_380px]">
        {/* Columna izquierda: información */}
        <div>
          <h2 className="text-3xl font-bold text-verde">Sobre {destino.nombre}</h2>
          <p className="mt-4 max-w-2xl text-xl leading-relaxed text-negro/80">{destino.descripcion}</p>

          {/* Descripción, qué hacer y para quién es perfecto (data/guias.js) */}
          <GuiaDestino destino={destino} />

          {/* Experiencias: cada una lleva al catálogo filtrado */}
          <h3 className="mt-10 text-xl font-bold text-verde">Experiencias</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {destino.tipos.map((tipo) => (
              <li key={tipo}>
                <Link
                  href={`/destinos?tipo=${tipo}`}
                  className="boton block rounded-full bg-rosa/50 px-4 py-2 font-medium text-verde hover:bg-verde hover:text-rosa"
                >
                  {nombreExperiencia[tipo]}
                </Link>
              </li>
            ))}
          </ul>

          {/* Qué se puede incluir en el plan */}
          <h3 className="mt-10 text-xl font-bold text-verde">Arma tu plan con</h3>
          <ul className="mt-4 grid max-w-xl gap-3 sm:grid-cols-2">
            {incluye.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-verde text-rosa">
                  <Check size={15} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-500">
            Lo que incluye cada viaje depende del plan que elijas. Te lo detallamos en la cotización.
          </p>

          {/* Ver en el mapa (Google Maps) */}
          {destino.coordenadas && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${destino.coordenadas.join(",")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 font-semibold text-verde hover:underline"
            >
              <Navigation size={18} />
              Ver {destino.nombre} en Google Maps
            </a>
          )}
        </div>

        {/* Columna derecha: tarjeta para cotizar (se queda fija al bajar) */}
        <aside className="h-fit rounded-3xl bg-verde p-8 text-white shadow-xl lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold text-rosa">¿Te gustaría ir a {destino.nombre}?</h2>
          <p className="mt-3 text-white/80">
            Cuéntanos tus fechas y cuántas personas viajan. Te enviamos una propuesta a tu medida.
          </p>
          <Link
            href={`/cotizar?destino=${destino.slug}`}
            className="boton mt-6 flex items-center justify-center gap-2 rounded-xl bg-amarillo px-6 py-3 font-bold text-negro"
          >
            <Plane size={18} className="avion-despega" />
            Cotizar este destino
          </Link>
          <a
            href={enlaceWhatsApp(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="boton boton-contorno [--relleno:var(--color-rosa)] mt-3 flex items-center justify-center gap-2 rounded-xl border border-rosa px-6 py-3 font-semibold text-rosa hover:text-verde"
          >
            <MessageCircle size={18} />
            Preguntar por WhatsApp
          </a>
        </aside>
      </section>

      {/* ---------- Preguntas frecuentes del destino (data/preguntas.js) ---------- */}
      {preguntas && (
        <section className="w-full bg-rosa/30 px-4 py-14 md:px-10">
          <PreguntasFrecuentes
            preguntas={preguntas}
            titulo={`Preguntas frecuentes sobre viajar a ${destino.nombre}`}
            className="mx-auto max-w-4xl"
          />
          <p className="mx-auto mt-4 max-w-4xl text-sm text-gray-500">
            Requisitos revisados en {requisitosRevisados}. Pueden cambiar: te confirmamos los vigentes al cotizar tu viaje.
          </p>
        </section>
      )}

      {/* ---------- Destinos parecidos ---------- */}
      {parecidos.length > 0 && (
        <section className="w-full bg-gray-50 px-4 py-14 md:px-10">
          <h2 className="text-3xl font-bold text-verde">También te puede gustar</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {parecidos.map((d) => (
              <DestinoCard key={d.slug} destino={d} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
