// Página de inicio. Cada sección es un componente aparte
// dentro de components/home/.
//
// Orden: primero lo que más se vende (República Dominicana), después una
// muestra de cada tipo de viaje (Caribe, Europa, internacionales, cruceros)
// para que la gente vea los destinos sin tener que entrar al catálogo.

import Hero from "@/components/home/Hero";
import PromesaHumana from "@/components/home/PromesaHumana";
import Experiencias from "@/components/home/Experiencias";
import RepublicaDominicana from "@/components/home/RepublicaDominicana";
import MuestraDestinos from "@/components/home/MuestraDestinos";
import CircuitosEuropa from "@/components/home/CircuitosEuropa";
import Cruceros from "@/components/home/Cruceros";
import GaleriaCruceros from "@/components/home/GaleriaCruceros";
import VideosViaje from "@/components/home/VideosViaje";
import Hablamos from "@/components/home/Hablamos";
import AgenciaMedellin from "@/components/home/AgenciaMedellin";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <PromesaHumana />
      <Experiencias />
      <RepublicaDominicana />
      <MuestraDestinos
        etiqueta="Playas y relax"
        titulo="Islas y playas del Caribe"
        texto="Punta Cana, Aruba, Curazao, Cancún y lo mejor del Caribe colombiano: San Andrés, Cartagena, Islas del Rosario y Providencia. Elige tu playa y te armamos el plan."
        slugs={["punta-cana", "aruba", "curazao", "cancun", "san-andres", "cartagena", "islas-del-rosario", "providencia"]}
        enlace="/destinos?tipo=playa"
        textoEnlace="Ver todas las playas"
      />
      <CircuitosEuropa />
      <MuestraDestinos
        etiqueta="Destinos internacionales"
        titulo="Viaja por el mundo desde Medellín"
        texto="Estados Unidos, Suramérica y destinos lejanos: compras en Miami, Nueva York, Machu Picchu, Río de Janeiro y mucho más."
        slugs={["miami", "nueva-york", "cusco", "rio-de-janeiro"]}
        enlace="/destinos?region=internacional"
        textoEnlace="Ver todos los destinos internacionales"
        fondo="bg-gray-50"
      />
      <Cruceros />
      <GaleriaCruceros />
      <VideosViaje />
      <AgenciaMedellin />
      <Hablamos />
    </main>
  );
}
