// Sección "Videos": los videos cortos de la agencia en marcos de celular.
// No se reproducen solos (cada uno pesa varios MB): muestran la portada y
// arrancan al darle play.
// También le dice a Google qué video es cada uno (datos "VideoObject"),
// para que pueda mostrarlos en la pestaña Videos de los resultados.
// Los videos y sus textos están en data/videos.js.

import { Clapperboard } from "lucide-react";
import VideoCelular from "@/components/ui/VideoCelular";
import { empresa } from "@/config/site";
import { videos } from "@/data/videos";

const url = (ruta) => `${empresa.url}${ruta}`;

const datosGoogle = videos.map((v) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: v.titulo,
  description: v.descripcion,
  thumbnailUrl: url(v.portada),
  contentUrl: url(v.video),
  uploadDate: v.fecha,
  duration: v.duracion,
  inLanguage: "es",
  publisher: { "@type": "Organization", name: empresa.nombre, url: empresa.url },
}));

export default function VideosViaje() {
  return (
    <section className="fondo-viaje w-full px-4 py-20 md:px-10">
      <p className="inline-flex items-center gap-2 rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
        <Clapperboard size={16} />
        Videos
      </p>
      <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight text-rosa md:text-5xl">
        Consejos e historias para tu próximo viaje
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-white/80">
        Videos cortos de Zen Travel Medellín con trucos para viajar mejor y lugares que vale la
        pena conocer. Dale play y activa el sonido.
      </p>

      <div className="mt-12 grid gap-14 md:grid-cols-2">
        {videos.map((v) => (
          <article key={v.video} className="flex flex-col items-center text-center">
            <VideoCelular src={v.video} poster={v.portada} titulo={v.titulo} reproducirSolo={false} />
            <h3 className="mt-6 max-w-sm text-2xl font-bold text-rosa">{v.titulo}</h3>
            <p className="mt-2 max-w-sm text-white/75">{v.descripcion}</p>
          </article>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosGoogle).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}
