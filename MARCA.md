# Colores de marca de Zen Travel Medellín

Paleta de la página web. Es la base para el rediseño del logotipo.
Los colores están definidos en `app/globals.css` (bloque `@theme`). Si cambian
allá, actualizar este archivo también.

## Colores principales

| Color    | HEX       | RGB           | Clase de Tailwind              | Uso                                   |
|----------|-----------|---------------|--------------------------------|---------------------------------------|
| Verde    | `#0A4834` | 10, 72, 52    | `bg-verde`, `text-verde`       | Color principal: fondos, botones      |
| Rosa     | `#EBCAD0` | 235, 202, 208 | `bg-rosa`, `text-rosa`         | Acento suave                          |
| Amarillo | `#D3C511` | 211, 197, 17  | `bg-amarillo`, `text-amarillo` | Acento para resaltar                  |
| Negro    | `#111418` | 17, 20, 24    | `bg-negro`, `text-negro`       | Texto                                 |

## Colores de apoyo

| Color        | HEX       | RGB           | Uso                                                   |
|--------------|-----------|---------------|-------------------------------------------------------|
| Verde oscuro | `#062F22` | 6, 47, 34     | Dibujos del patrón de fondo (`public/patron-viaje.svg`) |
| Blanco       | `#FFFFFF` | 255, 255, 255 | Fondo general de la página                            |

## Solo de interfaz (no usar en el logo)

- `#ECE6E8` y `#FAF4F6`: grises rosados de las cajas de carga.
- `#25D366`: verde de WhatsApp en el botón flotante.

## Tipografía

Geist (sans y mono), de Google Fonts, cargada en `app/layout.js`.

## Notas para el logotipo

- La base natural es el verde `#0A4834`, con rosa o amarillo como acento.
- El amarillo tiene poco contraste sobre blanco: funciona mejor sobre el verde.
  Sobre fondo blanco, el texto del logo va mejor en verde o negro.
