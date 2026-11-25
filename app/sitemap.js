// Mapa del sitio para Google: /sitemap.xml
// Lista todas las páginas (y la foto de cada destino) para que Google las
// encuentre e indexe, también en Google Imágenes. Se crea solo al compilar.
// Después de publicar, se envía una vez en Google Search Console → Sitemaps.

import { empresa, seo } from "@/config/site";
import { destinos } from "@/data/destinos";
import { fotoDestino } from "@/lib/destinos";

export const dynamic = "force-static"; // la página es estática (Hostinger)

const url = (ruta) => `${empresa.url}${ruta}`;

export default function sitemap() {
  const hoy = new Date();

  const paginas = [
    { ruta: "/", prioridad: 1, frecuencia: "weekly", fotos: [seo.imagen] },
    { ruta: "/destinos/", prioridad: 0.9, frecuencia: "weekly" },
    { ruta: "/paquetes/", prioridad: 0.9, frecuencia: "weekly" },
    { ruta: "/cotizar/", prioridad: 0.8, frecuencia: "monthly" },
    { ruta: "/nosotros/", prioridad: 0.7, frecuencia: "monthly", fotos: ["/multimedia/fotos/certificacion_zen_travel_med.webp"] },
    { ruta: "/contacto/", prioridad: 0.7, frecuencia: "monthly" },
    { ruta: "/mapa/", prioridad: 0.5, frecuencia: "monthly" },
  ];

  return [
    ...paginas.map((p) => ({
      url: url(p.ruta),
      lastModified: hoy,
      changeFrequency: p.frecuencia,
      priority: p.prioridad,
      ...(p.fotos && { images: p.fotos.map(url) }),
    })),
    ...destinos.map((d) => ({
      url: url(`/destinos/${d.slug}/`),
      lastModified: hoy,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [url(fotoDestino(d))],
    })),
  ];
}
