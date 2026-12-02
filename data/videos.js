// Videos cortos de la agencia (formato vertical, como en Reels y TikTok).
// Los archivos están en public/multimedia/videos/ y sus portadas en
// public/multimedia/galeria/, con nombres descriptivos para Google.
//
// Cada video lleva:
//  video:       ruta del .mp4 (comprimido a 720×1280 para que cargue rápido)
//  portada:     imagen que se ve antes de darle play
//  titulo:      título del video (lo muestra Google en los resultados)
//  descripcion: de qué trata, en una o dos frases
//  duracion:    en formato ISO, ej. "PT1M39S" = 1 minuto 39 segundos
//  fecha:       día en que se publicó (AAAA-MM-DD)
//
// Para agregar un video: comprímelo a 720×1280, guárdalo en
// public/multimedia/videos/ con un nombre descriptivo y copia un bloque.

export const videos = [
  {
    video: "/multimedia/videos/tu-primer-crucero-6-trucos-que-te-salvan-el-viaje.mp4",
    portada: "/multimedia/galeria/portada-video-tu-primer-crucero-6-trucos.webp",
    titulo: "Tu primer crucero: 6 trucos que te salvan el viaje",
    descripcion:
      "Consejos para viajar en crucero por primera vez: qué llevar en la maleta de mano, el modo avión en alta mar, el simulacro de seguridad obligatorio, la hora del barco y los ganchos con imán para el camarote.",
    duracion: "PT1M39S",
    fecha: "2026-11-29",
  },
  {
    video: "/multimedia/videos/hiroshima-lo-que-casi-nadie-sabe-de-la-bomba.mp4",
    portada: "/multimedia/galeria/portada-video-hiroshima-lo-que-casi-nadie-sabe-de-la-bomba.webp",
    titulo: "Hiroshima: lo que casi nadie sabe de la bomba",
    descripcion:
      "La historia de Hiroshima, la bomba, Tsutomu Yamaguchi y la isla de Miyajima con su puerta roja sobre el mar. Ideas para tu viaje a Japón.",
    duracion: "PT1M19S",
    fecha: "2026-11-30",
  },
];
