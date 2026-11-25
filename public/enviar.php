<?php
// Recibe los formularios de la página (contacto y cotización) y los manda
// por correo a la agencia, DESDE EL PROPIO HOSTING de Hostinger (PHP mail()).
// Reemplaza a FormSubmit, que dejó de responder.
//
// La página (lib/correo.js) envía un JSON así:
//   { "asunto": "...", "campos": { "Nombre": "...", ... }, "responderA": "cliente@...", "sitioWeb": "" }
// y este archivo responde { "ok": true } o { "ok": false, "error": "..." }.
//
// El correo llega con diseño (HTML con los colores de la marca) y además en
// texto simple, para los programas de correo que no muestran diseño.
//
// Protecciones: solo POST, solo desde zentravelmed.com, campo trampa antispam,
// límites de tamaño, máximo 5 envíos cada 10 minutos por persona, todo el texto
// del cliente se "escapa" en el HTML y se limpian saltos de línea en encabezados.

// ---------- Configuración ----------
const DESTINO   = 'zentravelmed@gmail.com';            // a dónde llegan los mensajes
const REMITENTE = 'no-reply@zentravelmed.com';         // debe ser del dominio (Hostinger lo exige)
const NOMBRE    = 'Formulario zentravelmed.com';
const DOMINIOS  = ['zentravelmed.com', 'www.zentravelmed.com'];

// ---------- Diseño del correo ----------
// Plantillas con huecos {{ASÍ}} que se llenan más abajo. Los estilos van
// "en línea" porque Gmail ignora casi todo lo demás.
// Colores de la marca: verde #0a4834, rosa #ebcad0, amarillo #d3c511.

const PLANTILLA = <<<'HTML'
<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zen Travel Medellín</title></head>
<body style="margin:0;padding:0;background:#f3ece6;font-family:Arial,Helvetica,sans-serif;color:#111418;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3ece6;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;">

  <!-- Encabezado verde con logo -->
  <tr><td style="background:#0a4834;padding:28px 28px 26px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td width="64" valign="middle"><img src="https://zentravelmed.com/icon.png" width="56" height="56" alt="Zen Travel Medellín" style="display:block;border-radius:50%;background:#ffffff;"></td>
      <td valign="middle" style="padding-left:14px;">
        <div style="font-size:20px;font-weight:bold;color:#ebcad0;">Zen Travel Medellín</div>
        <div style="font-size:13px;color:#c9d6d0;">Mundo de experiencias</div>
      </td>
      <td align="right" valign="middle">
        <span style="display:inline-block;background:#d3c511;color:#111418;font-size:12px;font-weight:bold;padding:6px 12px;border-radius:999px;white-space:nowrap;">{{ETIQUETA}}</span>
      </td>
    </tr></table>
    <div style="margin-top:22px;font-size:26px;line-height:1.25;font-weight:bold;color:#ffffff;">{{TITULO}}</div>
  </td></tr>

  {{RESUMEN}}

  <!-- Datos -->
  <tr><td style="padding:22px 28px 4px;">
    <div style="font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#5c8577;margin-bottom:4px;">Datos del cliente</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0 8px;">
      {{FILAS}}
    </table>
  </td></tr>

  {{RECUADRO}}

  <!-- Botones -->
  <tr><td align="center" style="padding:18px 22px 8px;">{{BOTONES}}</td></tr>

  <!-- Pie -->
  <tr><td style="padding:18px 28px 26px;text-align:center;font-size:12px;line-height:1.6;color:#6b7280;">
    Recibido el {{FECHA}} desde el formulario de <a href="https://zentravelmed.com" style="color:#0a4834;font-weight:bold;text-decoration:none;">zentravelmed.com</a><br>
    Si le das <b>Responder</b>, el correo le llega directo al cliente.
  </td></tr>

</table>
</td></tr></table>
</body></html>
HTML;

const RESUMEN = <<<'HTML'
  <!-- Resumen del viaje -->
  <tr><td style="padding:24px 28px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf3f4;border:1px solid #ebcad0;border-radius:16px;">
      <tr><td style="padding:18px 20px;">
        <div style="font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#5c8577;">&#9992;&#65039; Destino</div>
        <div style="font-size:26px;font-weight:bold;color:#0a4834;margin-top:2px;">{{DESTINO}}</div>
        <div style="margin-top:12px;font-size:14px;line-height:1.8;color:#111418;">
          &#128197;&nbsp; {{FECHAS}}<br>
          &#128101;&nbsp; {{VIAJEROS}}
        </div>
      </td></tr>
    </table>
  </td></tr>
HTML;

