// Datos estructurados (JSON-LD) de la empresa para Google.
// No se ven en la página: Google los lee para entender que somos una
// agencia de viajes en Medellín, con qué teléfono, correo, logo y horario.
// Ayudan a salir en búsquedas locales y a unir la web con la ficha de Google.
// Se prueba en: https://search.google.com/test/rich-results

import { empresa, perfilesExternos, seo } from "@/config/site";

export default function DatosEmpresa() {
  const datos = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${empresa.url}/#empresa`,
    name: empresa.nombre,
    alternateName: "Zen Travel Med",
    slogan: empresa.lema,
    description: seo.descripcion,
    url: empresa.url,
    logo: `${empresa.url}/logo.webp`,
    image: `${empresa.url}${seo.imagen}`,
    telephone: empresa.telefono.replaceAll(" ", ""),
    email: empresa.correo,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Medellín",
      addressRegion: "Antioquia",
      addressCountry: "CO",
    },
    geo: { "@type": "GeoCoordinates", latitude: 6.244, longitude: -75.581 },
    areaServed: [
      { "@type": "City", name: "Medellín" },
      { "@type": "Country", name: "Colombia" },
    ],
    founder: { "@type": "Person", name: empresa.asesora.nombre },
    employee: { "@type": "Person", name: empresa.asesora.nombre, jobTitle: empresa.asesora.cargo },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: empresa.telefono.replaceAll(" ", ""),
      contactType: "customer service",
      availableLanguage: ["Spanish"],
    },
    award: "Experto en Grupos de Royal Caribbean (Royal Caribbean Latinoamérica)",
    knowsAbout: ["Paquetes turísticos", "Viajes a Colombia", "Viajes internacionales", "Cruceros"],
    ...(perfilesExternos.length && { sameAs: perfilesExternos }),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify + quitar "<" evita que el texto rompa la etiqueta <script>
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
