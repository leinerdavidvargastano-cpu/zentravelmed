"use client";
// Video en un marco HORIZONTAL (16:9), pensado para videos grabados en
// vertical con el celular (9:16).
//
// Recortar un video vertical a horizontal borra ~70% de la imagen, así que
// se muestra COMPLETO en el centro y los lados se rellenan con el mismo video
// ampliado y difuminado (como hacen YouTube e Instagram). Si algún día el
// video ya es horizontal, se ve normal y el fondo difuminado no se nota.
//
// Se reproduce solo, sin sonido y en bucle (los navegadores solo permiten
// reproducir solo un video si está silenciado). Botones: sonido y pantalla completa.

import { useEffect, useRef, useState } from "react";
import { Maximize2, Volume2, VolumeX } from "lucide-react";

export default function VideoHorizontal({ src, poster, titulo }) {
  const principal = useRef(null);
  const fondo = useRef(null);
  const [silenciado, setSilenciado] = useState(true);

  // El video de fondo sigue al principal (mismo momento del video)
  useEffect(() => {
    const v = principal.current;
    const f = fondo.current;
    const sincronizar = () => {
      if (Math.abs(f.currentTime - v.currentTime) > 0.3) f.currentTime = v.currentTime;
      if (v.paused) f.pause();
      else f.play().catch(() => {});
    };
    v.addEventListener("play", sincronizar);
    v.addEventListener("pause", sincronizar);
    v.addEventListener("seeked", sincronizar);
    const reloj = setInterval(sincronizar, 2000);
    return () => {
      v.removeEventListener("play", sincronizar);
      v.removeEventListener("pause", sincronizar);
      v.removeEventListener("seeked", sincronizar);
      clearInterval(reloj);
    };
  }, []);

  function cambiarSonido() {
    const v = principal.current;
    v.muted = !v.muted;
    setSilenciado(v.muted);
    if (!v.muted) v.play();
  }

  function pantallaCompleta() {
    const v = principal.current;
    if (v.requestFullscreen) v.requestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone
  }

  return (
    // Horizontal (16:9) desde tablet. En celular, 4:5: en una pantalla angosta
    // un marco horizontal dejaría el video vertical diminuto.
    <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-video rounded-3xl bg-negro shadow-2xl shadow-black/50 ring-1 ring-white/15">
      {/* Fondo: el mismo video, ampliado y difuminado */}
      <video
        ref={fondo}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl"
      />

      {/* Video principal, completo (sin recortar) */}
      <video
        ref={principal}
        src={src}
        poster={poster}
        title={titulo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="relative h-full w-full object-contain"
      />

      {/* Botones */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          type="button"
          onClick={pantallaCompleta}
          aria-label="Ver en pantalla completa"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-negro/70 text-rosa backdrop-blur hover:bg-negro"
        >
          <Maximize2 size={20} />
        </button>
        <button
          type="button"
          onClick={cambiarSonido}
          aria-label={silenciado ? "Activar sonido" : "Silenciar"}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-negro/70 text-rosa backdrop-blur hover:bg-negro"
        >
          {silenciado ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </div>
  );
}
