// Pie de página. No necesita "use client" porque no tiene estado:
// solo muestra información.
// Los títulos de las columnas son <p> (no <h2>): así no ensucian la
// estructura de títulos que Google lee en cada página.
// "Destinos populares" agrega enlaces internos a los destinos más buscados.

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { empresa, enlaces } from "@/config/site";
import RedesSociales from "@/components/ui/RedesSociales";

const populares = [
  { nombre: "Cartagena", ruta: "/destinos/cartagena" },
  { nombre: "San Andrés", ruta: "/destinos/san-andres" },
  { nombre: "Santa Marta", ruta: "/destinos/santa-marta" },
  { nombre: "Eje Cafetero", ruta: "/destinos/salento" },
  { nombre: "Cancún", ruta: "/destinos/cancun" },
  { nombre: "Punta Cana", ruta: "/destinos/punta-cana" },
  { nombre: "Cruceros por el Caribe", ruta: "/destinos/cruceros-caribe", texto: "Cruceros por el Caribe" },
  { nombre: "Europa: España", ruta: "/destinos/espana" },
];

const tituloColumna = "font-semibold text-rosa";

export default function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="bg-negro text-white/70">
      <div className="grid w-full gap-10 px-4 py-12 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        {/* Columna 1: logo y lema */}
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo-pequeno.webp"
              alt="Logo de Zen Travel Medellín, agencia de viajes"
              width={56}
              height={56}
              className="rounded-full bg-white"
            />
            <span className="text-lg font-bold text-rosa">{empresa.nombre}</span>
          </div>
          <p className="mt-4 font-semibold text-white">{empresa.promesa}</p>
          <p className="mt-3">{empresa.lema}.</p>
          <p className="text-sm">Agencia de viajes en {empresa.ciudad}.</p>
        </div>

        {/* Columna 2: páginas */}
        <nav aria-label="Páginas del sitio">
          <p className={tituloColumna}>Páginas</p>
          <ul className="mt-4 space-y-2">
            {enlaces.map((enlace) => (
              <li key={enlace.ruta}>
                <Link href={enlace.ruta} className="hover:text-amarillo">
                  {enlace.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cotizar" className="hover:text-amarillo">
                Cotizar viaje
              </Link>
            </li>
          </ul>
        </nav>

        {/* Columna 3: destinos más buscados (enlaces internos) */}
        <nav aria-label="Destinos populares">
          <p className={tituloColumna}>Destinos populares</p>
          <ul className="mt-4 space-y-2">
            {populares.map((d) => (
              <li key={d.ruta}>
                <Link href={d.ruta} className="hover:text-amarillo">
                  {d.texto ?? `Viajes a ${d.nombre}`}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Columna 4: contacto */}
        <div>
          <p className={tituloColumna}>Contacto</p>
          <ul className="mt-4 space-y-3">
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-amarillo" />
              <a href={`mailto:${empresa.correo}`} className="hover:text-amarillo">
                {empresa.correo}
              </a>
            </li>
            {/* El teléfono solo aparece cuando se llene en config/site.js */}
            {empresa.telefono && (
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-amarillo" />
                <a href={`tel:${empresa.telefono.replaceAll(" ", "")}`} className="hover:text-amarillo">
                  {empresa.telefono}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2">
              <MapPin size={18} className="text-amarillo" />
              <span>{empresa.ciudad}</span>
            </li>
          </ul>

          {/* Redes: solo aparecen las que tengan enlace (config/site.js) */}
          <p className={`mt-6 ${tituloColumna}`}>Síguenos</p>
          <RedesSociales className="mt-3" />
        </div>
      </div>

      {/* Franja final */}
      <div className="border-t border-white/10 px-4 pb-28 pt-4 text-center text-sm md:pb-4">
        <p>
          © {anio} {empresa.nombre} · Agencia de viajes en Medellín, Colombia. Todos los derechos reservados.
        </p>
        {/* Enlaces legales y RNT (el RNT sale solo cuando esté en config/site.js) */}
        <p className="mt-2 text-xs">
          <Link href="/tratamiento-de-datos" className="underline hover:text-amarillo">
            Política de tratamiento de datos
          </Link>
          {empresa.legal.rnt && (
            <>
              <span className="hidden md:inline"> · </span>
              <span className="mt-1 block md:mt-0 md:inline">Registro Nacional de Turismo · RNT {empresa.legal.rnt}</span>
            </>
          )}
        </p>
        {/* Crédito de quien desarrolló la página */}
        <p className="mt-2 text-xs text-white/50">
          Página desarrollada por <span className="font-semibold text-white/70">TanoSoft</span> ·{" "}
          <a href="mailto:tanosoft2002@gmail.com" className="hover:text-amarillo">
            tanosoft2002@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}
