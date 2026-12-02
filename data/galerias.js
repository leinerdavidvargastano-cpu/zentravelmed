// Galerías de fotos de la página (cruceros, hoteles, promociones).
// Las fotos están en public/multimedia/galeria/ con nombres descriptivos
// (en minúsculas, sin tildes, con guiones): así Google entiende de qué es
// cada imagen solo con leer el nombre del archivo.
//
// Cada foto lleva:
//  foto:   ruta del archivo
//  alt:    texto alternativo. Lo leen Google Imágenes y los lectores de
//          pantalla: describe lo que se ve y dónde, en una frase natural.
//  titulo: texto corto que se muestra debajo de la foto
//  ancho / alto: tamaño real del archivo (evita saltos al cargar)
//
// Para agregar una foto: guárdala en public/multimedia/galeria/ (en .webp,
// máx. 1200 px de ancho) y copia un bloque.

const carpeta = "/multimedia/galeria";

// ---------- Cruceros Royal Caribbean ----------
export const fotosRoyalCaribbean = [
  {
    foto: `${carpeta}/crucero-royal-caribbean-ninas-tobogan-parque-acuatico.webp`,
    alt: "Niñas felices en el tobogán del parque acuático de un crucero Royal Caribbean",
    titulo: "Parque acuático a bordo",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-familia-zona-de-agua-cubierta.webp`,
    alt: "Familia jugando en la zona de agua para niños en la cubierta de un crucero Royal Caribbean",
    titulo: "Diversión en familia",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-piscina-infinita-vista-al-mar.webp`,
    alt: "Viajeros en la piscina infinita con vista al mar de un crucero Royal Caribbean por el Caribe",
    titulo: "Piscina con vista al mar",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-ninos-show-animacion-a-bordo.webp`,
    alt: "Niños disfrutando un show de animación con globos a bordo de un crucero Royal Caribbean",
    titulo: "Shows para los niños",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-amigas-cocteles-piscina.webp`,
    alt: "Amigas brindando con cócteles dentro de la piscina de un crucero Royal Caribbean",
    titulo: "Viajes con amigas",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-pareja-piscina-de-noche.webp`,
    alt: "Pareja en la piscina iluminada de noche en un crucero Royal Caribbean",
    titulo: "Noches en pareja",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-ninas-juegos-de-agua.webp`,
    alt: "Niñas riendo en los juegos de agua de la cubierta de un crucero Royal Caribbean",
    titulo: "Juegos de agua",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-familia-toboganes-ninos.webp`,
    alt: "Papá, mamá e hijos en los toboganes infantiles de un crucero Royal Caribbean",
    titulo: "Toboganes para niños",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-amigos-piscina-noche.webp`,
    alt: "Grupo de amigos en la piscina de noche durante un viaje en crucero Royal Caribbean",
    titulo: "Viajes en grupo",
    ancho: 1200,
    alto: 800,
  },
  {
    foto: `${carpeta}/crucero-royal-caribbean-grupo-amigos-piscina-cubierta.webp`,
    alt: "Amigos celebrando en la piscina de la cubierta de un crucero Royal Caribbean en el Caribe",
    titulo: "Sol en la cubierta",
    ancho: 1200,
    alto: 800,
  },
];

// ---------- Cruceros Celebrity ----------
export const fotosCelebrity = [
  {
    foto: `${carpeta}/crucero-celebrity-clase-edge-barco-atardecer.webp`,
    alt: "Barco Celebrity clase Edge navegando al atardecer (Edge, Apex, Beyond, Ascent y Xcel)",
    titulo: "Celebrity clase Edge",
    ancho: 1200,
    alto: 629,
  },
  {
    foto: `${carpeta}/crucero-celebrity-edge-suites-y-habitaciones.webp`,
    alt: "Suite con balcón y sala con vista al mar en un crucero Celebrity clase Edge",
    titulo: "Suites y habitaciones Edge",
    ancho: 1200,
    alto: 631,
  },
  {
    foto: `${carpeta}/crucero-celebrity-edge-restaurantes-de-especialidad.webp`,
    alt: "Restaurantes de especialidad de los cruceros Celebrity clase Edge: Raw on 5, Fine Cut Steakhouse y Rooftop Garden Grill",
    titulo: "Restaurantes de especialidad",
    ancho: 1200,
    alto: 624,
  },
  {
    foto: `${carpeta}/crucero-celebrity-clase-millennium-barco.webp`,
    alt: "Barco Celebrity clase Millennium en alta mar (Constellation, Infinity, Millennium y Summit)",
    titulo: "Celebrity clase Millennium",
    ancho: 1200,
    alto: 627,
  },
  {
    foto: `${carpeta}/crucero-celebrity-flora-galapagos.webp`,
    alt: "Yate de expedición Celebrity Flora con lancha de excursión en las islas Galápagos",
    titulo: "Celebrity Flora en Galápagos",
    ancho: 1200,
    alto: 626,
  },
];

