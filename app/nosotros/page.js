// Página /nosotros: quiénes somos, la asesora (Dayana Ahumada), cómo
// trabajamos, las experiencias del logo y el certificado de Royal Caribbean.
// Los datos de la asesora se cambian en config/site.js (empresa.asesora).

import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BadgeCheck,
  ClipboardList,
  Compass,
  HeartHandshake,
  Landmark,
  MessageCircle,
  Mountain,
  Plane,
  Ship,
  Sparkles,
  Sun,
  UserRound,
} from "lucide-react";
import { empresa } from "@/config/site";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import RedesSociales from "@/components/ui/RedesSociales";
import PromesaHumana from "@/components/home/PromesaHumana";
import { metadatosPagina } from "@/lib/seo";
import { fotoMundoDeExperiencias } from "@/data/galerias";
import { palabrasClave } from "@/data/palabras-clave";

export const metadata = metadatosPagina({
  titulo: "Nosotros: tu agencia de viajes en Medellín",
  descripcion:
    "Conoce a Zen Travel Medellín y a Dayana Ahumada, tu asesora de viajes. Viajes a tu medida por Colombia y el mundo, expertos certificados en cruceros Royal Caribbean.",
  ruta: "/nosotros/",
  palabrasClave: palabrasClave.nosotros,
});

// Cómo trabajamos
const valores = [
  {
    icono: UserRound,
    titulo: "Asesoría personalizada",
    texto: "Hablas siempre con una persona real que te escucha y conoce tu viaje de principio a fin.",
  },
  {
    icono: Compass,
    titulo: "Viajes a tu medida",
    texto: "Armamos el plan según tu presupuesto, tus fechas y el tipo de viaje que sueñas.",
  },
  {
    icono: HeartHandshake,
    titulo: "Te acompañamos siempre",
    texto: "Antes, durante y después del viaje: resolvemos tus dudas para que solo te preocupes por disfrutar.",
  },
  {
    icono: Award,
    titulo: "Respaldo certificado",
    texto: "Somos especialistas certificados en grupos de Royal Caribbean para tus viajes en crucero.",
  },
];

// Las 4 experiencias del logo
const experiencias = [
  { icono: Mountain, titulo: "Aventura natural", texto: "Montañas, selva y paisajes para explorar." },
  { icono: Landmark, titulo: "Cultura milenaria", texto: "Historia, pueblos y tradiciones del mundo." },
  { icono: Sun, titulo: "Relajación costera", texto: "Playas, mar y descanso de verdad." },
  { icono: Ship, titulo: "Diversión y cruceros", texto: "Varios destinos en un solo viaje." },
];

// Pasos para viajar con nosotros
const pasos = [
  { icono: MessageCircle, titulo: "Nos cuentas tu idea", texto: "A dónde, cuándo y con quién quieres viajar." },
  { icono: ClipboardList, titulo: "Te armamos la propuesta", texto: "Opciones claras de vuelos, hoteles y actividades." },
  { icono: Plane, titulo: "Viajas tranquilo", texto: "Con todo organizado y nuestro acompañamiento." },
];

// "Dayana Ahumada" → "DA"
const iniciales = (nombre) =>
  nombre
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

