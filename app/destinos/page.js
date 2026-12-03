// Página /destinos.
// El catálogo lee la URL en el navegador (useSearchParams) para aplicar los
// filtros. Next.js pide envolverlo en <Suspense>. Mientras tanto se muestra
// el catálogo SIN filtros (<Catalogo />), que se arma al compilar: así el HTML
// que recibe Google ya trae el título, el texto y las tarjetas.

import { Suspense } from "react";
import CatalogoDestinos, { Catalogo } from "@/components/destinos/CatalogoDestinos";
import GuiaDestinos from "@/components/destinos/GuiaDestinos";
import { metadatosPagina } from "@/lib/seo";
import { palabrasClave } from "@/data/palabras-clave";

export const metadata = metadatosPagina({
  titulo: "Destinos de viaje en Colombia y el mundo",
  descripcion:
    "Destinos en Colombia y el mundo: Cartagena, San Andrés, Eje Cafetero, Cancún, Punta Cana, Europa y cruceros. Filtra por playa, cultura o aventura y cotiza con Zen Travel Medellín.",
  ruta: "/destinos/",
  palabrasClave: palabrasClave.destinos,
});

export default function DestinosPage() {
  return (
    <>
      <Suspense fallback={<Catalogo />}>
        <CatalogoDestinos />
      </Suspense>
      <GuiaDestinos />
    </>
  );
}
