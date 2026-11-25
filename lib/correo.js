// Envía los formularios al correo de la agencia.
//
// La página es estática, pero Hostinger sí ejecuta PHP: el archivo
// public/enviar.php (se publica como /enviar.php) recibe los datos y manda
// el correo a zentravelmed@gmail.com desde el propio hosting.
// (Antes se usaba FormSubmit, pero dejó de responder.)
//
// Ojo: en "npm run dev" no hay PHP, así que el envío falla y se muestra
// el plan B de WhatsApp. Funciona en la página publicada en Hostinger.

const DIRECCION = "/enviar.php";
const LIMITE_MS = 20000; // si no responde en 20 s, se muestra el plan B (WhatsApp)

// campos: { "Nombre": "...", "Correo": "...", ... } → así se ven en el correo
// responderA: correo del cliente (al darle "Responder" en Gmail le llega a él)
// sitioWeb: el campo trampa antispam (debe ir vacío)
export async function enviarCorreo(asunto, campos, responderA, sitioWeb = "") {
  try {
    const respuesta = await fetch(DIRECCION, {
      method: "POST",
      signal: AbortSignal.timeout(LIMITE_MS),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ asunto, campos, responderA, sitioWeb }),
    });
    const datos = await respuesta.json().catch(() => ({}));
    if (!respuesta.ok || datos.ok !== true) {
      console.error("No se envió el correo:", datos.error ?? respuesta.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("No se pudo conectar con enviar.php:", error);
    return false;
  }
}
