# Posicionamiento en Google: guía paso a paso

La página **ya está preparada** para Google (ver "Lo que ya tiene la página" al final).
Lo que falta se hace **una sola vez**, con la cuenta de Google de la empresa
(zentravelmed@gmail.com), y solo lo puede hacer la dueña de la cuenta.

Orden recomendado: **1 → 2 → 3**. Primero subir el zip nuevo a Hostinger.

---

## 1. Google Search Console (que Google encuentre la página)

1. Entrar a https://search.google.com/search-console con zentravelmed@gmail.com.
2. **Agregar propiedad** → elegir **Dominio** → escribir `zentravelmed.com`.
3. Google da un registro **TXT** (empieza con `google-site-verification=`). Copiarlo.
4. En Hostinger: hPanel → **Dominios** → zentravelmed.com → **DNS / Nameservers** →
   **Agregar registro**: Tipo `TXT`, Nombre `@`, Valor: el texto copiado. Guardar.
5. Volver a Search Console → **Verificar** (si falla, esperar 1 hora y repetir).
6. Menú **Sitemaps** → escribir `sitemap.xml` → **Enviar**.
7. Arriba, en la barra de búsqueda, pegar `https://zentravelmed.com/` → **Solicitar indexación**.
   Repetir con `/destinos/`, `/paquetes/` y `/nosotros/`.

> Otra forma de verificar (si el DNS se complica): elegir **Prefijo de URL** →
> método **Etiqueta HTML** → copiar solo el valor de `content="..."` y ponerlo en
> `config/site.js` → `verificacionGoogle`. Volver a compilar y subir.

En 1 a 4 semanas la página empieza a salir en Google. Search Console muestra
con qué búsquedas aparece y cuántos clics recibe.

---

## 2. Ficha de Google (Perfil de Empresa) = Google Maps

Es lo que aparece a la derecha en Google y en Google Maps con fotos, horario,
reseñas y botón de llamar. **Es lo que más clientes trae en búsquedas locales**
("agencia de viajes Medellín").

1. Entrar a https://business.google.com con zentravelmed@gmail.com → **Agregar empresa**.
2. Llenar así (**igual en todas partes**: Google compara web, ficha y redes):

| Campo | Qué poner |
|---|---|
| Nombre | `Zen Travel Medellín` (sin agregar palabras extra, Google lo penaliza) |
| Categoría principal | `Agencia de viajes` |
| Categorías extra | `Agencia de cruceros` (solo las que sean ciertas) |
| ¿Ubicación que visitan los clientes? | **Sí** si hay oficina donde atienden; **No** si se atiende por WhatsApp / a domicilio |
| Zona de servicio | Medellín, Valle de Aburrá, Antioquia |
| Teléfono | `+57 320 216 4066` |
| Sitio web | `https://zentravelmed.com/?utm_source=google&utm_medium=ficha` |
| Horario | El horario real de atención |

3. **Verificar** la ficha (Google elige: video del negocio, llamada, SMS o carta).
   Sin verificar no aparece en Maps.
4. **Descripción** (copiar y pegar, máx. 750 caracteres):

   > Zen Travel Medellín es una agencia de viajes en Medellín que diseña viajes a tu
   > medida por Colombia y el mundo. Organizamos planes a Cartagena, San Andrés, Santa
   > Marta, el Eje Cafetero y Guatapé, y viajes internacionales a Cancún, Punta Cana,
   > Aruba, Estados Unidos y Europa. Somos expertos certificados en grupos de Royal
   > Caribbean para viajes en crucero. Te atiende personalmente Dayana Ahumada, desde la
   > primera idea hasta que regresas a casa: vuelos, hoteles, traslados, tours y
   > asesoría por WhatsApp. Lunas de miel, viajes en familia, grupos y escapadas.
   > Cotiza gratis en zentravelmed.com.

5. **Servicios** (sección Servicios): Paquetes turísticos nacionales, Paquetes
   internacionales, Cruceros Royal Caribbean, Viajes en grupo, Lunas de miel,
   Planes a Cartagena, Planes a San Andrés, Viajes a Europa.
6. **Productos**: un producto por paquete (España, Alemania, Francia) con su foto y
   el enlace a `https://zentravelmed.com/paquetes/`.

### Fotos de la ficha (posicionan mucho)

- **Logo**: `public/logo.webp` (el de la empresa).
- **Portada**: `public/og-zentravel.jpg`.
- **Mínimo 10 fotos reales**: Dayana atendiendo, la oficina por dentro y por fuera (si
  hay), clientes en sus viajes (con permiso), el certificado de Royal Caribbean.
- Nombrar el archivo antes de subirlo con palabras útiles, ej.
  `agencia-de-viajes-medellin-zen-travel.jpg`, `crucero-royal-caribbean-grupo.jpg`.
- **No subir fotos de internet ni de bancos de imágenes**: Google las detecta y las
  oculta. Subir 1 o 2 fotos nuevas cada mes ayuda.

### Mantener la ficha activa

- **Reseñas**: pedirle a cada cliente que deje una reseña (en la ficha → "Pedir
  reseñas" da un enlace para mandar por WhatsApp). **Responder todas**, también las malas.
- **Publicaciones**: 1 por semana (una oferta, un destino, fotos de un viaje).
- **Preguntas y respuestas**: responder las que lleguen.

### Al terminar: conectar la ficha con la página

En Google Maps, abrir la ficha → **Compartir** → **Copiar enlace** y ponerlo en
`config/site.js` → `fichaGoogle`. Compilar y subir el zip. Con eso:
- En **Contacto**, "Ubicación" abre Google Maps.
- Google confirma que la página y la ficha son la misma empresa.

Hacer lo mismo con Instagram, Facebook y TikTok en `config/site.js` → `redes`, y
poner `https://zentravelmed.com` en la biografía de cada red.

---

## 3. Extras gratuitos

- **Bing Places** (https://www.bingplaces.com): se puede importar la ficha de Google en
  un clic. Bing alimenta también a ChatGPT y a Alexa.
- **Apple Business Connect** (https://businessconnect.apple.com): para salir en el Mapa
  del iPhone.
- **Directorios**: Páginas Amarillas Colombia, TripAdvisor (como agencia), con el
  mismo nombre, teléfono y web.

---

## Lo que ya tiene la página

- Título y descripción pensados para Google en **cada** página (incluye "agencia de
  viajes en Medellín" y los destinos).
- 59 páginas de destino, cada una con título "Viajes a [destino]: planes y paquetes".
- **Dirección canónica** en cada página (Google no las toma como copias).
- **sitemap.xml** con las 66 páginas y la foto de cada destino (para Google Imágenes).
- **robots.txt** que deja revisar todo y apunta al sitemap.
- **Datos estructurados** de agencia de viajes (`TravelAgency`): nombre, teléfono,
  correo, ciudad, logo, fundadora y el certificado. Probar en
  https://search.google.com/test/rich-results con `https://zentravelmed.com`.
- **Imagen para compartir** (`og-zentravel.jpg`) en WhatsApp, Facebook, etc.
- Textos alternativos descriptivos en las fotos (los lee Google Imágenes).
- Ícono con el logo, https obligatorio y sin www (una sola dirección), carga rápida.

Para cambiar textos de SEO: `config/site.js` (`seo`) y `lib/seo.js`.
