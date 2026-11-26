// "Lo imperdible de [destino]": las 3 cosas destacadas de cada lugar
// (data/destacados.js), en tarjetas numeradas con un ícono.

import { Building2, Compass, Landmark, Mountain, Palette, ShoppingBag, TreePalm, UtensilsCrossed, Waves } from "lucide-react";
import { destacados } from "@/data/destacados";

const iconos = {
  historia: Landmark,
  playa: TreePalm,
  comida: UtensilsCrossed,
  naturaleza: Mountain,
  aventura: Compass,
  cultura: Palette,
  ciudad: Building2,
  compras: ShoppingBag,
  agua: Waves,
};

export default function Destacados({ destino }) {
  const lista = destacados[destino.slug];
  if (!lista?.length) return null;

  return (
    <section aria-labelledby="imperdibles">
      <p className="text-sm font-semibold uppercase tracking-widest text-verde/70">Qué hacer</p>
      <h2 id="imperdibles" className="mt-1 text-3xl font-bold text-verde md:text-4xl">
        Lo imperdible de {destino.nombre}
      </h2>
      <ol className="mt-6 grid gap-5 md:grid-cols-3">
        {lista.map((d, i) => {
          const Icono = iconos[d.icono] ?? Compass;
          return (
            <li key={d.titulo} className="relative flex flex-col rounded-3xl bg-white p-6 shadow-md ring-1 ring-verde/5">
              <span className="absolute right-5 top-4 text-5xl font-bold text-rosa">{i + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-verde text-amarillo">
                <Icono size={24} />
              </span>
              <h3 className="mt-4 pr-8 text-xl font-bold text-verde">{d.titulo}</h3>
              <p className="mt-2 text-negro/75">{d.texto}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
