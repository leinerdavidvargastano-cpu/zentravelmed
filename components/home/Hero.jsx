// Portada de la página de inicio: título grande, mapamundi con un avión
// viajando entre destinos (components/home/MapaViajes.jsx) y buscador.
// El buscador está en components/ui/Buscador.jsx porque también
// se usa en la página de destinos.

import Buscador from "@/components/ui/Buscador";
import MapaViajes from "@/components/home/MapaViajes";

export default function Hero() {
  return (
    <section className="fondo-viaje relative">
      <div className="relative w-full px-4 py-16 md:px-10 md:py-24">
        {/* Texto a la izquierda y mapa a la derecha (en celular, uno debajo del otro) */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <p className="inline-block rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
              Colombia y el mundo
            </p>

            <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-tight text-rosa md:text-7xl">
              Descubre tu próxima experiencia.
            </h1>

            <p className="mt-4 max-w-xl text-lg text-white/80">
              Playas, montañas, pueblos y ciudades. Te ayudamos a planear el viaje que sueñas.
            </p>
          </div>

          <MapaViajes />
        </div>

        <div className="mt-10">
          <Buscador />
        </div>
      </div>
    </section>
  );
}
