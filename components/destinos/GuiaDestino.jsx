// Guía de un destino (data/guias.js): descripción del lugar, qué puedes hacer
// y para qué tipo de viajero es perfecto. Va dentro de "Sobre [destino]".

import { CircleCheck, Heart, Landmark, Leaf, Mountain, PartyPopper, ShoppingBag, TreePalm, Users, UtensilsCrossed } from "lucide-react";
import { guias } from "@/data/guias";

// Tipos de viajero: texto e ícono de cada uno
const publicos = {
  parejas: { texto: "Parejas", icono: Heart },
  familias: { texto: "Familias", icono: Users },
  amigos: { texto: "Grupos de amigos", icono: PartyPopper },
  aventureros: { texto: "Aventureros", icono: Mountain },
  cultura: { texto: "Amantes de la cultura", icono: Landmark },
  relax: { texto: "Descanso y relax", icono: TreePalm },
  naturaleza: { texto: "Amantes de la naturaleza", icono: Leaf },
  gastronomia: { texto: "Amantes de la buena comida", icono: UtensilsCrossed },
  compras: { texto: "Compras", icono: ShoppingBag },
};

export default function GuiaDestino({ destino }) {
  const guia = guias[destino.slug];
  if (!guia) return null;

  return (
    <>
      {/* Descripción del lugar */}
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-negro/75">{guia.sobre}</p>

      {/* Qué puedes hacer */}
      <h3 className="mt-10 text-xl font-bold text-verde">Qué puedes hacer en {destino.nombre}</h3>
      <ul className="mt-4 grid max-w-2xl gap-3 sm:grid-cols-2">
        {guia.hacer.map((item) => (
          <li key={item} className="flex items-start gap-3 rounded-2xl bg-rosa/25 p-4 text-negro/80">
            <CircleCheck size={20} className="mt-0.5 shrink-0 text-verde" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      {/* Perfecto para */}
      <h3 className="mt-10 text-xl font-bold text-verde">¿Para quién es ideal {destino.nombre}?</h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {guia.ideal.map((clave) => {
          const p = publicos[clave];
          if (!p) return null;
          return (
            <li key={clave} className="flex items-center gap-2 rounded-full bg-verde px-4 py-2 font-semibold text-rosa">
              <p.icono size={16} aria-hidden="true" />
              {p.texto}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 max-w-2xl leading-relaxed text-negro/75">{guia.porque}</p>
    </>
  );
}