const FILA = <<<'HTML'
      <tr>
        <td style="background:#f6f4f1;border-radius:12px 0 0 12px;padding:12px 14px;width:36%;font-size:13px;color:#6b7280;vertical-align:top;">{{CAMPO}}</td>
        <td style="background:#f6f4f1;border-radius:0 12px 12px 0;padding:12px 14px;font-size:15px;font-weight:bold;color:#111418;vertical-align:top;word-break:break-word;">{{VALOR}}</td>
      </tr>
HTML;

const RECUADRO = <<<'HTML'
  <tr><td style="padding:8px 28px 4px;">
    <div style="font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#5c8577;margin-bottom:10px;">{{TITULO}}</div>
    <div style="background:#fffbe6;border-left:4px solid #d3c511;border-radius:12px;padding:14px 16px;font-size:15px;line-height:1.55;color:#111418;">{{TEXTO}}</div>
  </td></tr>
HTML;

const BOTON = <<<'HTML'
<a href="{{URL}}" style="display:inline-block;margin:6px;background:{{FONDO}};color:{{COLOR}};font-size:15px;font-weight:bold;text-decoration:none;padding:14px 22px;border-radius:12px;">{{TEXTO}}</a>
HTML;

// ---------- Funciones ----------

function responder($ok, $error = '', $codigo = 200) {
    http_response_code($codigo);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

// Quita saltos de línea y caracteres de control (para encabezados y textos cortos)
function limpiar($texto, $max) {
    $texto = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string) $texto);
    return mb_substr(trim($texto), 0, $max, 'UTF-8');
}

// Texto seguro para meter dentro del HTML
function h($texto) {
    return htmlspecialchars((string) $texto, ENT_QUOTES, 'UTF-8');
}

// Llena los huecos {{ASÍ}} de una plantilla
function llenar($plantilla, $valores) {
    return strtr($plantilla, $valores);
}

// ---------- Programa ----------

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

// 1) Solo POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(false, 'Método no permitido', 405);

// 2) Solo desde la página de la agencia
$origen = parse_url($_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? ''), PHP_URL_HOST);
if (!in_array($origen, DOMINIOS, true)) responder(false, 'Origen no permitido', 403);

// 3) Leer el JSON (máximo 20 KB)
$crudo = file_get_contents('php://input', false, null, 0, 20000);
$datos = json_decode($crudo, true);
if (!is_array($datos) || !isset($datos['campos']) || !is_array($datos['campos'])) {
    responder(false, 'Datos inválidos', 400);
}

// 4) Antispam: el campo escondido debe venir vacío
if (!empty($datos['sitioWeb'])) responder(true); // a los robots les decimos "ok" y no mandamos nada

// 5) Máximo 5 envíos cada 10 minutos por IP
$ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ($_SERVER['REMOTE_ADDR'] ?? 'desconocida');
$ip = trim(explode(',', $ip)[0]);
$archivo = sys_get_temp_dir() . '/zentravel_' . md5($ip);
$ahora = time();
$envios = [];
if (is_file($archivo)) {
    $envios = array_filter(
        array_map('intval', explode(',', (string) @file_get_contents($archivo))),
        fn($t) => $t > $ahora - 600
    );
}
if (count($envios) >= 5) responder(false, 'Demasiados envíos. Intenta en unos minutos.', 429);
$envios[] = $ahora;
@file_put_contents($archivo, implode(',', $envios));

// 6) Leer los campos (limpios y con límite de tamaño)
date_default_timezone_set('America/Bogota');
$asunto = limpiar($datos['asunto'] ?? 'Nuevo mensaje desde la página', 150);
$campos = [];
foreach ($datos['campos'] as $campo => $valor) {
    if (count($campos) >= 15) break;
    // El mensaje puede tener varias líneas: solo se quitan caracteres raros
    $campos[limpiar($campo, 40)] = mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', '', (string) $valor)), 0, 2000, 'UTF-8');
}

$esCotizacion = isset($campos['Destino']);
$nombre       = $campos['Nombre'] ?? 'Cliente';
$primerNombre = explode(' ', trim($nombre))[0];
$correo       = $campos['Correo'] ?? '';
$telefono     = $campos['Teléfono / WhatsApp'] ?? ($campos['Teléfono'] ?? '');
$textoLargo   = $esCotizacion ? 'Comentarios' : 'Mensaje';
$fecha        = date('d/m/Y \a \l\a\s g:i a');

// 7) Versión en texto simple
$texto = ($esCotizacion ? 'NUEVA COTIZACIÓN' : 'NUEVO MENSAJE') . " desde zentravelmed.com\n\n";
foreach ($campos as $campo => $valor) $texto .= "$campo:\n$valor\n\n";
$texto .= "Recibido el $fecha.\nPara contestarle al cliente, usa \"Responder\".\n";

// 8) Versión con diseño (HTML)

