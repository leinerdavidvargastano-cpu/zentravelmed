// Datos de la empresa en un solo lugar.
// Si algo cambia (teléfono, redes...), se cambia solo aquí
// y se actualiza en toda la página.
// Lo que esté vacío ("") no se muestra.

export const empresa = {
  nombre: "Zen Travel Medellín",
  lema: "Mundo de experiencias",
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
  redes: {
    instagram: "", // por definir
    facebook: "", // por definir
    tiktok: "", // por definir
  },
};

// Páginas del sitio. Las usan el menú y el pie de página.
export const enlaces = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Destinos", ruta: "/destinos" },
  { nombre: "Paquetes turísticos", ruta: "/paquetes" },
  { nombre: "Mapa", ruta: "/mapa" },
  { nombre: "Nosotros", ruta: "/nosotros" },
  { nombre: "Contacto", ruta: "/contacto" },
];