export default function NosotrosPage() {
  const { asesora } = empresa;
  const primerNombre = asesora.nombre.split(" ")[0];

  return (
    <main className="flex-1">
      {/* ---------- Portada ---------- */}
      <section className="fondo-viaje w-full px-4 pb-20 pt-14 md:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-rosa/80">Nosotros</p>
        <h1 className="mt-2 max-w-3xl text-5xl font-bold text-rosa md:text-6xl">
          Somos {empresa.nombre}
          <span className="block text-3xl text-white md:text-4xl">Agencia de viajes certificada en Medellín</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          Una agencia de viajes de Medellín que convierte tus ideas en experiencias. Nuestro lema lo
          dice todo: <strong className="text-amarillo">{empresa.lema}</strong>.
        </p>
        {/* Sale solo si el RNT está en config/site.js */}
        {empresa.legal.rnt && (
          <p className="mt-6 flex max-w-2xl items-start gap-2 text-white/90">
            <BadgeCheck size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-amarillo" />
            <span>
              Agencia inscrita en el Registro Nacional de Turismo,{" "}
              <strong className="whitespace-nowrap">RNT {empresa.legal.rnt}</strong>
            </span>
          </p>
        )}
      </section>

      {/* ---------- Quiénes somos ---------- */}
      <section className="w-full bg-white px-4 py-20 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Quiénes somos</p>
            <h2 className="mt-2 text-4xl font-bold text-verde md:text-5xl">
              Viajar bien empieza con una buena asesoría
            </h2>
            <div className="mt-5 space-y-4 text-lg text-negro/75">
              <p>
                En {empresa.nombre} creemos que cada viaje es único. Por eso no vendemos paquetes
                iguales para todos: te escuchamos, entendemos lo que buscas y diseñamos un plan
                pensado para ti.
              </p>
              <p>
                Organizamos viajes por Colombia —del Caribe a los Andes— y por el mundo: el Caribe,
                México, Estados Unidos, Europa y cruceros por todos los mares.
              </p>
              <p>
                Ya sea una luna de miel, unas vacaciones en familia, un viaje con amigos o una
                escapada para desconectarte, te acompañamos en cada paso.
              </p>
            </div>
          </div>

          <div className="esqueleto relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-xl lg:justify-self-center">
            <Image
              src="/multimedia/fotos/asesora.webp"
              alt="Asesoría de viajes personalizada en Zen Travel Medellín"
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
        </div>
      </section>

      {/* ---------- La asesora ---------- */}
      <section className="w-full bg-rosa/40 px-4 py-20 md:px-10">
        <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-3xl bg-white p-8 shadow-xl md:grid-cols-[240px_1fr] md:p-12">
          {asesora.foto ? (
            <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full shadow-lg ring-4 ring-amarillo md:w-60">
              <Image src={asesora.foto} alt={asesora.nombre} fill sizes="240px" className="object-cover" />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="mx-auto flex aspect-square w-48 items-center justify-center rounded-full bg-verde text-6xl font-bold text-rosa shadow-lg ring-4 ring-amarillo md:w-60"
            >
              {iniciales(asesora.nombre)}
            </div>
          )}

          <div className="text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Tu asesora</p>
            <h2 className="mt-2 text-4xl font-bold text-verde md:text-5xl">{asesora.nombre}</h2>
            <p className="mt-1 text-lg font-semibold text-negro/60">{asesora.cargo}</p>
            <p className="mt-5 text-lg text-negro/75">
              {primerNombre} está detrás de cada viaje de {empresa.nombre}. Ella te atiende
              personalmente, te ayuda a elegir el destino ideal, busca las mejores opciones para tu
              presupuesto y está pendiente de ti hasta que regresas a casa.
            </p>
            <p className="mt-3 text-lg text-negro/75">
              Además, la agencia está certificada como{" "}
              <strong>experta en grupos de Royal Caribbean</strong>, así que si sueñas con un
              crucero, estás en buenas manos.
            </p>
            <a
              href={enlaceWhatsApp(`Hola ${primerNombre}, quiero información para un viaje.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="boton mt-7 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-negro"
            >
              <MessageCircle size={20} />
              Hablar con {primerNombre}
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Promesa: atención 100% humana ---------- */}
      <PromesaHumana />

      {/* ---------- Cómo trabajamos ---------- */}
      <section className="w-full bg-white px-4 py-20 md:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Por qué elegirnos</p>
        <h2 className="mt-2 text-4xl font-bold text-verde md:text-5xl">Así trabajamos</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {valores.map((v) => (
            <div key={v.titulo} className="rounded-3xl bg-rosa/30 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-verde text-rosa">
                <v.icono size={24} />
              </span>
              <h3 className="mt-4 text-xl font-bold text-verde">{v.titulo}</h3>
              <p className="mt-2 text-negro/70">{v.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Experiencias (las del logo) ---------- */}
      <section className="w-full bg-verde px-4 py-20 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[320px_1fr]">
          <div className="relative mx-auto aspect-square w-64 lg:w-80">
            <Image
              src="/logo-mediano.webp"
              alt={`Logo de ${empresa.nombre}`}
              fill
              sizes="320px"
              className="rounded-full bg-white object-contain p-3"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-rosa/80">
              {empresa.lema}
            </p>
            <h2 className="mt-2 text-4xl font-bold text-rosa md:text-5xl">Cuatro formas de viajar</h2>
            <p className="mt-3 max-w-2xl text-lg text-white/80">
              Nuestro logo resume lo que más nos gusta compartir con nuestros viajeros.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {experiencias.map((e) => (
                <div key={e.titulo} className="flex items-start gap-4 rounded-2xl bg-white/10 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amarillo text-negro">
                    <e.icono size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-rosa">{e.titulo}</h3>
                    <p className="text-white/75">{e.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Banner de la marca con las 4 experiencias */}
        <Image
          src={fotoMundoDeExperiencias.foto}
          alt={fotoMundoDeExperiencias.alt}
          width={fotoMundoDeExperiencias.ancho}
          height={fotoMundoDeExperiencias.alto}
          loading="lazy"
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="mx-auto mt-14 h-auto w-full max-w-6xl rounded-3xl shadow-2xl shadow-black/40"
        />
      </section>

      {/* ---------- Certificación ---------- */}
      <section className="w-full bg-white px-4 py-20 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Respaldo</p>
            <h2 className="mt-2 text-4xl font-bold text-verde md:text-5xl">
              Expertos certificados en cruceros
            </h2>
            <p className="mt-4 max-w-xl text-lg text-negro/75">
              Royal Caribbean Latinoamérica nos entregó el certificado de{" "}
              <strong>Experto en Grupos de Royal Caribbean</strong>. Esto nos acredita para
              organizar viajes en crucero con el respaldo de la naviera, ideales para familias,
              parejas y grupos de amigos.
            </p>
          </div>
          <a
            href="/multimedia/fotos/certificacion_zen_travel_med.webp"
            target="_blank"
            rel="noopener noreferrer"
            className="esqueleto relative block aspect-[1127/797] w-full overflow-hidden rounded-3xl shadow-xl transition hover:-translate-y-1"
          >
            <Image
              src="/multimedia/fotos/certificacion_zen_travel_med.webp"
              alt="Certificado de Royal Caribbean Latinoamérica: Zen Travelmed, Experto en Grupos de Royal Caribbean"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </a>
        </div>
      </section>

      {/* ---------- Cómo viajar con nosotros + llamado a la acción ---------- */}
      <section className="fondo-viaje w-full px-4 py-20 md:px-10">
        <div className="flex items-center gap-3 text-rosa">
          <Sparkles size={22} />
          <p className="text-sm font-semibold uppercase tracking-widest">Tu próximo viaje</p>
        </div>
        <h2 className="mt-2 text-4xl font-bold text-rosa md:text-5xl">Viajar con nosotros es fácil</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pasos.map((p, i) => (
            <div key={p.titulo} className="rounded-3xl bg-white p-6 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amarillo font-bold text-negro">
                  {i + 1}
                </span>
                <p.icono size={22} className="text-verde" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-verde">{p.titulo}</h3>
              <p className="mt-1 text-negro/70">{p.texto}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/cotizar"
            className="boton inline-flex items-center justify-center gap-2 rounded-xl bg-amarillo px-6 py-4 text-lg font-bold text-negro"
          >
            <ClipboardList size={20} />
            Cotizar mi viaje
          </Link>
          <Link
            href="/destinos"
            className="boton boton-contorno [--relleno:var(--color-rosa)] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-rosa px-6 py-4 text-lg font-semibold text-rosa hover:text-verde"
          >
            <Compass size={20} />
            Ver destinos
          </Link>
        </div>

        {/* Redes sociales */}
        <p className="mt-10 font-semibold text-rosa">Mira nuestros viajes y novedades en redes:</p>
        <RedesSociales conNombre className="mt-3" />
      </section>
    </main>
  );
}
