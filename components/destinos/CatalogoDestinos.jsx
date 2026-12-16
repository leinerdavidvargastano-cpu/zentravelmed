"use client";
// Catálogo de destinos: buscador, tarjetas y "Cargar más".
// Lee de la URL los filtros (?q=...&tipo=...&region=...) y cuántas tarjetas
// mostrar en cada grupo (?colombia=24&internacional=12).
// Como la página es estática, la URL se lee EN EL NAVEGADOR con
// useSearchParams() y el filtrado también se hace aquí.

import { useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, SearchX, Tag, X } from "lucide-react";
import Buscador from "@/components/ui/Buscador";
import DestinoCard from "@/components/destinos/DestinoCard";
import BotonCargarMas from "@/components/destinos/BotonCargarMas";
import MapaBusqueda from "@/components/destinos/MapaBusqueda";
import PromocionMini from "@/components/paquetes/PromocionMini";
import { promociones, promocionVencida } from "@/data/promociones";
import { filtrarDestinos } from "@/lib/destinos";
import NoEncuentras from "@/components/ui/NoEncuentras";
import { enlaceWhatsApp } from "@/lib/whatsapp";

// Cuántas tarjetas se muestran al inicio y cuántas más con cada "Cargar más"
const POR_PAGINA = 12;

// Convierte el número de la URL en un número válido (12, 24, 36...).
// Si viene vacío o algo raro (ej: "abc" o "-5"), usa 12.
function leerCantidad(valor) {
  const n = Number.parseInt(valor, 10);
  return Number.isFinite(n) && n > 0 ? n : POR_PAGINA;
}

// Un grupo de tarjetas con su título y su botón "Cargar más"
function Grupo({ titulo, lista, mostrar, enlaceMas }) {
  if (lista.length === 0) return null;
  const visibles = lista.slice(0, mostrar); // solo las primeras "mostrar"
  const restantes = lista.length - visibles.length;

  return (
    <div className="mt-12 first:mt-0">
      <h2 className="text-3xl font-bold text-verde">
        {titulo} <span className="text-lg font-medium text-gray-500">
          · {lista.length} {lista.length === 1 ? "destino" : "destinos"}
        </span>
      </h2>
      <div data-revelar="cascada" className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {visibles.map((destino) => (
          <DestinoCard key={destino.slug} destino={destino} />
        ))}
      </div>

      {/* Contador y botón: solo si quedan destinos por ver */}
      {restantes > 0 && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <p className="text-sm text-gray-500">
            Mostrando {visibles.length} de {lista.length}
          </p>
          <BotonCargarMas href={enlaceMas} restantes={restantes} />
        </div>
      )}
    </div>
  );
}

