// Galería de fotos en cuadrícula. Cada foto es un <figure> con su texto
// alternativo (alt) y un pie de foto (<figcaption>): las dos cosas ayudan a
// que Google entienda la imagen y la muestre en Google Imágenes.
// En la cuadrícula se ve la miniatura (carga rápido); al hacer clic, la
// foto grande se abre en otra pestaña.
//
// Uso: <Galeria fotos={fotosPuntaCana} aspecto="aspect-square" />

import Image from "next/image";
import { miniatura } from "@/lib/destinos";

export default function Galeria({
  fotos,
  aspecto = "aspect-[3/2]", // forma de cada cuadro (clase de Tailwind)
  columnas = "sm:grid-cols-2 lg:grid-cols-3",
  oscuro = false, // true si va sobre fondo verde/oscuro
}) {
  return (
    <div data-revelar="cascada" className={`grid gap-6 ${columnas}`}>
      {fotos.map((f) => (
        <figure key={f.foto} className="group">
          <a
            href={f.foto}
            target="_blank"
            rel="noopener noreferrer"
            className={`esqueleto relative block ${aspecto} overflow-hidden rounded-3xl shadow-lg`}
          >
            <Image
              src={miniatura(f.foto)}
              alt={f.alt}
              width={f.ancho}
              height={f.alto}
              loading="lazy"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </a>
          <figcaption className={`mt-3 font-semibold ${oscuro ? "text-rosa" : "text-verde"}`}>
            {f.titulo}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
