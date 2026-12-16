// Ficha de una promoción: el afiche a un lado y, al otro, toda la información
// del afiche escrita (precio, fechas, lo que incluye...) para que se pueda leer
// bien en el celular y Google la encuentre. Datos en data/promociones.js.

import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CalendarRange,
  Check,
  Expand,
  Info,
  MapPin,
  MessageCircle,
  Plane,
  PlaneTakeoff,
  X,
} from "lucide-react";
import { obtenerDestino } from "@/lib/destinos";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { aficheGrande, afichePequeno, formatoPrecio, nombrePromocion } from "@/data/promociones";
import SoloVigente from "@/components/paquetes/SoloVigente";

export default function PromocionCard({ promocion: p }) {
  const destino = obtenerDestino(p.destino);
  const moneda = p.precio.moneda;
  const mensaje = `Hola, me interesa la promoción ${nombrePromocion(p)} desde ${formatoPrecio(p.precio.valor, moneda)}.`;

  return (
    <SoloVigente promocion={p}>
      <article
        id={p.slug}
        className="grid scroll-mt-28 overflow-clip rounded-3xl bg-white shadow-xl md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
      >
        {/* Afiche: al hacer clic se abre completo. En computador se queda
            quieto mientras se lee la información de al lado (sticky). */}
        <a
          href={aficheGrande(p)}
          target="_blank"
          rel="noopener noreferrer"
          className="esqueleto group relative block self-start overflow-hidden bg-negro md:sticky md:top-24"
          aria-label={`Ver el afiche completo de ${nombrePromocion(p)}`}
        >
          <Image
            src={afichePequeno(p)}
            alt={`Afiche de la promoción ${nombrePromocion(p)}: desde ${formatoPrecio(p.precio.valor, moneda)} ${p.precio.nota}${p.duracion ? `, ${p.duracion}` : ""}`}
            width={480}
            height={853}
            loading="lazy"
            sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 768px) 256px, 100vw"
            className="h-auto max-h-[34rem] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] md:max-h-none"
          />
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-negro/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            <Expand size={12} />
            Ver afiche
          </span>
        </a>

        {/* Información */}
        <div className="flex flex-col p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-rosa/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-verde">
              {p.etiqueta}
            </span>
            {destino && (
              <Link
                href={`/destinos/${destino.slug}`}
                className="flex items-center gap-1 rounded-full border border-verde/30 px-3 py-1 text-xs font-semibold text-verde hover:bg-verde hover:text-rosa"
              >
                <MapPin size={12} />
                {destino.nombre}
              </Link>
            )}
            {p.aviso && (
              <span className="rounded-full bg-amarillo px-3 py-1 text-xs font-bold text-negro">{p.aviso}</span>
            )}
          </div>

          <h3 className="mt-3 text-2xl font-bold text-verde md:text-3xl">{p.titulo}</h3>
          {p.subtitulo && <p className="mt-1 font-medium text-negro/70">{p.subtitulo}</p>}

          {/* En pantallas grandes la información va en dos columnas:
              precio, fechas y planes a la izquierda; lo que incluye a la derecha */}
          <div className="grid gap-x-12 xl:grid-cols-2">
            <div>
              {/* Precio */}
              <p className="mt-4 text-sm text-negro/60">
                Desde{" "}
                <span className="text-3xl font-bold text-verde">{formatoPrecio(p.precio.valor, moneda)}</span>{" "}
                {p.precio.nota}
              </p>
              {p.ninos && (
                <p className="text-sm text-negro/60">
                  Niños: <strong className="text-verde">{formatoPrecio(p.ninos, moneda)}</strong>
                </p>
              )}

              {/* Duración, salida y fechas */}
              <ul className="mt-4 space-y-1.5 text-negro/80">
                {p.duracion && (
                  <li className="flex items-start gap-2">
                    <CalendarDays size={18} className="mt-0.5 shrink-0 text-verde" />
                    {p.duracion}
                  </li>
                )}
                {p.salida && (
                  <li className="flex items-start gap-2">
                    <PlaneTakeoff size={18} className="mt-0.5 shrink-0 text-verde" />
                    Salida desde {p.salida}
                  </li>
                )}
                {p.fechas && (
                  <li className="flex items-start gap-2">
                    <CalendarRange size={18} className="mt-0.5 shrink-0 text-verde" />
                    {p.fechas}
                  </li>
                )}
              </ul>
            </div>

            <div>
              {/* Lo que incluye */}
              <h4 className="mt-6 text-sm font-bold uppercase tracking-wide text-verde xl:mt-4">Incluye</h4>
              <ul className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                {p.incluye.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-negro/80">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-verde text-rosa">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {p.actividades.length > 0 && (
                <>
                  <h4 className="mt-5 text-sm font-bold uppercase tracking-wide text-verde">Tours y visitas</h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {p.actividades.map((a) => (
                      <li key={a} className="rounded-full bg-rosa/40 px-3 py-1 text-sm text-verde">
                        {a}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {p.noIncluye.length > 0 && (
                <p className="mt-5 flex items-start gap-2 text-sm text-negro/60">
                  <X size={16} className="mt-0.5 shrink-0" />
                  <span>
                    <strong>No incluye:</strong> {p.noIncluye.join(" · ")}
                  </span>
                </p>
              )}

              <p className="mt-2 flex items-start gap-2 text-xs text-negro/50">
                <Info size={14} className="mt-0.5 shrink-0" />
                <span>
                  {p.aerolinea && <>Vuelos operados por {p.aerolinea}. </>}
                  {p.vigencia} Aplican términos y condiciones. Precios publicados el {p.publicado}, sujetos a
                  disponibilidad.
                </span>
              </p>
            </div>
          </div>

          {/* Planes dentro del mismo afiche (Brasil, Argentina, Panamá), a lo ancho */}
          {p.opciones.length > 0 && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {p.opciones.map((o) => (
                <li key={o.nombre} className="flex flex-col rounded-2xl border border-gray-100 bg-gray-50 p-4">
                  <p className="font-semibold text-verde">{o.nombre}</p>
                  {o.duracion && <p className="text-sm text-negro/60">{o.duracion}</p>}
                  <p className="mt-1 text-sm text-negro/65">{o.detalle}</p>
                  <p className="mt-auto pt-2 text-sm text-negro/60">
                    desde <strong className="text-lg text-verde">{formatoPrecio(o.precio, moneda)}</strong>
                  </p>
                </li>
              ))}
            </ul>
          )}

          {/* Botones */}
          <div className="mt-6 grid gap-3 pt-1 sm:grid-cols-2 md:mt-auto md:pt-6 xl:max-w-2xl">
            <Link
              href={`/cotizar?destino=${p.destino}&promocion=${p.slug}`}
              className="boton flex items-center justify-center gap-2 rounded-xl bg-amarillo px-4 py-3 font-bold text-negro"
            >
              <Plane size={16} className="avion-despega" />
              Cotizar esta promoción
            </Link>
            <a
              href={enlaceWhatsApp(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="boton flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white"
            >
              <MessageCircle size={16} />
              Preguntar por WhatsApp
            </a>
          </div>
        </div>
      </article>
    </SoloVigente>
  );
}
