// Página /cotizar. Si viene de un destino (?destino=cartagena) o de la
// sección de cruceros (?tipo=cruceros), el destino ya aparece elegido.
// La URL se lee en el navegador (CotizacionDesdeURL), dentro de <Suspense>.

import { Suspense } from "react";
import { ClipboardList, Mail, Plane } from "lucide-react";
import CotizacionDesdeURL from "@/components/forms/CotizacionDesdeURL";
import { metadatosPagina } from "@/lib/seo";

export const metadata = metadatosPagina({
  titulo: "Cotiza tu viaje gratis",
  descripcion:
    "Cuéntanos a dónde quieres ir, cuándo y con quién, y te enviamos una propuesta de viaje a tu medida. Cotización gratis con Zen Travel Medellín.",
  ruta: "/cotizar/",
});

const pasos = [
  { icono: ClipboardList, titulo: "Llenas el formulario", texto: "Destino, fechas y cuántas personas viajan." },
  { icono: Mail, titulo: "Nos llega a nuestro correo", texto: "Recibimos tu solicitud al instante." },
  { icono: Plane, titulo: "Recibes tu propuesta", texto: "Un asesor te arma el plan y te acompaña." },
];

export default function CotizarPage() {
  return (
    <main className="flex-1">
      <section className="fondo-viaje w-full px-4 pb-32 pt-14 md:px-10">
        <h1 className="text-5xl font-bold text-rosa md:text-6xl">Cotiza tu viaje</h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          Cuéntanos qué tienes en mente. Es gratis y sin compromiso.
        </p>
      </section>

      {/* El formulario "sube" sobre el encabezado verde (-mt-24) */}
      <section className="-mt-24 grid w-full gap-8 px-4 pb-16 md:px-10 lg:grid-cols-[1fr_340px]">
        {/* Mientras el navegador lee la URL, se ve un esqueleto del formulario */}
        <Suspense fallback={<div className="esqueleto h-[640px] rounded-3xl" aria-label="Cargando formulario" />}>
          <CotizacionDesdeURL />
        </Suspense>

        <aside className="h-fit rounded-3xl bg-verde p-8 lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold text-rosa">¿Cómo funciona?</h2>
          <ol className="mt-6 space-y-6">
            {pasos.map((p, i) => (
              <li key={p.titulo} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amarillo font-bold text-negro">
                  {i + 1}
                </span>
                <div>
                  <p className="flex items-center gap-2 font-semibold text-white">
                    <p.icono size={16} className="text-rosa" />
                    {p.titulo}
                  </p>
                  <p className="mt-1 text-sm text-white/70">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </section>
    </main>
  );
}
