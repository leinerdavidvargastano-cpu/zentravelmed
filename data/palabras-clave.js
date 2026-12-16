// Palabras clave de cada página: lo que la gente escribe en Google y con lo
// que queremos que nos encuentre. Todas están en este archivo para cambiarlas
// fácil.
//
// OJO: Google casi no usa la etiqueta "keywords" (Bing sí un poco). Lo que de
// verdad cuenta es que estas mismas frases aparezcan en el TÍTULO, la
// DESCRIPCIÓN, el título grande (H1) y los textos de la página. Por eso cada
// lista tiene arriba la frase principal, y esa frase ya está escrita en el
// título y en el H1 de su página.
//
// Consejos para agregar palabras:
//  - Frases como las escribe la gente: "planes a San Andrés desde Medellín".
//  - Mejor 5 a 10 por página que 30.
//  - No repetir la misma frase en dos páginas: cada página tiene su tema.

export const palabrasClave = {
  inicio: [
    "agencia de viajes en Medellín",
    "agencia de viajes Medellín",
    "paquetes turísticos desde Medellín",
    "planes turísticos Colombia",
    "viajes todo incluido desde Medellín",
    "viajes a República Dominicana desde Medellín",
    "islas del Caribe",
    "circuitos por Europa desde Medellín",
    "cruceros Royal Caribbean Colombia",
    "agencia de viajes con atención personalizada",
    "Zen Travel Medellín",
  ],
  destinos: [
    "destinos turísticos en Colombia",
    "planes de viaje en Colombia",
    "viajes internacionales desde Medellín",
    "destinos de playa en el Caribe",
    "planes a Cartagena y San Andrés",
    "viajes a Cancún y Punta Cana",
  ],
  paquetes: [
    "promociones de viaje desde Medellín",
    "paquetes turísticos con precio",
    "paquete a Cuba todo incluido",
    "paquete a Brasil Río de Janeiro",
    "paquete a Argentina Buenos Aires y Patagonia",
    "paquete a Ciudad de México",
    "paquete a Panamá Gamboa",
    "San Andrés fin de año todo incluido",
    "paquetes turísticos a Europa desde Medellín",
    "viajes a Europa desde Colombia",
    "circuitos por Europa desde Medellín",
    "Fantasía en Europa 17 días",
    "paquete turístico España Francia Italia",
    "tour por Europa con audiencia papal",
    "paquete a Alemania desde Colombia",
  ],
  nosotros: [
    "agencia de viajes certificada en Medellín",
    "asesora de viajes en Medellín",
    "expertos en cruceros Royal Caribbean",
    "agencia de viajes confiable Medellín",
    "Dayana Ahumada asesora de viajes",
  ],
  contacto: [
    "contacto agencia de viajes Medellín",
    "agencia de viajes Medellín WhatsApp",
    "teléfono Zen Travel Medellín",
    "asesor de viajes por WhatsApp",
  ],
  cotizar: [
    "cotizar viaje gratis",
    "cotización de viaje a la medida",
    "cotizar paquete turístico Medellín",
    "cotizar crucero desde Colombia",
  ],
  mapa: [
    "mapa de destinos turísticos",
    "mapa de destinos en Colombia",
    "a dónde viajar desde Medellín",
  ],
};

// Palabras extra para destinos con fotos o temas propios (por slug).
// Se suman a las que se arman solas para cada destino (ver abajo).
const extraDestinos = {
  "cruceros-caribe": [
    "cruceros por el Caribe desde Colombia",
    "cruceros Royal Caribbean",
    "cruceros Celebrity Cruises",
    "Celebrity Edge",
    "crucero en familia",
    "tu primer crucero consejos",
  ],
  "punta-cana": [
    "Punta Cana todo incluido",
    "viajes a República Dominicana",
    "República Dominicana todo incluido",
    "Bahia Principe Grand Turquesa",
    "hoteles en Punta Cana",
    "vacaciones en familia Punta Cana",
  ],
  miami: ["cruceros desde Miami", "Miami y crucero"],
  francia: ["viaje a París desde Medellín", "Fantasía en Europa"],
  espana: ["viaje a Madrid y Barcelona", "Fantasía en Europa"],
};

// Palabras de la página de un destino: "viajes a X", "planes a X", ...
export function palabrasDestino(destino) {
  const n = destino.nombre;
  // "Cruceros por el Caribe" no es un lugar: "viajes a Cruceros..." suena raro
  if (n.startsWith("Crucero")) {
    return [n.toLowerCase(), `${n.toLowerCase()} desde Medellín`, ...(extraDestinos[destino.slug] ?? [])];
  }
  const lista = [`viajes a ${n}`, `planes a ${n}`, `paquetes a ${n} desde Medellín`, `${n} desde Medellín`];
  if (destino.tipos.includes("playa")) lista.push(`${n} todo incluido`);
  if (destino.region === "colombia") lista.push(`turismo en ${n}`);
  return [...lista, ...(extraDestinos[destino.slug] ?? [])];
}