// Solo los barcos Celebrity (sin habitaciones ni restaurantes), para la portada
export const barcosCelebrity = fotosCelebrity.filter((f) => f.titulo.startsWith("Celebrity"));

// ---------- Punta Cana: Bahia Principe Grand Turquesa ----------
export const fotosPuntaCana = [
  {
    foto: `${carpeta}/punta-cana-bahia-principe-grand-turquesa-piscina.webp`,
    alt: "Piscina y jardines del hotel todo incluido Bahia Principe Grand Turquesa en Punta Cana, República Dominicana",
    titulo: "Bahia Principe Grand Turquesa",
    ancho: 1020,
    alto: 1020,
  },
  {
    foto: `${carpeta}/punta-cana-bahia-principe-grand-turquesa-bar-piscina.webp`,
    alt: "Bar en la piscina con techo de palma del Bahia Principe Grand Turquesa en Punta Cana",
    titulo: "Bar en la piscina",
    ancho: 1020,
    alto: 1020,
  },
  {
    foto: `${carpeta}/punta-cana-bahia-principe-grand-turquesa-habitacion-deluxe.webp`,
    alt: "Habitación Deluxe del hotel Bahia Principe Grand Turquesa en Punta Cana",
    titulo: "Habitación Deluxe",
    ancho: 1020,
    alto: 1020,
  },
  {
    foto: `${carpeta}/punta-cana-resort-todo-incluido-vista-aerea-playa.webp`,
    alt: "Vista aérea de un resort todo incluido frente a la playa de aguas turquesa en Punta Cana",
    titulo: "Resort frente al mar",
    ancho: 599,
    alto: 443,
  },
  {
    foto: `${carpeta}/punta-cana-resort-restaurante-techo-de-palma.webp`,
    alt: "Restaurante con techo de palma de un resort todo incluido en Punta Cana",
    titulo: "Restaurante del resort",
    ancho: 597,
    alto: 448,
  },
  {
    foto: `${carpeta}/vacaciones-en-familia-ninos-playa-castillos-de-arena.webp`,
    alt: "Familia con niños haciendo castillos de arena en una playa del Caribe durante sus vacaciones",
    titulo: "Vacaciones en familia",
    ancho: 1020,
    alto: 1020,
  },
];

// ---------- Promociones y marca ----------
export const fotoFantasiaEuropa = {
  foto: `${carpeta}/paquete-fantasia-en-europa-17-dias-paris-torre-eiffel.webp`,
  alt: "Paquete Fantasía en Europa: 17 días desde USD 2.265 por persona visitando Madrid, Barcelona, Costa Azul, Roma, Florencia, Venecia, Zúrich, París y Burdeos, con audiencia papal incluida",
  titulo: "Fantasía en Europa",
  ancho: 680,
  alto: 1020,
};

export const fotoMundoDeExperiencias = {
  foto: `${carpeta}/zen-travel-medellin-agencia-de-viajes-mundo-de-experiencias.webp`,
  alt: "Zen Travel Medellín, agencia de viajes Mundo de Experiencias: aventura natural, cultura milenaria, relajación costera y diversión en cruceros",
  titulo: "Zen Travel: Mundo de Experiencias",
  ancho: 1200,
  alto: 670,
};

// Fotos extra que se muestran en la página de cada destino (por slug)
export const galeriasDestinos = {
  "cruceros-caribe": [...fotosRoyalCaribbean, ...fotosCelebrity],
  miami: fotosRoyalCaribbean.slice(0, 6),
  "punta-cana": fotosPuntaCana,
};

