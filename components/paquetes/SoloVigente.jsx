"use client";
// Oculta una promoción cuando ya pasó su fecha ("hasta" en data/promociones.js).
// La página es estática: al compilar ya se quitan las vencidas, pero si la
// página se publicó antes, esto la esconde en el navegador del visitante.

import { useEffect, useState } from "react";
import { promocionVencida } from "@/data/promociones";

export default function SoloVigente({ promocion, children }) {
  const [vencida, setVencida] = useState(false);

  useEffect(() => {
    // La fecha de hoy solo se conoce en el navegador
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVencida(promocionVencida(promocion));
  }, [promocion]);

  return vencida ? null : children;
}
