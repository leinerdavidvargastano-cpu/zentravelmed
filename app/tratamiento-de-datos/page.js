// Página /tratamiento-de-datos: Política de Tratamiento de Datos Personales
// de la agencia (Ley 1581 de 2012 y Decreto 1074 de 2015, Capítulo 25).
// Los formularios de Contacto y Cotizar enlazan aquí.
//
// Los datos de la empresa (nombre, documento, dirección, correo, teléfono)
// salen de config/site.js. Si cambia algo, se cambia allá.
// Si la agencia cambia la política, actualizar también "vigente desde".

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { empresa } from "@/config/site";
import { metadatosPagina } from "@/lib/seo";

export const metadata = metadatosPagina({
  titulo: "Política de tratamiento de datos personales",
  descripcion: `Política de tratamiento de datos personales de ${empresa.nombre}: qué datos recogemos, para qué los usamos y cómo puedes consultarlos, corregirlos o pedir que los borremos (Ley 1581 de 2012).`,
  ruta: "/tratamiento-de-datos/",
});

const vigenteDesde = "4 de diciembre de 2026";

const { legal } = empresa;
const responsable = legal.titular ? `${legal.titular}, quien opera la marca ${empresa.nombre}` : empresa.nombre;

// Secciones de la política. Cada una: título y párrafos (o lista).
const secciones = [
  {
    titulo: "1. ¿Quién es el responsable de tus datos?",
    contenido: (
      <>
        <p>
          El responsable del tratamiento de tus datos personales es <strong>{responsable}</strong>,
          agencia de viajes ubicada en {empresa.ciudad}.
        </p>
        <ul>
          {legal.documento && <li>Documento: {legal.documento}</li>}
          {legal.direccion && <li>Dirección: {legal.direccion}</li>}
          {legal.rnt && <li>Registro Nacional de Turismo (RNT): {legal.rnt}</li>}
          <li>
            Correo: <a href={`mailto:${empresa.correo}`}>{empresa.correo}</a>
          </li>
          <li>Teléfono y WhatsApp: {empresa.telefono}</li>
          <li>
            Página web: <a href={empresa.url}>{empresa.url.replace("https://", "")}</a>
          </li>
        </ul>
      </>
    ),
  },
  {
    titulo: "2. ¿Qué datos recogemos?",
    contenido: (
      <>
        <p>Solo pedimos los datos necesarios para atender tu solicitud y organizar tu viaje:</p>
        <ul>
          <li>Datos de contacto: nombre, teléfono y correo electrónico.</li>
          <li>
            Datos del viaje: destino, fechas de salida y regreso, número de adultos y niños, y lo que
            nos cuentes en el mensaje.
          </li>
          <li>
            Si decides reservar con nosotros: los datos que pidan las aerolíneas, hoteles, navieras y
            demás proveedores para emitir tus reservas (por ejemplo, documento de identidad,
            pasaporte o fecha de nacimiento).
          </li>
        </ul>
        <p>
          No te pedimos datos sensibles (como datos de salud, origen étnico u opiniones políticas)
          por la página. Si para un viaje se necesita alguno (por ejemplo, una condición médica para
          la aerolínea), te lo pediremos aparte, te explicaremos para qué y no estás obligado a
          darlo.
        </p>
      </>
    ),
  },
  {
    titulo: "3. ¿Para qué usamos tus datos?",
    contenido: (
      <ul>
        <li>Responder tus mensajes y preguntas.</li>
        <li>Preparar y enviarte cotizaciones de viaje.</li>
        <li>Hacer reservas, emitir tiquetes y documentos de viaje con los proveedores turísticos.</li>
        <li>Acompañarte antes, durante y después del viaje.</li>
        <li>Cumplir obligaciones legales, contables y tributarias.</li>
        <li>
          Enviarte promociones y novedades de viaje, solo si nos das tu permiso. Puedes pedir que
          dejemos de enviarlas en cualquier momento.
        </li>
      </ul>
    ),
  },
  {
    titulo: "4. ¿Cómo damos la autorización?",
    contenido: (
      <p>
        Al marcar la casilla de autorización en los formularios de <Link href="/contacto">Contacto</Link>{" "}
        o <Link href="/cotizar">Cotizar</Link>, o al escribirnos por WhatsApp o correo, nos autorizas
        a tratar tus datos para las finalidades de esta política. Guardamos prueba de esa
        autorización. Puedes retirarla cuando quieras (ver punto 7).
      </p>
    ),
  },
  {
    titulo: "5. Datos de niños, niñas y adolescentes",
    contenido: (
      <p>
        Cuando un menor de edad viaja, sus datos nos los entrega su padre, madre o representante
        legal, y solo los usamos para organizar el viaje. Siempre respetamos el interés superior de
        los niños, niñas y adolescentes y sus derechos fundamentales.
      </p>
    ),
  },
  {
    titulo: "6. ¿Con quién compartimos tus datos?",
    contenido: (
      <>
        <p>No vendemos ni alquilamos tus datos. Solo los compartimos con:</p>
        <ul>
          <li>
            Los proveedores de tu viaje (aerolíneas, hoteles, navieras, operadores y aseguradoras),
            solo lo necesario para hacer tus reservas.
          </li>
          <li>
            Los servicios tecnológicos que usamos para recibir y guardar tus solicitudes (el hosting
            de la página, el correo electrónico, la base de datos y WhatsApp). Algunos de estos
            servicios guardan la información en servidores fuera de Colombia; lo hacemos con
            proveedores que protegen los datos, como lo exige la ley.
          </li>
          <li>Las autoridades, cuando una ley o una orden judicial lo exija.</li>
        </ul>
      </>
    ),
  },
  {
    titulo: "7. Tus derechos",
    contenido: (
      <>
        <p>Como titular de tus datos tienes derecho a:</p>
        <ul>
          <li>Conocer, actualizar y corregir tus datos personales.</li>
          <li>Pedir prueba de la autorización que nos diste.</li>
          <li>Saber para qué hemos usado tus datos.</li>
          <li>
            Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) si no respetamos
            la ley.
          </li>
          <li>
            Retirar tu autorización y pedir que borremos tus datos, siempre que no tengamos el deber
            legal o contractual de conservarlos.
          </li>
          <li>Consultar tus datos gratis.</li>
        </ul>
      </>
    ),
  },
  {
    titulo: "8. ¿Cómo hacer una consulta o un reclamo?",
    contenido: (
      <>
        <p>
          Escríbenos al correo <a href={`mailto:${empresa.correo}`}>{empresa.correo}</a> con tu
          nombre, tu documento, lo que necesitas y un dato de contacto para responderte.
        </p>
        <ul>
          <li>
            <strong>Consultas</strong> (saber qué datos tenemos y cómo los usamos): te respondemos en
            máximo 10 días hábiles. Si no alcanzamos, te avisamos y te respondemos en máximo 5 días
            hábiles más.
          </li>
          <li>
            <strong>Reclamos</strong> (corregir, actualizar o borrar datos, o retirar la
            autorización): te respondemos en máximo 15 días hábiles. Si no alcanzamos, te avisamos y
            te respondemos en máximo 8 días hábiles más. Si al reclamo le falta información, te la
            pedimos en los 5 días hábiles siguientes; si pasan 2 meses sin que nos la envíes,
            entendemos que desististe.
          </li>
        </ul>
        <p>
          Si después de hacer tu consulta o reclamo con nosotros no quedas conforme, puedes acudir a
          la Superintendencia de Industria y Comercio.
        </p>
      </>
    ),
  },
  {
    titulo: "9. ¿Cuánto tiempo guardamos tus datos?",
    contenido: (
      <p>
        Mientras sea necesario para atender tu solicitud o tu viaje, y después durante el tiempo que
        exijan las leyes contables, tributarias y de turismo. Cuando ya no los necesitemos, los
        borramos.
      </p>
    ),
  },
  {
    titulo: "10. Seguridad",
    contenido: (
      <p>
        Tomamos medidas para proteger tus datos contra pérdida, uso indebido o acceso no autorizado:
        la página usa conexión segura (https), los formularios solo permiten enviar información y
        solo el equipo de la agencia puede ver las solicitudes.
      </p>
    ),
  },
  {
    titulo: "11. Cambios a esta política",
    contenido: (
      <p>
        Si cambiamos esta política, publicaremos la nueva versión en esta página. Si el cambio es
        importante, te avisaremos por los datos de contacto que nos diste.
      </p>
    ),
  },
];

