// Texto de la página /destinos para Google y para el cliente:
// por qué viajar con Zen Travel Medellín + directorio con enlace a TODOS los
// destinos, agrupados por región. Se arma al compilar (está en el HTML), así
// Google encuentra las 59 páginas aunque nadie pulse "Cargar más".

import Link from "next/link";
import { destinos } from "@/data/destinos";
import { empresa } from "@/config/site";

// Agrupa los destinos por zona, respetando el orden de data/destinos.js
function porZona(lista) {
  const grupos = new Map();
  for (const d of lista) {
    if (!grupos.has(d.zona)) grupos.set(d.zona, []);
    grupos.get(d.zona).push(d);
  }
  return [...grupos];
}

export default function GuiaDestinos() {
  const colombia = porZona(destinos.filter((d) => d.region === "colombia"));
  const internacional = porZona(destinos.filter((d) => d.region === "internacional"));

  return (
    <section className="w-full bg-white px-4 py-16 md:px-10" aria-labelledby="guia-destinos">
      <div className="mx-auto max-w-5xl">
        <h2 id="guia-destinos" className="text-3xl font-bold text-verde md:text-4xl">
          ¿A dónde viajar? Guía de destinos de {empresa.nombre}
        </h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-negro/75">
          <p>
            Desde Medellín organizamos viajes a más de {destinos.length} destinos en Colombia y el
            mundo. Si buscas <strong>playa</strong>, el Caribe colombiano te espera con Cartagena,
            San Andrés, Santa Marta y las Islas del Rosario. Si prefieres la{" "}
            <strong>montaña y el café</strong>, el Eje Cafetero y los pueblos de Antioquia como
            Guatapé, Jardín y Jericó son ideales. Y si sueñas con salir del país, armamos{" "}
            <strong>viajes internacionales</strong> a Cancún, Punta Cana, Aruba, Estados Unidos,
            Europa y cruceros por el Caribe.
          </p>
          <p>
            Cada plan lo diseña una asesora de viajes según tu presupuesto, tus fechas y el tipo de
            viaje que quieres: luna de miel, vacaciones en familia, viaje con amigos o una escapada
            de fin de semana. Te ayudamos con vuelos, hoteles, traslados, tours y toda la asesoría
            antes, durante y después del viaje.
          </p>
        </div>

        <h3 className="mt-12 text-2xl font-bold text-verde">Destinos en Colombia</h3>
        <Directorio grupos={colombia} />

        <h3 className="mt-12 text-2xl font-bold text-verde">Destinos internacionales</h3>
        <Directorio grupos={internacional} />
      </div>
    </section>
  );
}

function Directorio({ grupos }) {
  return (
    <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {grupos.map(([zona, lista]) => (
        <div key={zona}>
          <h4 className="font-bold text-verde/80">{zona}</h4>
          <ul className="mt-2 space-y-1">
            {lista.map((d) => (
              <li key={d.slug}>
                <Link href={`/destinos/${d.slug}`} className="text-negro/75 underline-offset-4 hover:text-verde hover:underline">
                  Viajes a {d.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
