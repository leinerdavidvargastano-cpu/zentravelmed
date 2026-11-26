// Franja con la promesa de la marca: atención 100% humana.
// "Viajes hechos por personas, para personas." + 0 robots · 0 respuestas
// automáticas · 100% personas reales. El texto se cambia en config/site.js.
// Se usa en la portada (debajo del buscador) y en Nosotros.

import { BotOff, HeartHandshake, MessageCircle, UserRound } from "lucide-react";
import { empresa } from "@/config/site";
import { enlaceWhatsApp } from "@/lib/whatsapp";

const puntos = [
  {
    icono: BotOff,
    cifra: "0",
    titulo: "robots",
    texto: "Ni chatbots ni respuestas automáticas. Nunca.",
  },
  {
    icono: UserRound,
    cifra: "1",
    titulo: "persona real",
    texto: `Te atiende ${empresa.asesora.nombre.split(" ")[0]}, de principio a fin de tu viaje.`,
  },
  {
    icono: HeartHandshake,
    cifra: "100%",
    titulo: "a tu medida",
    texto: "Escuchamos lo que sueñas y lo armamos contigo.",
  },
];

export default function PromesaHumana() {
  return (
    <section className="w-full bg-rosa/40 px-4 py-16 md:px-10">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-verde px-3 py-1 text-sm font-semibold text-rosa">
            <UserRound size={16} />
            Atención 100% humana
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-tight text-verde md:text-5xl">
            {empresa.promesa}
          </h2>
          <p className="mt-3 text-xl font-semibold text-negro/70">{empresa.promesaCorta}</p>
          <p className="mt-4 max-w-xl text-lg text-negro/75">
            En {empresa.nombre} no vas a hablar con una máquina. Cada mensaje lo lee y lo
            responde una persona que conoce tu viaje, te escucha y te acompaña cara a cara.
          </p>
          <a
            href={enlaceWhatsApp(`Hola ${empresa.asesora.nombre.split(" ")[0]}, quiero hablar con una persona para planear mi viaje.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white transition hover:brightness-110"
          >
            <MessageCircle size={20} />
            Hablar con una persona real
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3">
          {puntos.map((p) => (
            <li key={p.titulo} className="rounded-3xl bg-white p-6 shadow-md">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-verde text-rosa">
                <p.icono size={24} />
              </span>
              <p className="mt-4 text-5xl font-bold text-verde">{p.cifra}</p>
              <p className="text-lg font-bold text-verde">{p.titulo}</p>
              <p className="mt-2 text-negro/70">{p.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
