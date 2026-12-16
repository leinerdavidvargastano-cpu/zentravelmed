// Datos estructurados (JSON-LD) de las promociones para Google.
// No se ven en la página. Le dicen a Google que cada ficha es un viaje
// (TouristTrip) con su afiche, su destino, su precio y hasta cuándo vale,
// y que lo ofrece Zen Travel Medellín. Ayuda a que los afiches salgan en
// Google Imágenes con su información y a que la página se entienda mejor.
// Se prueba en: https://search.google.com/test/rich-results

import { empresa } from "@/config/site";
import { obtenerDestino } from "@/lib/destinos";
import { aficheGrande, descripcionPromocion, nombrePromocion, textoAlternativo } from "@/data/promociones";

const url = (ruta) => `${empresa.url}${ruta}`;

// La oferta: un precio, o un rango de precios cuando el afiche trae varios planes
function oferta(p, pagina) {
  const comun = {
    priceCurrency: p.precio.moneda,
    availability: "https://schema.org/InStock",
    url: url(`${pagina}#${p.slug}`),
    seller: { "@id": `${empresa.url}/#empresa` },
    ...(p.hasta && { validThrough: p.hasta }),
  };
  if (p.opciones.length > 1) {
    const precios = p.opciones.map((o) => o.precio);
    return {
      "@type": "AggregateOffer",
      lowPrice: Math.min(...precios),
      highPrice: Math.max(...precios),
      offerCount: p.opciones.length,
      ...comun,
    };
  }
  return { "@type": "Offer", price: p.precio.valor, ...comun };
}

function viaje(p, pagina) {
  const destino = obtenerDestino(p.destino);
  const afiche = url(aficheGrande(p));
  return {
    "@type": "TouristTrip",
    "@id": url(`${pagina}#${p.slug}`),
    name: nombrePromocion(p),
    description: descripcionPromocion(p),
    image: {
      "@type": "ImageObject",
      url: afiche,
      contentUrl: afiche,
      width: 900,
      height: 1600,
      caption: textoAlternativo(p),
      creditText: empresa.nombre,
      copyrightNotice: empresa.nombre,
      creator: { "@id": `${empresa.url}/#empresa` },
    },
    provider: { "@id": `${empresa.url}/#empresa` },
    ...(destino && {
      itinerary: {
        "@type": "Place",
        name: destino.nombre,
        url: url(`/destinos/${destino.slug}/`),
        ...(destino.coordenadas && {
          geo: { "@type": "GeoCoordinates", latitude: destino.coordenadas[0], longitude: destino.coordenadas[1] },
        }),
      },
    }),
    ...(p.opciones.length > 1 && {
      subTrip: p.opciones.map((o) => ({
        "@type": "TouristTrip",
        name: o.nombre,
        description: [o.duracion, o.detalle].filter(Boolean).join(". "),
      })),
    }),
    offers: oferta(p, pagina),
  };
}

// promociones: las de la página · pagina: su ruta (ej "/paquetes/")
export default function DatosPromociones({ promociones, pagina }) {
  if (promociones.length === 0) return null;
  const datos = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Promociones de viaje de Zen Travel Medellín",
    itemListElement: promociones.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: viaje(p, pagina),
    })),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify + quitar "<" evita que el texto rompa la etiqueta <script>
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
