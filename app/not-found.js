// Página 404 (cuando una dirección no existe), en español y con enlaces
// útiles para que la persona siga navegando en vez de irse.

import Link from "next/link";
import { Compass, Home, MessageCircle } from "lucide-react";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false }, // que Google no la guarde
};

export default function NoEncontrada() {
  return (
    <main className="fondo-viaje flex flex-1 items-center px-4 py-24 md:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-7xl font-bold text-amarillo">404</p>
        <h1 className="mt-4 text-4xl font-bold text-rosa md:text-5xl">
          Este destino no está en el mapa
        </h1>
        <p className="mt-4 text-lg text-white/80">
          La página que buscas no existe o cambió de dirección. Pero tranquilo: te ayudamos a
          encontrar tu próximo viaje.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="boton inline-flex items-center justify-center gap-2 rounded-xl bg-amarillo px-6 py-3 font-bold text-negro">
            <Home size={18} /> Ir al inicio
          </Link>
          <Link href="/destinos" className="boton boton-contorno [--relleno:var(--color-rosa)] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-rosa px-6 py-3 font-bold text-rosa hover:text-verde">
            <Compass size={18} /> Ver destinos
          </Link>
          <a
            href={enlaceWhatsApp("Hola, no encontré una página en zentravelmed.com. ¿Me ayudan?")}
            target="_blank"
            rel="noopener noreferrer"
            className="boton inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white"
          >
            <MessageCircle size={18} /> Hablar con un asesor
          </a>
        </div>
      </div>
    </main>
  );
}