// Botón de WhatsApp: número colombiano de 10 dígitos (3xx...) → se agrega el 57
$digitos = preg_replace('/\D/', '', $telefono);
if (strlen($digitos) === 10 && $digitos[0] === '3') $digitos = '57' . $digitos;
$saludo = $esCotizacion
    ? "Hola $primerNombre, te escribimos de Zen Travel Medellín por tu cotización a " . ($campos['Destino'] ?? '') . '.'
    : "Hola $primerNombre, te escribimos de Zen Travel Medellín por tu mensaje.";

$botones = '';
if (strlen($digitos) >= 10) {
    $botones .= llenar(BOTON, [
        '{{URL}}' => h('https://wa.me/' . $digitos . '?text=' . rawurlencode($saludo)),
        '{{FONDO}}' => '#25D366', '{{COLOR}}' => '#ffffff', '{{TEXTO}}' => 'Responder por WhatsApp',
    ]);
}
if (filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    $botones .= llenar(BOTON, [
        '{{URL}}' => h('mailto:' . $correo . '?subject=' . rawurlencode('Re: ' . $asunto)),
        '{{FONDO}}' => '#d3c511', '{{COLOR}}' => '#111418', '{{TEXTO}}' => 'Responder por correo',
    ]);
}

// Resumen grande de la cotización (destino, fechas y viajeros)
$resumen = '';
if ($esCotizacion) {
    $regreso = $campos['Fecha de regreso'] ?? '';
    $fechas = 'Salida ' . h($campos['Fecha de salida'] ?? '')
        . ($regreso !== '' && $regreso !== '(sin fecha)' ? ' &rarr; regreso ' . h($regreso) : ' &middot; sin fecha de regreso');
    $ninos = (int) ($campos['Niños'] ?? 0);
    $viajeros = h($campos['Adultos'] ?? '1') . ' adulto(s)' . ($ninos ? " y $ninos niño(s)" : '');
    $resumen = llenar(RESUMEN, [
        '{{DESTINO}}' => h($campos['Destino'] ?? ''),
        '{{FECHAS}}' => $fechas,
        '{{VIAJEROS}}' => $viajeros,
    ]);
}

// Tabla de datos (lo del resumen y el mensaje largo no se repiten aquí)
$enResumen = $esCotizacion ? ['Destino', 'Fecha de salida', 'Fecha de regreso', 'Adultos', 'Niños'] : [];
$filas = '';
foreach ($campos as $campo => $valor) {
    if ($campo === $textoLargo || in_array($campo, $enResumen, true)) continue;
    $filas .= llenar(FILA, ['{{CAMPO}}' => h($campo), '{{VALOR}}' => nl2br(h($valor))]);
}

$mensajeLargo = $campos[$textoLargo] ?? '';
$recuadro = ($mensajeLargo !== '' && $mensajeLargo !== '(ninguno)')
    ? llenar(RECUADRO, ['{{TITULO}}' => h($textoLargo), '{{TEXTO}}' => nl2br(h($mensajeLargo))])
    : '';

$html = llenar(PLANTILLA, [
    '{{ETIQUETA}}' => $esCotizacion ? 'Nueva cotización' : 'Nuevo mensaje',
    '{{TITULO}}'   => h($primerNombre) . ($esCotizacion ? ' quiere cotizar un viaje' : ' te escribió'),
    '{{RESUMEN}}'  => $resumen,
    '{{FILAS}}'    => $filas,
    '{{RECUADRO}}' => $recuadro,
    '{{BOTONES}}'  => $botones,
    '{{FECHA}}'    => h($fecha),
]);

// 9) Enviar (texto + HTML en el mismo correo)
$limite = 'zt_' . md5(uniqid('', true));
$encabezados = [
    'From: =?UTF-8?B?' . base64_encode(NOMBRE) . '?= <' . REMITENTE . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/alternative; boundary="' . $limite . '"',
    'X-Mailer: zentravelmed.com',
];
$responderA = limpiar($datos['responderA'] ?? '', 120);
if (filter_var($responderA, FILTER_VALIDATE_EMAIL)) {
    $encabezados[] = 'Reply-To: ' . $responderA;
}

$cuerpo = "--$limite\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($texto))
    . "--$limite\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($html))
    . "--$limite--\r\n";

$asuntoCodificado = '=?UTF-8?B?' . base64_encode($asunto) . '?=';

// "-f" pone el remitente real del sobre (mejora que Gmail lo acepte)
$enviado = @mail(DESTINO, $asuntoCodificado, $cuerpo, implode("\r\n", $encabezados), '-f' . REMITENTE);

if (!$enviado) responder(false, 'El servidor no pudo enviar el correo', 500);
responder(true);
