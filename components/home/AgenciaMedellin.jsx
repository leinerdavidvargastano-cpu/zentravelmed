// Sección de texto de la portada para Google y para el cliente:
// quiénes somos, tipos de viaje, destinos más buscados (enlaces internos)
// y preguntas frecuentes (data/preguntas.js, con datos FAQPage).

import Link from "next/link";
import { ArrowRight, Globe2, Heart, MapPinned, Ship } from "lucide-react";
import { empresa } from "@/config/site";
import { preguntasAgencia } from "@/data/preguntas";
import PreguntasFrecuentes from "@/components/ui/PreguntasFrecuentes";

const tiposDeViaje = [
  {
    icono: MapPinned,
    titulo: "Viajes por Colombia",
    texto: "Planes a Cartagena, San Andrés, Santa Marta, el Eje Cafetero, Guatapé y los pueblos más bonitos del país.",
    enlace: "/destinos?region=colombia",
    textoEnlace: "Ver destinos en Colombia",
  },
  {
    icono: Globe2,
    titulo: "Viajes internacionales",
    texto: "Cancún, Punta Cana, Aruba, Estados Unidos, Europa y Sudamérica, con vuelos, hotel y traslados.",
    enlace: "/destinos?region=internacional",
    textoEnlace: "Ver destinos internacionales",
  },
  {
    icono: Ship,
    titulo: "Cruceros por el Caribe",
    texto: "Expertos certificados en grupos de Royal Caribbean: te ayudamos a elegir barco, ruta y camarote.",
    enlace: "/destinos/cruceros-caribe",
    textoEnlace: "Ver cruceros",
  },
  {
    icono: Heart,
    titulo: "Lunas de miel y grupos",
    texto: "Viajes románticos, vacaciones en familia, grupos de amigos y escapadas de fin de semana.",
    enlace: "/cotizar",
    textoEnlace: "Cotizar mi viaje",
  },
];

const masBuscados = [
  ["cartagena", "Cartagena"],
  ["san-andres", "San Andrés"],
  ["santa-marta", "Santa Marta"],
  ["salento", "Salento y Valle de Cocora"],
  ["guatape", "Guatapé"],
  ["cancun", "Cancún"],
  ["punta-cana", "Punta Cana"],
  ["aruba", "Aruba"],
  ["miami", "Miami"],
  ["espana", "España"],
  ["italia", "Italia"],
  ["cusco", "Cusco y Machu Picchu"],
];

export default function AgenciaMedellin() {
  return (
    <section className="w-full bg-gray-50 px-4 py-20 md:px-10" aria-labelledby="agencia-medellin">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Quiénes somos</p>
        <h2 id="agencia-medellin" className="mt-2 text-4xl font-bold text-verde md:text-5xl">
          Tu agencia de viajes en Medellín
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-negro/75">
          <p>
            {empresa.nombre} es una agencia de viajes en Medellín que diseña viajes a tu medida
            por Colombia y el mundo. No vendemos paquetes iguales para todos: te escuchamos,
            entendemos qué tipo de viaje sueñas y armamos un plan que se ajuste a tu presupuesto
            y a tus fechas.
          </p>
          <p>
            Te atiende siempre una persona real, nuestra asesora {empresa.asesora.nombre}, que te
            acompaña antes, durante y después del viaje. Nos encargamos de vuelos, hoteles,
            traslados, tours y todos los detalles, para que tú solo te preocupes por disfrutar.
          </p>
        </div>

        {/* Tipos de viaje */}
        <h3 className="mt-14 text-2xl font-bold text-verde">¿Qué tipo de viaje buscas?</h3>
        <div data-revelar="cascada" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiposDeViaje.map((t) => (
            <div key={t.titulo} className="flex flex-col rounded-3xl bg-white p-6 shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-verde text-amarillo">
                <t.icono size={24} aria-hidden="true" />
              </span>
              <h4 className="mt-4 text-lg font-bold text-verde">{t.titulo}</h4>
              <p className="mt-2 flex-1 text-negro/70">{t.texto}</p>
              <Link href={t.enlace} className="mt-4 inline-flex items-center gap-1 font-semibold text-verde hover:underline">
                {t.textoEnlace}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        {/* Destinos más buscados (enlaces internos) */}
        <h3 className="mt-14 text-2xl font-bold text-verde">Destinos más buscados desde Medellín</h3>
        <ul className="mt-5 flex flex-wrap gap-3">
          {masBuscados.map(([slug, nombre]) => (
            <li key={slug}>
              <Link
                href={`/destinos/${slug}`}
                className="boton boton-contorno [--relleno:var(--color-verde)] block rounded-full border border-verde/20 bg-white px-4 py-2 font-medium text-verde hover:text-rosa"
              >
                Viajes a {nombre}
              </Link>
            </li>
          ))}
        </ul>

        {/* Preguntas frecuentes */}
        <PreguntasFrecuentes
          preguntas={preguntasAgencia}
          titulo="Preguntas frecuentes sobre nuestra agencia de viajes"
          nivel={3}
          className="mt-16 max-w-4xl [&_h3]:text-2xl md:[&_h3]:text-3xl"
        />
      </div>
    </section>
  );
}
