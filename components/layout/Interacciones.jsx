"use client";

// Animaciones que necesitan JavaScript (los estilos están en app/globals.css):
//  1. Onda al hacer clic en cualquier botón con clase "boton".
//  2. Tarjetas en cascada: los grupos con data-revelar="cascada" muestran sus
//     tarjetas una tras otra la primera vez que llegan a la pantalla.
//     Las tarjetas que se agregan después (botón "Cargar más", filtros)
//     también entran animadas.
// Se monta una sola vez en app/layout.js y sirve para todas las páginas.
// No cambia ningún atributo del HTML (solo usa animaciones del navegador),
// para no chocar con React.

import { useEffect } from "react";

const ENTRADA = [
  { opacity: 0, transform: "translateY(28px) scale(0.98)" },
  { opacity: 1, transform: "none" },
];

export default function Interacciones() {
  useEffect(() => {
    const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- 1. Onda al hacer clic ----------
    function alPresionar(e) {
      if (menosMovimiento) return;
      const boton = e.target.closest?.(".boton");
      if (!boton || boton.disabled) return;
      const caja = boton.getBoundingClientRect();
      const onda = document.createElement("span");
      onda.className = "onda-clic";
      onda.style.left = `${e.clientX - caja.left}px`;
      onda.style.top = `${e.clientY - caja.top}px`;
      boton.appendChild(onda);
      onda.addEventListener("animationend", () => onda.remove());
    }
    document.addEventListener("pointerdown", alPresionar);

    // Con "menos movimiento" las tarjetas ya se ven (el CSS no las esconde)
    if (menosMovimiento) {
      return () => document.removeEventListener("pointerdown", alPresionar);
    }

    // ---------- 2. Tarjetas en cascada ----------
    const observados = new WeakSet(); // grupos que ya se están vigilando
    const revelados = new WeakSet(); // grupos que ya llegaron a la pantalla
    const animadas = new WeakSet(); // tarjetas que ya entraron

    function animar(tarjetas) {
      let orden = 0;
      for (const tarjeta of tarjetas) {
        if (animadas.has(tarjeta)) continue;
        animadas.add(tarjeta);
        tarjeta.animate(ENTRADA, {
          duration: 700,
          delay: Math.min(orden++, 7) * 80,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both", // se queda visible al terminar (el CSS la tiene escondida)
        });
      }
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          revelados.add(entrada.target);
          observador.unobserve(entrada.target);
          animar(entrada.target.children);
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    function buscarGrupos() {
      document.querySelectorAll('[data-revelar="cascada"]').forEach((grupo) => {
        if (observados.has(grupo)) return;
        observados.add(grupo);
        observador.observe(grupo);
      });
    }
    buscarGrupos();

    // Páginas nuevas (al navegar) y tarjetas que se agregan después
    const vigilante = new MutationObserver((cambios) => {
      for (const cambio of cambios) {
        if (revelados.has(cambio.target)) {
          animar([...cambio.addedNodes].filter((n) => n.nodeType === 1));
        }
      }
      buscarGrupos();
    });
    vigilante.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("pointerdown", alPresionar);
      observador.disconnect();
      vigilante.disconnect();
    };
  }, []);

  return null;
}
