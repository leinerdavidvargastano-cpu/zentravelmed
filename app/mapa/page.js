// Página /mapa: todos los destinos en un mapa interactivo.

import MapaCargador from "@/components/mapa/MapaCargador";
import Link from "next/link";
import { metadatosPagina } from "@/lib/seo";
import { palabrasClave } from "@/data/palabras-clave";

export const metadata = metadatosPagina({
  titulo: "Mapa de destinos turísticos",
  descripcion:
    "Explora en el mapa los destinos de Colombia y el mundo que te ofrece Zen Travel Medellín, agencia de viajes en Medellín.",
  ruta: "/mapa/",
  palabrasClave: palabrasClave.mapa,
});

export default function MapaPage() {
  return (
    <main className="flex-1">
      <section className="fondo-viaje w-full px-4 py-14 md:px-10">
        <h1 className="text-5xl font-bold text-rosa md:text-6xl">
          Mapa de destinos <span className="block text-3xl text-white md:text-4xl">turísticos en Colombia y el mundo</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          Descubre dónde queda cada lugar. Toca un punto para ver el destino y cotizar tu viaje.
        </p>
      </section>

      <section className="w-full bg-gray-50 px-4 py-10 md:px-10">
        <MapaCargador />
      </section>

      {/* Texto para Google */}
      <section className="w-full bg-white px-4 py-16 md:px-10">
        <div className="mx-auto max-w-4xl space-y-4 text-lg leading-relaxed text-negro/75">
          <h2 className="text-3xl font-bold text-verde md:text-4xl">Planea tu viaje con el mapa</h2>
          <p>
            En este mapa están todos los destinos que organiza Zen Travel Medellín, agencia de viajes en
            Medellín: los puntos verdes son destinos en Colombia y los amarillos, destinos
            internacionales. Toca cualquier punto para ver una foto, una descripción corta y el
            enlace a la página del destino.
          </p>
          <p>
            Es una forma fácil de combinar lugares cercanos en un mismo viaje, por ejemplo Cartagena
            con las Islas del Rosario, Santa Marta con el Parque Tayrona y Minca, o Salento con Filandia
            en el Eje Cafetero. Cuando tengas tu ruta,{" "}
            <Link href="/cotizar" className="font-semibold text-verde underline">cotiza tu viaje</Link> y te
            ayudamos a armarlo.
          </p>
        </div>
      </section>
    </main>
  );
}
