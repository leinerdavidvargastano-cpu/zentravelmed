// Crea versiones pequeñas de las fotos para que la página cargue rápido.
// Como la página es estática, Next.js ya no achica las fotos solo: las
// tarjetas, galerías y el mapa usan estas miniaturas, y la foto grande se usa
// solo en la página de detalle o cuando alguien hace clic para verla.
//
// Crea:
//  - public/multimedia/destinos/pequenas/  (fotos de destinos, 640 px)
//  - public/multimedia/galeria/pequenas/   (galerías y promociones, 800 px)
//  - public/multimedia/fotos/pequenas/     (fotos de la portada, 800 px)
//  - public/multimedia/promociones/pequenas/ (afiches de promociones, 480 px)
//  - public/logo-pequeno.webp (160 px, menú y pie) y logo-mediano.webp (400 px)
//
// Uso:  npm run miniaturas
// Vuelve a crear todas las miniaturas (correrlo cuando agregues o cambies una foto).

import { mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

// Achica todas las fotos de una carpeta (con la extensión indicada) y las
// guarda en su subcarpeta "pequenas/" con el mismo nombre y formato.
async function miniaturas(carpeta, extensiones, ancho, formato) {
  const origen = path.resolve(carpeta);
  const destino = path.join(origen, "pequenas");
  mkdirSync(destino, { recursive: true });

  let total = 0;
  for (const archivo of readdirSync(origen).filter((f) => extensiones.some((e) => f.endsWith(e)))) {
    const imagen = sharp(path.join(origen, archivo)).resize({ width: ancho, withoutEnlargement: true });
    await formato(imagen, archivo).toFile(path.join(destino, archivo));
    total++;
  }
  console.log(`listo: ${total} miniaturas en ${carpeta}/pequenas/`);
}

// Cada formato con su compresión (se guarda en el mismo formato del original)
const comprimir = (imagen, archivo) => {
  if (archivo.endsWith(".jpg")) return imagen.jpeg({ quality: 70, mozjpeg: true, progressive: true });
  if (archivo.endsWith(".avif")) return imagen.avif({ quality: 50 });
  return imagen.webp({ quality: 72 });
};

await miniaturas("public/multimedia/destinos", [".jpg"], 640, comprimir);
await miniaturas("public/multimedia/galeria", [".webp"], 800, comprimir);
await miniaturas("public/multimedia/fotos", [".avif", ".webp"], 800, comprimir);
await miniaturas("public/multimedia/promociones", [".webp"], 480, comprimir);

// Logo: el original (1000 px) solo lo usa Google; la página usa estas
await sharp("public/logo.webp").resize({ width: 160 }).webp({ quality: 85 }).toFile("public/logo-pequeno.webp");
await sharp("public/logo.webp").resize({ width: 400 }).webp({ quality: 82 }).toFile("public/logo-mediano.webp");
console.log("listo: public/logo-pequeno.webp y public/logo-mediano.webp");
