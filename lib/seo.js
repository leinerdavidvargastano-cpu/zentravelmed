// Arma el SEO de una página (título, descripción, dirección canónica e imagen
// para compartir) en un solo paso, para que ninguna página quede sin datos.
//
// Uso en una página:
//   export const metadata = metadatosPagina({
//     titulo: "Contacto", descripcion: "...", ruta: "/contacto/",
//     palabrasClave: palabrasClave.contacto,   // de data/palabras-clave.js
//   });
//
// ruta: con "/" al final (la página usa trailingSlash). Google toma esta
// dirección como la oficial, aunque alguien entre con ?filtros o con www.

import { empresa, seo } from "@/config/site";

export function metadatosPagina({ titulo, descripcion, ruta, imagen, altImagen, palabrasClave }) {
  const foto = imagen ?? seo.imagen;
  const fotos = [
    imagen
      ? { url: foto, alt: altImagen ?? titulo }
      : { url: foto, width: 1200, height: 630, alt: `${empresa.nombre}: ${empresa.lema}` },
  ];
  const tituloCompleto = `${titulo} | ${empresa.nombre}`;

  return {
    title: titulo,
    description: descripcion,
    ...(palabrasClave && { keywords: palabrasClave }),
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_CO",
      siteName: empresa.nombre,
      url: ruta,
      title: tituloCompleto,
      description: descripcion,
      images: fotos,
    },
    twitter: { card: "summary_large_image", title: tituloCompleto, description: descripcion, images: [foto] },
  };
}
