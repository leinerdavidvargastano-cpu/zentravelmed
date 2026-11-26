// Franja con la promesa de la marca: atención 100% humana.
// "Viajes hechos por personas, para personas." El texto se cambia en config/site.js.
// Se usa en la portada (debajo del buscador) y en Nosotros.

import { MessageCircle, UserRound } from "lucide-react";
import { empresa } from "@/config/site";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export default function PromesaHumana() {
  return (
    <section className="w-full bg-rosa/40 px-4 py-16 md:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-verde px-3 py-1 text-sm font-semibold text-rosa">
          <UserRound size={16} />
          Atención 100% humana
        </p>
        <h2 className="mt-4 text-4xl font-bold leading-tight text-verde md:text-5xl">
          {empresa.promesa}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-negro/75">
          En {empresa.nombre} cada mensaje lo lee y lo responde una persona que conoce tu
          viaje, te escucha y te acompaña cara a cara.
        </p>
        <a
          href={enlaceWhatsApp(`Hola ${empresa.asesora.nombre.split(" ")[0]}, quiero planear mi viaje.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white transition hover:brightness-110"
        >
          <MessageCircle size={20} />
          Hablar con un asesor
        </a>
      </div>
    </section>
  );
}
