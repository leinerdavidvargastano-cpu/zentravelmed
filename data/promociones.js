// Promociones con afiche: paquetes con precio, fechas y lo que incluye.
// Los datos se copiaron de cada afiche (publicados el 14/12/2026).
//
// Para agregar una:
//  1. Guarda el afiche en public/multimedia/promociones/ (formato .webp)
//     y corre "npm run miniaturas" para crear la versión pequeña.
//  2. Copia un bloque de esta lista y cambia los datos.
//
// Campos:
//  slug:        nombre corto (minúsculas, sin tildes ni espacios)
//  titulo:      nombre grande del paquete
//  subtitulo:   hotel o ruta (opcional)
//  etiqueta:    la frase pequeña de arriba del afiche (ej "Aventuras en destino")
//  destino:     slug del destino en data/destinos.js (ahí aparece la ficha y
//               es el destino que queda elegido al cotizar)
//  region:      "internacional" o "colombia"
//  afiche:      nombre del archivo en public/multimedia/promociones/
//  precio:      { valor, moneda: "COP" | "USD", nota } — el precio "desde"
//  ninos:       precio por niño (opcional, misma moneda)
//  duracion:    ej "4 noches / 5 días" (vacío si cambia según la opción)
//  salida:      ciudad de salida (opcional)
//  fechas:      fechas del viaje o de salida (opcional)
//  hasta:       último día en que se muestra, "AAAA-MM-DD" (opcional). Pasada esa
//               fecha la ficha se oculta sola en la página.
//  aviso:       frase destacada (ej "¡Últimos 2 cupos!") (opcional)
//  opciones:    planes dentro del mismo afiche (Brasil, Argentina, Panamá)
//  incluye:     lo que trae el paquete (los íconos del afiche)
//  actividades: tours y visitas incluidas
//  noIncluye:   lo que el afiche dice que no incluye
//  aerolinea:   "Vuelos operados por ..." (opcional)
//  vigencia:    condiciones de la tarifa

const publicado = "14 de diciembre de 2026";

