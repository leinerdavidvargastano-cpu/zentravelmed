// Reglas para los buscadores: /robots.txt
// Permite revisar toda la página y les dice dónde está el mapa del sitio.

import { empresa } from "@/config/site";

export const dynamic = "force-static"; // la página es estática (Hostinger)

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${empresa.url}/sitemap.xml`,
    host: empresa.url,
  };
}
