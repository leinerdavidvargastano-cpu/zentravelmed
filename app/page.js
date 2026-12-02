// Página de inicio. Cada sección es un componente aparte
// dentro de components/home/. Las iremos agregando una por una.

import Hero from "@/components/home/Hero";
import PromesaHumana from "@/components/home/PromesaHumana";
import Experiencias from "@/components/home/Experiencias";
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
      <Cruceros />
      <GaleriaCruceros />
      <VideosViaje />
      <AgenciaMedellin />
      <Hablamos />
    </main>
  );
}
