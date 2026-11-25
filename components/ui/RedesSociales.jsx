// Botones redondos de las redes sociales (Facebook, Instagram, TikTok).
// Los enlaces salen de config/site.js (empresa.redes); las vacías no aparecen.
//  - tema "oscuro": para fondos oscuros (pie de página, secciones verdes)
//  - tema "claro":  para fondos blancos
//  - conNombre:     muestra "Facebook", "Instagram" al lado del ícono
//
// Los íconos van dibujados aquí porque lucide-react ya no trae logos de marcas.

import { empresa } from "@/config/site";

const iconos = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
      <path d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.6 1.6-1.6h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6v3.2h2.7v8h3.2z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-5 w-5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
      <path d="M16.5 3h-3.2v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.3a6 6 0 1 0 5.1 5.9V9.1a7.6 7.6 0 0 0 4.3 1.3V7.2a4.3 4.3 0 0 1-4.3-4.2z" />
    </svg>
  ),
};

const nombres = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };

const estilos = {
  oscuro: "bg-white/10 text-white hover:bg-amarillo hover:text-negro",
  claro: "bg-verde text-rosa hover:bg-amarillo hover:text-negro",
};

export default function RedesSociales({ tema = "oscuro", conNombre = false, className = "" }) {
  const redes = Object.entries(empresa.redes).filter(([, url]) => url);
  if (redes.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {redes.map(([red, url]) => (
        <li key={red}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${empresa.nombre} en ${nombres[red]}`}
            className={`flex items-center gap-2 rounded-full font-semibold transition hover:-translate-y-0.5 ${
              conNombre ? "py-2 pl-2 pr-4" : "h-10 w-10 justify-center"
            } ${estilos[tema]}`}
          >
            {conNombre ? (
              <span className="flex h-7 w-7 items-center justify-center">{iconos[red]}</span>
            ) : (
              iconos[red]
            )}
            {conNombre && nombres[red]}
          </a>
        </li>
      ))}
    </ul>
  );
}
