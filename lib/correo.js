// Envía los formularios al correo de la agencia, DESDE EL NAVEGADOR.
//
// La página es estática (no hay servidor propio que mande correos), así que
// usamos FormSubmit (https://formsubmit.co): un servicio gratuito que recibe
// los datos y los reenvía al correo de config/site.js.
//
// IMPORTANTE (solo la primera vez): el primer envío no llega como mensaje,
// sino que FormSubmit manda a zentravelmed@gmail.com un correo de
// "Activate Form". Hay que abrirlo y hacer clic en "Activate Form".
// Desde ahí todos los formularios llegan solos.

import { empresa } from "@/config/site";

const DIRECCION = `https://formsubmit.co/ajax/${empresa.correo}`;
const LIMITE_MS = 25000; // si FormSubmit no responde en 25 s, se muestra el plan B

// La PRIMERA conexión con FormSubmit puede tardar 10-20 segundos; las
// siguientes, menos de 1. Por eso los formularios llaman a esto al abrirse:
// mientras la persona escribe, la conexión ya queda lista y el envío es rápido.
let preparado = false;
export function prepararCorreo() {
  if (preparado) return;
  preparado = true;
  fetch(DIRECCION, { method: "OPTIONS" }).catch(() => {});
}

// campos: { "Nombre": "...", "Correo": "...", ... } → así se ven en el correo
// responderA: correo del cliente (al darle "Responder" en Gmail le llega a él)
export async function enviarCorreo(asunto, campos, responderA) {
  try {
    const respuesta = await fetch(DIRECCION, {
      method: "POST",
      signal: AbortSignal.timeout(LIMITE_MS),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...campos,
        _subject: asunto,
        _replyto: responderA,
        _template: "table", // el correo llega como una tabla ordenada
        _captcha: "false", // ya tenemos nuestro propio antispam (honeypot)
      }),
    });
    const datos = await respuesta.json().catch(() => ({}));
    const ok = respuesta.ok && String(datos.success) === "true";
    if (!ok) console.error("FormSubmit no envió el correo:", datos.message ?? respuesta.status);
    return ok;
  } catch (error) {
    console.error("No se pudo conectar con FormSubmit:", error);
    return false;
  }
}
