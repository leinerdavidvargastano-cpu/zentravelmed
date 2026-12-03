// Página /contacto: formulario y datos de contacto de la agencia.

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import FormularioContacto from "@/components/forms/FormularioContacto";
import RedesSociales from "@/components/ui/RedesSociales";
import PreguntasFrecuentes from "@/components/ui/PreguntasFrecuentes";
import { preguntasAgencia } from "@/data/preguntas";
import { empresa } from "@/config/site";
import { enlaceWhatsApp } from "@/lib/whatsapp";
import { metadatosPagina } from "@/lib/seo";
import { palabrasClave } from "@/data/palabras-clave";

export const metadata = metadatosPagina({
  titulo: "Contacto: agencia de viajes en Medellín",
  descripcion:
    "Contacta a Zen Travel Medellín, agencia de viajes en Medellín: WhatsApp +57 320 216 4066, correo zentravelmed@gmail.com o formulario. Te ayudamos a planear tu viaje.",
  ruta: "/contacto/",
  palabrasClave: palabrasClave.contacto,
});

export default function ContactoPage() {
  // Las tarjetas de contacto (las que no tienen dato no se muestran)
  const datos = [
    {
      icono: MessageCircle,
      titulo: "WhatsApp",
      texto: empresa.telefono,
      enlace: enlaceWhatsApp(`Hola ${empresa.nombre}, quiero información.`),
      externo: true,
    },
    empresa.telefono && {
      icono: Phone,
      titulo: "Teléfono",
      texto: empresa.telefono,
      enlace: `tel:${empresa.telefono.replaceAll(" ", "")}`,
    },
    { icono: Mail, titulo: "Correo", texto: empresa.correo, enlace: `mailto:${empresa.correo}` },
    // Con la ficha de Google creada (config/site.js → fichaGoogle), abre Google Maps
    empresa.fichaGoogle
      ? { icono: MapPin, titulo: "Ubicación · Ver en Google Maps", texto: empresa.ciudad, enlace: empresa.fichaGoogle, externo: true }
      : { icono: MapPin, titulo: "Ubicación", texto: empresa.ciudad },
  ].filter(Boolean);

  return (
    <main className="flex-1">
      <section className="fondo-viaje w-full px-4 pb-32 pt-14 md:px-10">
        <h1 className="text-5xl font-bold text-rosa md:text-6xl">
          Contáctanos <span className="block text-3xl text-white md:text-4xl">tu agencia de viajes en Medellín</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          ¿Tienes preguntas? Escríbenos por WhatsApp, correo o el formulario y una persona real te
          responde lo antes posible.
        </p>
      </section>

      <section className="-mt-24 grid w-full gap-8 px-4 pb-16 md:px-10 lg:grid-cols-[1fr_380px]">
        <FormularioContacto />

        <aside className="flex h-fit flex-col gap-4">
          {/* Foto */}
          <div className="esqueleto relative h-48 overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/multimedia/fotos/contacto.avif"
              alt="Persona escribiendo en el computador"
              fill
              sizes="380px"
              className="object-cover"
            />
          </div>

          {/* Tarjetas con cada forma de contacto */}
          {datos.map((d) => {
            const contenido = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rosa/50 text-verde">
                  <d.icono size={22} />
                </span>
                <span>
                  <span className="block text-sm text-gray-500">{d.titulo}</span>
                  <span className="block font-semibold text-verde">{d.texto}</span>
                </span>
              </>
            );
            const clase = "flex items-center gap-4 rounded-2xl bg-white p-4 shadow-md";
            return d.enlace ? (
              <a
                key={d.titulo}
                href={d.enlace}
                {...(d.externo && { target: "_blank", rel: "noopener noreferrer" })}
                className={`${clase} transition hover:-translate-y-0.5 hover:shadow-lg`}
              >
                {contenido}
              </a>
            ) : (
              <div key={d.titulo} className={clase}>
                {contenido}
              </div>
            );
          })}

          {/* Redes sociales */}
          <div className="rounded-2xl bg-white p-4 shadow-md">
            <span className="block text-sm text-gray-500">Síguenos en redes</span>
            <RedesSociales tema="claro" conNombre className="mt-3" />
          </div>
        </aside>
      </section>

      {/* Texto para Google y preguntas frecuentes */}
      <section className="w-full bg-gray-50 px-4 py-16 md:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-verde md:text-4xl">
            Habla con tu agencia de viajes en Medellín
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-negro/75">
            <p>
              En {empresa.nombre} cada mensaje lo responde una persona. Escríbenos por WhatsApp,
              llámanos o envíanos el formulario: te ayudamos a elegir destino, comparar opciones y
              armar un plan que se ajuste a tu presupuesto, ya sea un viaje por Colombia, unas
              vacaciones en el Caribe, un viaje a Europa o un crucero.
            </p>
            <p>
              Si ya sabes a dónde quieres ir, puedes{" "}
              <Link href="/cotizar" className="font-semibold text-verde underline">cotizar tu viaje</Link>{" "}
              directamente. Si todavía no lo tienes claro, mira nuestros{" "}
              <Link href="/destinos" className="font-semibold text-verde underline">destinos en Colombia y el mundo</Link>{" "}
              o los{" "}
              <Link href="/paquetes" className="font-semibold text-verde underline">paquetes turísticos</Link>{" "}
              para inspirarte.
            </p>
          </div>
          <PreguntasFrecuentes preguntas={preguntasAgencia.slice(0, 4)} className="mt-12" />
        </div>
      </section>
    </main>
  );
}