export const promociones = [
  // ---------- INTERNACIONALES ----------
  {
    slug: "experiencias-brasil",
    titulo: "Experiencias Brasil",
    subtitulo: "Río de Janeiro, Búzios e Iguazú",
    etiqueta: "Aventuras en destino",
    destino: "rio-de-janeiro",
    region: "internacional",
    afiche: "experiencias-brasil-rio-de-janeiro-iguazu.webp",
    precio: { valor: 460, moneda: "USD", nota: "por adulto" },
    duracion: "",
    opciones: [
      { nombre: "Río de Janeiro", duracion: "3 noches / 4 días", precio: 460, detalle: "Full day: Cristo Redentor en el Corcovado en van y Pan de Azúcar." },
      { nombre: "Alma Carioca", duracion: "5 noches / 6 días", precio: 917, detalle: "Cristo Redentor, Pan de Azúcar con almuerzo, Búzios en barco con almuerzo, Favela da Rocinha y Piedra del Telégrafo." },
      { nombre: "Río en familia", duracion: "5 noches / 6 días", precio: 991, detalle: "Cristo Redentor, Pan de Azúcar con almuerzo, AquaRio, paseo en barco por Búzios con almuerzo y fútbol carioca." },
      { nombre: "Río e Iguazú", duracion: "5 noches / 6 días", precio: 823, detalle: "Cristo Redentor en el Corcovado en van, Pan de Azúcar y Cataratas del Iguazú." },
    ],
    incluye: ["Traslados en destino", "Alojamiento", "Desayunos", "Experiencias en destino", "Asistencia médica", "Fee bancario"],
    actividades: [],
    noIncluye: ["Tiquetes aéreos internacionales y domésticos", "Impuestos locales", "Servicios no indicados en el plan"],
    vigencia: "Hasta agotar existencias, excepto fechas de alta temporada.",
  },
  {
    slug: "brasil-en-familia",
    titulo: "Brasil en familia",
    subtitulo: "Hotel Windsor Copa o similar",
    etiqueta: "Aventura y familia",
    destino: "rio-de-janeiro",
    region: "internacional",
    afiche: "brasil-en-familia-rio-de-janeiro.webp",
    precio: { valor: 6359000, moneda: "COP", nota: "por adulto en acomodación triple" },
    duracion: "5 noches / 6 días",
    fechas: "Del 24 de febrero al 1 de marzo de 2027",
    hasta: "2027-02-24",
    incluye: ["Tiquetes aéreos", "Artículo personal + 10 kg de mano", "Traslados en destino", "Alojamiento 5 noches", "Desayunos", "Experiencias en destino", "Asistencia médica", "Fee bancario"],
    actividades: ["Cristo Redentor en el Corcovado", "Pan de Azúcar", "AquaRio", "Tour de día completo en Búzios", "Fútbol carioca"],
    noIncluye: ["Bebidas", "Gastos y servicios no indicados en el plan"],
    aerolinea: "Copa Airlines",
    vigencia: "Para reservas hasta el 30 de diciembre de 2026 o hasta agotar existencias.",
  },
  {
    slug: "cuba-varadero",
    titulo: "Cuba",
    subtitulo: "Hotel Marina Varadero · todo incluido",
    etiqueta: "Tradición e historia",
    destino: "cuba",
    region: "internacional",
    afiche: "cuba-varadero-hotel-marina-varadero.webp",
    precio: { valor: 3299000, moneda: "COP", nota: "por adulto en acomodación doble" },
    duracion: "4 noches / 5 días",
    salida: "Bogotá",
    fechas: "Del 19 al 23 de mayo de 2027",
    hasta: "2027-05-19",
    incluye: ["Tiquetes aéreos", "Artículo personal + 10 kg de mano", "Traslados en destino", "Alojamiento 4 noches", "Alimentación todo incluido", "Bebidas con horarios", "Asistencia médica"],
    actividades: [],
    noIncluye: ["Tarjeta de turista de Cuba (40 USD)", "Gastos y servicios no indicados en el plan"],
    aerolinea: "Copa Airlines",
    vigencia: "Para reservas hasta el 30 de diciembre de 2026 o hasta agotar existencias.",
  },
  {
    slug: "madrid-andalucia-barcelona",
    titulo: "Madrid, Andalucía, Costa Mediterránea y Barcelona",
    subtitulo: "Categoría Superior Plus «A»",
    etiqueta: "Tradición e historia",
    destino: "espana",
    region: "internacional",
    afiche: "espana-madrid-andalucia-barcelona.webp",
    precio: { valor: 2025, moneda: "USD", nota: "por persona" },
    duracion: "8 noches / 9 días",
    fechas: "Salidas los sábados: 25 de diciembre de 2027, 15 de enero y 19 de febrero de 2028",
    hasta: "2028-02-19",
    incluye: ["Traslados en destino", "Alojamiento", "Bus de lujo y guía", "Desayunos", "Experiencias en destino", "Asistencia médica"],
    actividades: ["Alhambra con entrada", "Mezquita de Córdoba con entrada", "Sevilla monumental", "Barcelona de Gaudí", "Madrid, Valencia y más"],
    noIncluye: ["Tiquetes aéreos", "Gastos y servicios no indicados en el plan"],
    vigencia: "Hasta agotar inventario.",
  },
  {
    slug: "clasico-ciudad-de-mexico",
    titulo: "Clásico Ciudad de México",
    subtitulo: "Teotihuacán, Guadalupe y la Ciudad de los Palacios",
    etiqueta: "Aventuras en destino",
    destino: "ciudad-de-mexico",
    region: "internacional",
    afiche: "clasico-ciudad-de-mexico.webp",
    precio: { valor: 2999000, moneda: "COP", nota: "por adulto" },
    duracion: "3 noches / 4 días",
    salida: "Bogotá, Cali y Medellín",
    fechas: "Del 5 al 8 de febrero de 2027",
    hasta: "2027-02-05",
    incluye: ["Traslados en destino", "Alojamiento 3 noches", "Tours en destino", "Desayunos", "Asistencia médica", "Fee bancario"],
    actividades: ["Tlatelolco", "Basílica de Guadalupe", "Pirámides de Teotihuacán", "City tour «La Ciudad de los Palacios»"],
    noIncluye: ["Alimentos no descritos en el plan", "Cargos y servicios no indicados"],
    vigencia: "Hasta agotar inventario. No aplica en fechas de F1, Festividad de Muertos ni grandes eventos.",
  },
  {
    slug: "panama-gamboa",
    titulo: "Reserva Natural de Gamboa",
    subtitulo: "Canal de Panamá",
    etiqueta: "Aventuras en destino",
    destino: "panama",
    region: "internacional",
    afiche: "panama-gamboa-canal-de-panama.webp",
    precio: { valor: 509, moneda: "USD", nota: "por adulto en acomodación doble" },
    ninos: 223,
    duracion: "2 noches / 3 días",
    opciones: [
      { nombre: "Del 3 de enero al 16 de abril de 2027", precio: 554, detalle: "Niño: USD 223. Noche adicional: USD 203 adulto, USD 42 niño." },
      { nombre: "Del 17 de abril al 19 de diciembre de 2027", precio: 509, detalle: "Niño: USD 223. Noche adicional: USD 181 adulto, USD 42 niño." },
    ],
    hasta: "2027-12-19",
    incluye: ["Traslados en destino", "Alojamiento", "Desayuno, almuerzo y cena buffet", "Gira en bote por el río Chagres", "Asistencia médica", "Fee bancario"],
    actividades: [],
    noIncluye: ["Tiquetes aéreos", "Servicios no indicados en el plan"],
    vigencia: "Hasta agotar existencias, excepto fechas de alta temporada.",
  },
  {
    slug: "experiencias-argentina",
    titulo: "Experiencias Argentina",
    subtitulo: "Buenos Aires, Iguazú, Bariloche y la Patagonia",
    etiqueta: "Aventuras en destino",
    destino: "buenos-aires",
    region: "internacional",
    afiche: "experiencias-argentina-buenos-aires-patagonia.webp",
    precio: { valor: 361, moneda: "USD", nota: "por adulto" },
    duracion: "",
    opciones: [
      { nombre: "Buenos Aires Clásico", duracion: "3 noches / 4 días", precio: 361, detalle: "Buenos Aires y city tour." },
      { nombre: "Buenos Aires Fútbol", duracion: "4 noches / 5 días", precio: 784, detalle: "Experiencia Boca, River y Diego Maradona." },
      { nombre: "Buenos Aires e Iguazú", duracion: "5 noches / 6 días", precio: 810, detalle: "City tour y Cataratas por el lado argentino y el brasileño." },
      { nombre: "Buenos Aires y Calafate", duracion: "6 noches / 7 días", precio: 889, detalle: "City tour, Glaciar Perito Moreno y safari náutico." },
      { nombre: "Buenos Aires, Bariloche y Calafate", duracion: "7 noches / 8 días", precio: 1212, detalle: "City tour, Circuito Chico, Glaciar Perito Moreno y safari." },
      { nombre: "Patagonia Express", duracion: "7 noches / 8 días", precio: 1264, detalle: "City tour, Tierra del Fuego y Glaciar Perito Moreno." },
    ],
    incluye: ["Traslados en destino", "Alojamiento", "Desayunos", "Experiencias en destino", "Asistencia médica", "Fee bancario"],
    actividades: [],
    noIncluye: ["Tiquetes aéreos internacionales y domésticos", "Impuestos locales", "Servicios no indicados en el plan"],
    vigencia: "Hasta agotar existencias, excepto fechas de alta temporada.",
  },

  // ---------- COLOMBIA ----------
  {
    slug: "san-andres-sol-caribe-campo",
    titulo: "San Andrés",
    subtitulo: "Hotel Sol Caribe Campo",
    etiqueta: "Celebra fin de año",
    destino: "san-andres",
    region: "colombia",
    afiche: "san-andres-sol-caribe-campo.webp",
    precio: { valor: 3722000, moneda: "COP", nota: "por adulto en acomodación doble" },
    duracion: "4 noches / 5 días",
    salida: "Medellín",
    fechas: "Del 28 de diciembre de 2026 al 1 de enero de 2027",
    hasta: "2026-12-28",
    aviso: "¡Últimos 2 cupos!",
    incluye: ["Tiquetes aéreos", "Artículo personal", "Traslados en destino", "Alojamiento 4 noches", "Desayuno, almuerzo, cena y snacks", "Bebidas con horarios", "Asistencia médica"],
    actividades: ["Acuario mágico", "Tour por la bahía", "Vuelta a la isla"],
    noIncluye: ["Impuestos locales", "Tarjeta de ingreso a la isla"],
    aerolinea: "LATAM",
    vigencia: "Hasta agotar inventario.",
  },
  {
    slug: "san-andres-decameron-san-luis",
    titulo: "San Andrés",
    subtitulo: "Decameron San Luis · todo incluido",
    etiqueta: "Celebra fin de año",
    destino: "san-andres",
    region: "colombia",
    afiche: "san-andres-decameron-san-luis.webp",
    precio: { valor: 3082000, moneda: "COP", nota: "por adulto en acomodación doble" },
    ninos: 1946000,
    duracion: "4 noches / 5 días",
    salida: "Cali",
    fechas: "Del 31 de diciembre de 2026 al 4 de enero de 2027",
    hasta: "2026-12-31",
    aviso: "¡Últimos cupos!",
    incluye: ["Tiquetes aéreos", "Artículo personal + 23 kg en bodega", "Traslados en destino", "Alojamiento 4 noches", "Desayuno, almuerzo, cena y snacks", "Bebidas con horarios", "Asistencia médica"],
    actividades: ["Acuario mágico", "Tour por la bahía", "Vuelta a la isla"],
    noIncluye: ["Impuestos locales", "Tarjeta de ingreso a la isla"],
    aerolinea: "JetSMART",
    vigencia: "Hasta agotar inventario. Tarifa estándar no reembolsable.",
  },
  {
    slug: "san-andres-sol-caribe-san-andres",
    titulo: "San Andrés",
    subtitulo: "Hotel Sol Caribe San Andrés · todo incluido",
    etiqueta: "Celebra fin de año",
    destino: "san-andres",
    region: "colombia",
    afiche: "san-andres-sol-caribe-san-andres.webp",
    precio: { valor: 4154000, moneda: "COP", nota: "por adulto en acomodación sencilla" },
    duracion: "4 noches / 5 días",
    salida: "Medellín",
    fechas: "Del 30 de diciembre de 2026 al 3 de enero de 2027",
    hasta: "2026-12-30",
    aviso: "¡Último cupo!",
    incluye: ["Tiquetes aéreos", "Artículo personal", "Traslados en destino", "Alojamiento 4 noches", "Desayuno, almuerzo, cena y snacks", "Bebidas con horarios", "Asistencia médica"],
    actividades: ["Acuario mágico", "Tour por la bahía", "Vuelta a la isla"],
    noIncluye: ["Impuestos locales", "Tarjeta de ingreso a la isla"],
    aerolinea: "LATAM",
    vigencia: "Hasta agotar inventario.",
  },
].map((p) => ({ publicado, opciones: [], actividades: [], ...p }));

