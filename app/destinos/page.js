// Página /destinos.
// El catálogo lee la URL en el navegador (useSearchParams). Next.js pide
// envolverlo en <Suspense>: mientras el navegador lee la URL se muestra el
// esqueleto con brillo (el mismo de loading.js).

import { Suspense } from "react";
import CatalogoDestinos from "@/components/destinos/CatalogoDestinos";
import CargandoDestinos from "@/app/destinos/loading";
import { metadatosPagina } from "@/lib/seo";

export const metadata = metadatosPagina({
  titulo: "Destinos de viaje en Colombia y el mundo",
  descripcion:
    "Destinos en Colombia y el mundo: Cartagena, San Andrés, Eje Cafetero, Cancún, Punta Cana, Europa y cruceros. Filtra por playa, cultura o aventura y cotiza con Zen Travel Medellín.",
  ruta: "/destinos/",
});

export default function DestinosPage() {
  return (
    <Suspense fallback={<CargandoDestinos />}>
      <CatalogoDestinos />
    </Suspense>
  );
}
