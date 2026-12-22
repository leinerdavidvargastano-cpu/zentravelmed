// Datos de la empresa en un solo lugar.
// Si algo cambia (teléfono, redes...), se cambia solo aquí
// y se actualiza en toda la página.
// Lo que esté vacío ("") no se muestra.

export const empresa = {
  nombre: "Zen Travel Medellín",
  lema: "Mundo de experiencias", // el del logo
  // Promesa de la marca: atención 100% humana, sin robots ni respuestas automáticas.
  // Se muestra en la portada, en Nosotros, en el pie y en Google.
  promesa: "Viajes hechos por personas, para personas.",
  promesaCorta: "Cero robots. Cien por ciento tú.",
  ciudad: "Medellín, Colombia",
  correo: "zentravelmed@gmail.com",
  telefono: "+57 320 216 4066", // como se muestra en la página
  // WhatsApp: 57 (Colombia) + número, sin "+" ni espacios
  whatsapp: "573202164066",
  // Asesora (se muestra en /nosotros).
  // Para poner su foto: guárdala en public/multimedia/fotos/ y escribe aquí
  // la ruta, ej. "/multimedia/fotos/dayana.webp". Vacío = muestra sus iniciales.
  asesora: {
    nombre: "Dayana Ahumada",
    cargo: "Fundadora y asesora de viajes",
    foto: "",
  },
  // Datos legales (página /tratamiento-de-datos y pie de página).
  // Los pide la ley a las agencias de viajes en Colombia. PENDIENTE: que la
  // agencia los confirme. Lo que esté vacío ("") no se muestra.
  legal: {
    titular: "", // razón social o nombre de la persona dueña, ej. "Dayana Ahumada"
    documento: "", // NIT o cédula, ej. "NIT 901.234.567-8"
    direccion: "", // dirección física de la oficina en Medellín
    rnt: "310569", // número del Registro Nacional de Turismo, ej. "123456"
  },
  redes: {
    instagram: "https://www.instagram.com/zentravelmedellin/",
    facebook: "https://www.facebook.com/profile.php?id=61568662644816",
    tiktok: "", // por definir
  },

  // ---------- SEO / Google ----------
  // Dirección oficial de la página (sin "/" al final)
  url: "https://zentravelmed.com",
  // Enlace de la ficha de Google (Perfil de Empresa) cuando esté creada.
  // En Google Maps: abrir la ficha → Compartir → Copiar enlace (ej. "https://maps.app.goo.gl/...").
  // Se muestra en Contacto ("Ver en Google Maps") y le dice a Google que la ficha y la web son la misma empresa.
  fichaGoogle: "",
  // Código de Google Search Console (solo el valor de content="...").
  // Search Console → Agregar propiedad → Prefijo de URL → Etiqueta HTML.
  verificacionGoogle: "",
};

// Texto que aparece en Google y al compartir la página
export const seo = {
  // La frase que la gente busca va primero (Google corta los títulos largos)
  titulo: "Agencia de viajes en Medellín | Zen Travel Medellín",
  descripcion:
    "Agencia de viajes en Medellín con atención 100% humana: te atiende una persona real, nunca un robot. Planes a Cartagena, San Andrés, el Caribe, Europa y cruceros Royal Caribbean. ¡Cotiza gratis!",
  // Las palabras clave de cada página están en data/palabras-clave.js
  imagen: "/og-zentravel.jpg", // 1200×630, la que se ve al compartir en WhatsApp/Facebook
};

// Junta las redes y la ficha de Google que ya tengan enlace (para Google)
export const perfilesExternos = [...Object.values(empresa.redes), empresa.fichaGoogle].filter(Boolean);

// Páginas del sitio. Las usan el menú y el pie de página.
export const enlaces = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Destinos", ruta: "/destinos" },
  { nombre: "Paquetes turísticos", ruta: "/paquetes" },
  { nombre: "Mapa", ruta: "/mapa" },
  { nombre: "Nosotros", ruta: "/nosotros" },
  { nombre: "Contacto", ruta: "/contacto" },
];