// Franja con las promociones internacionales de los destinos encontrados
// (sin filtros salen todas). Se desliza de lado; cada tarjeta lleva a su
// ficha completa en /paquetes. Las flechas ‹ › mueven la franja (en el
// celular se desliza con el dedo).
function PromocionesInternacionales({ destinos }) {
  const franja = useRef(null);
  const mover = (sentido) =>
    franja.current?.scrollBy({ left: sentido * franja.current.clientWidth * 0.8, behavior: "smooth" });
  const slugs = new Set(destinos.map((d) => d.slug));
  const lista = promociones.filter(
    (p) => p.region === "internacional" && slugs.has(p.destino) && !promocionVencida(p)
  );
  if (lista.length === 0) return null;

  return (
    <div className="mt-14 rounded-3xl bg-verde px-5 py-8 shadow-xl md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-amarillo">
            <Tag size={16} />
            Promociones internacionales
          </p>
          <h2 className="mt-1 text-3xl font-bold text-rosa">Paquetes con precio y fechas</h2>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/paquetes#internacionales" className="inline-flex items-center gap-1 font-semibold text-rosa hover:underline">
            Ver todas las promociones
            <ArrowRight size={16} />
          </Link>
          {lista.length > 1 && (
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                onClick={() => mover(-1)}
                aria-label="Ver promociones anteriores"
                className="boton flex h-10 w-10 items-center justify-center rounded-full bg-rosa text-verde"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => mover(1)}
                aria-label="Ver más promociones"
                className="boton flex h-10 w-10 items-center justify-center rounded-full bg-rosa text-verde"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
      <div ref={franja} className="-mx-5 mt-6 flex snap-x gap-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8">
        {lista.map((p) => (
          <PromocionMini key={p.slug} promocion={p} />
        ))}
      </div>
    </div>
  );
}

// Lee los filtros de la URL (en el navegador) y muestra el catálogo.
export default function CatalogoDestinos() {
  const params = useSearchParams(); // ej: ?tipo=playa&colombia=24
  return (
    <Catalogo
      q={params.get("q") ?? ""}
      tipo={params.get("tipo") ?? ""}
      region={params.get("region") ?? ""}
      verColombia={leerCantidad(params.get("colombia"))}
      verInternacional={leerCantidad(params.get("internacional"))}
    />
  );
}

// El catálogo en sí, sin leer la URL. Sin filtros es lo que se arma al
// compilar (app/destinos/page.js lo usa mientras carga): así Google recibe
// el título, el texto y las tarjetas en el HTML, sin esperar al navegador.
export function Catalogo({ q = "", tipo = "", region = "", verColombia = POR_PAGINA, verInternacional = POR_PAGINA }) {
  const resultado = filtrarDestinos({ q, tipo, region });
  const colombia = resultado.filter((d) => d.region === "colombia");
  const internacionales = resultado.filter((d) => d.region === "internacional");
  const hayFiltros = q || tipo || region;

  // Arma el enlace de "Cargar más": mantiene los filtros y aumenta un grupo en 12
  function enlaceMas(grupo) {
    const url = new URLSearchParams();
    if (q) url.set("q", q);
    if (tipo) url.set("tipo", tipo);
    if (region) url.set("region", region);
    url.set("colombia", grupo === "colombia" ? verColombia + POR_PAGINA : verColombia);
    url.set(
      "internacional",
      grupo === "internacional" ? verInternacional + POR_PAGINA : verInternacional
    );
    return `/destinos?${url}`;
  }

  return (
    <main className="flex-1">
      {/* Encabezado verde con el buscador */}
      {/* En computador: texto y buscador a la izquierda, mapa a la derecha.
          En celular: el mapa queda debajo del buscador. */}
      <section className="fondo-viaje w-full px-4 py-14 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <div>
            <h1 className="text-5xl font-bold text-rosa md:text-6xl">
              Destinos de viaje <span className="block text-3xl text-white md:text-4xl">en Colombia y el mundo</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              Playas del Caribe, pueblos cafeteros, ciudades con historia, Europa y cruceros. Busca tu
              destino, filtra por experiencia o región y cotiza tu viaje con una asesora real.
            </p>
            <div className="mt-8">
              {/* "key" hace que el buscador se reinicie con cada nueva búsqueda */}
              <Buscador key={`${q}|${tipo}|${region}`} q={q} tipo={tipo} region={region} compacto />
            </div>
          </div>

          {/* El mapa se acerca a los destinos encontrados */}
          <MapaBusqueda resultado={resultado} filtrado={Boolean(hayFiltros)} />
        </div>
      </section>

      {/* Resultados */}
      <section className="w-full bg-gray-50 px-4 py-14 md:px-10">
        {hayFiltros && (
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <p className="text-negro/70">
              {resultado.length === 1
                ? "1 destino encontrado"
                : `${resultado.length} destinos encontrados`}
            </p>
            <Link
              href="/destinos"
              className="inline-flex items-center gap-1 rounded-full border border-verde px-4 py-1.5 text-sm font-semibold text-verde transition hover:bg-verde hover:text-rosa"
            >
              <X size={14} />
              Quitar filtros
            </Link>
          </div>
        )}

        {resultado.length > 0 ? (
          <>
            <Grupo
              titulo="Destinos en Colombia"
              lista={colombia}
              mostrar={verColombia}
              enlaceMas={enlaceMas("colombia")}
            />
            <PromocionesInternacionales destinos={internacionales} />
            <Grupo
              titulo="Destinos internacionales"
              lista={internacionales}
              mostrar={verInternacional}
              enlaceMas={enlaceMas("internacional")}
            />
          </>
        ) : (
          // Cuando no hay resultados: invitar a hablar con una persona (no un robot)
          <div className="mx-auto max-w-2xl rounded-3xl bg-verde px-6 py-12 text-center shadow-xl md:px-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rosa text-verde">
              <SearchX size={32} />
            </span>
            <h2 className="mt-5 text-3xl font-bold text-rosa md:text-4xl">¿No encontraste lo que buscas?</h2>
            <p className="mx-auto mt-3 max-w-lg text-lg text-white/85">
              <strong className="text-amarillo">No te preocupes.</strong>{" "}
              {q ? <>Aunque «{q}» no está en nuestra lista, </> : null}
              comunícate con un asesor y te ayudamos a encontrar el destino ideal para ti.
            </p>
            <p className="mt-2 text-sm text-white/60">Te responde una persona real, nunca un robot.</p>
            <a
              href={enlaceWhatsApp(
                q
                  ? `Hola, busqué "${q}" en la página y no lo encontré. ¿Me ayudan a armar ese viaje?`
                  : "Hola, no encontré el destino que busco en la página. ¿Me ayudan?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="boton mt-7 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-7 py-4 text-lg font-bold text-negro"
            >
              <MessageCircle size={22} />
              Hablar con un asesor
            </a>
          </div>
        )}

        {/* "¿No encuentras lo que deseas?" (solo cuando sí hubo resultados) */}
        {resultado.length > 0 && <NoEncuentras />}
      </section>
    </main>
  );
}