const carpeta = "/multimedia/promociones";

// Afiche grande (para verlo completo) y pequeño (para la ficha)
export const aficheGrande = (p) => `${carpeta}/${p.afiche}`;
export const afichePequeno = (p) => `${carpeta}/pequenas/${p.afiche}`;

// Busca una promoción por su slug (undefined si no existe)
export function obtenerPromocion(slug) {
  return promociones.find((p) => p.slug === slug);
}

// ¿Ya pasó su fecha? (sin fecha "hasta" nunca vence)
export function promocionVencida(p, hoy = new Date()) {
  if (!p.hasta) return false;
  return new Date(`${p.hasta}T23:59:59-05:00`) < hoy;
}

// Nombre completo para mensajes: "San Andrés (Decameron San Luis · todo incluido)"
export function nombrePromocion(p) {
  return p.subtitulo ? `${p.titulo} (${p.subtitulo})` : p.titulo;
}

// ---------- SEO de los afiches ----------

// Texto alternativo del afiche: lo leen Google Imágenes y los lectores de
// pantalla. Dice qué es, dónde, cuánto dura, el precio y de qué agencia.
// Ej: "Afiche promoción Cuba, Hotel Marina Varadero · todo incluido: 4 noches /
// 5 días desde $3.299.000 COP por adulto en acomodación doble, salida desde
// Bogotá, del 19 al 23 de mayo de 2027. Zen Travel Medellín"
export function textoAlternativo(p) {
  const partes = [];
  // Brasil y Argentina traen varios planes; Panamá trae temporadas (esas no se listan)
  if (p.opciones.length > 1 && p.opciones.every((o) => o.duracion)) {
    partes.push(`${p.opciones.length} planes (${p.opciones.map((o) => o.nombre).join(", ")})`);
  } else if (p.duracion) {
    partes.push(p.duracion);
  }
  partes.push(`desde ${formatoPrecio(p.precio.valor, p.precio.moneda)} ${p.precio.nota}`);
  const extra = [p.salida && `salida desde ${p.salida}`, p.fechas && p.fechas.charAt(0).toLowerCase() + p.fechas.slice(1)]
    .filter(Boolean)
    .join(", ");
  const nombre = p.subtitulo ? `${p.titulo}, ${p.subtitulo}` : p.titulo;
  return `Afiche promoción ${nombre}: ${partes.join(" ")}${extra ? `, ${extra}` : ""}. Zen Travel Medellín`;
}

// Descripción corta en texto plano (para los datos estructurados)
export function descripcionPromocion(p) {
  const lugares = p.actividades.length ? ` Incluye ${p.actividades.join(", ")}.` : "";
  return `${p.subtitulo ?? p.titulo}. ${p.incluye.join(", ")}.${lugares}`;
}

// $3.299.000 COP · USD 2.025
const pesos = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
export function formatoPrecio(valor, moneda) {
  return moneda === "USD" ? `USD ${pesos.format(valor)}` : `$${pesos.format(valor)} COP`;
}
