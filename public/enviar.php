<?php
// Recibe los formularios de la página (contacto y cotización) y los manda
// por correo a la agencia, DESDE EL PROPIO HOSTING de Hostinger (PHP mail()).
// Reemplaza a FormSubmit, que dejó de responder.
//
// La página (lib/correo.js) envía un JSON así:
//   { "asunto": "...", "campos": { "Nombre": "...", ... }, "responderA": "cliente@...", "sitioWeb": "" }
// y este archivo responde { "ok": true } o { "ok": false, "error": "..." }.
//
// Protecciones: solo POST, solo desde zentravelmed.com, campo trampa antispam,
// límites de tamaño, máximo 5 envíos cada 10 minutos por persona y limpieza de
// saltos de línea en los encabezados (evita que usen el formulario para spam).

// ---------- Configuración ----------
const DESTINO   = 'zentravelmed@gmail.com';            // a dónde llegan los mensajes
const REMITENTE = 'no-reply@zentravelmed.com';         // debe ser del dominio (Hostinger lo exige)
const NOMBRE    = 'Formulario zentravelmed.com';
const DOMINIOS  = ['zentravelmed.com', 'www.zentravelmed.com'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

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

// 6) Armar el correo
$asunto = limpiar($datos['asunto'] ?? 'Nuevo mensaje desde la página', 150);
$cuerpo = "Nuevo mensaje desde zentravelmed.com\n";
$cuerpo .= str_repeat('-', 40) . "\n\n";
$n = 0;
foreach ($datos['campos'] as $campo => $valor) {
    if (++$n > 15) break;
    $campo = limpiar($campo, 40);
    // El mensaje puede tener varias líneas: solo se quitan caracteres raros
    $valor = mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', '', (string) $valor)), 0, 2000, 'UTF-8');
    $cuerpo .= "$campo:\n$valor\n\n";
}
$cuerpo .= str_repeat('-', 40) . "\n";
$cuerpo .= 'Enviado el ' . date('d/m/Y H:i') . " (hora del servidor).\n";
$cuerpo .= "Para contestarle al cliente, usa \"Responder\".\n";

$encabezados = [
    'From: =?UTF-8?B?' . base64_encode(NOMBRE) . '?= <' . REMITENTE . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: zentravelmed.com',
];
$responderA = limpiar($datos['responderA'] ?? '', 120);
if (filter_var($responderA, FILTER_VALIDATE_EMAIL)) {
    $encabezados[] = 'Reply-To: ' . $responderA;
}

$asuntoCodificado = '=?UTF-8?B?' . base64_encode($asunto) . '?=';

// "-f" pone el remitente real del sobre (mejora que Gmail lo acepte)
$enviado = @mail(DESTINO, $asuntoCodificado, $cuerpo, implode("\r\n", $encabezados), '-f' . REMITENTE);

if (!$enviado) responder(false, 'El servidor no pudo enviar el correo', 500);
responder(true);
