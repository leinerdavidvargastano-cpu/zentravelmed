// Portada de la página de inicio: título, buscador rápido y mapamundi con un
// avión viajando entre destinos (components/home/MapaViajes.jsx).
// El buscador está en components/ui/Buscador.jsx porque también
// se usa en la página de destinos.
//
// En computador: título + buscador a la izquierda, mapa a la derecha.
// En celular: título, buscador y debajo el mapa (el buscador queda arriba).

import Buscador from "@/components/ui/Buscador";
import MapaViajes from "@/components/home/MapaViajes";

export default function Hero() {
  return (
    // Ocupa toda la pantalla que queda debajo del menú (--alto-menu lo mide Navbar.jsx).
    // "svh" = alto visible real en celulares (sin la barra del navegador).
    <section className="fondo-viaje relative flex min-h-[calc(100svh-var(--alto-menu))] items-center">
      <div className="relative grid w-full items-center gap-10 px-4 pb-16 pt-10 md:px-10 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pb-20">
        <div>
          {/* H1 con la palabra clave principal ("Agencia de viajes en Medellín")
              en el letrero amarillo + la frase grande. */}
          <h1 className="max-w-2xl">
            <span className="inline-block rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
              Agencia de viajes en Medellín
            </span>{" "}
            <span className="mt-5 block text-4xl font-bold leading-tight text-rosa sm:text-5xl xl:text-6xl">
              Descubre tu próxima experiencia.
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-lg text-white/80">
            Playas, montañas, pueblos y ciudades de Colombia y el mundo. Te ayudamos a planear el
            viaje que sueñas, con atención personalizada.
          </p>

          <div className="mt-7">
            <Buscador soloDestino />
          </div>
        </div>

        <MapaViajes />
      </div>
    </section>
  );
}