export default function TratamientoDatosPage() {
  return (
    <main className="flex-1">
      <section className="fondo-viaje w-full px-4 py-14 md:px-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-amarillo px-3 py-1 text-sm font-semibold text-negro">
          <ShieldCheck size={16} />
          Ley 1581 de 2012
        </p>
        <h1 className="mt-4 text-4xl font-bold text-rosa md:text-6xl">
          Política de tratamiento <span className="block text-3xl text-white md:text-4xl">de datos personales</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          Así cuidamos la información que nos compartes cuando nos escribes o cotizas un viaje.
        </p>
      </section>

      <section className="w-full bg-white px-4 py-14 md:px-10">
        <div className="politica mx-auto max-w-3xl space-y-10 text-lg leading-relaxed text-negro/80">
          {secciones.map((s) => (
            <div key={s.titulo}>
              <h2 className="text-2xl font-bold text-verde">{s.titulo}</h2>
              <div className="mt-3 space-y-3">{s.contenido}</div>
            </div>
          ))}

          <p className="border-t border-verde/10 pt-6 text-base text-gray-500">
            Esta política está vigente desde el {vigenteDesde}. Se rige por la Ley 1581 de 2012, el
            Decreto 1074 de 2015 y las demás normas colombianas sobre protección de datos personales.
          </p>
        </div>
      </section>
    </main>
  );
}
