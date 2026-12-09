import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Interacciones from "@/components/layout/Interacciones";
import DatosEmpresa from "@/components/layout/DatosEmpresa";
import { empresa, seo } from "@/config/site";
import { palabrasClave } from "@/data/palabras-clave";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO de toda la página. Cada página puede cambiar título, descripción e imagen.
// Los textos se cambian en config/site.js (seo).
export const metadata = {
  // Base para convertir rutas como "/og-zentravel.jpg" en direcciones completas
  metadataBase: new URL(empresa.url),
  // En las demás páginas el título queda como "Destinos | Zen Travel Medellín"
  title: { default: seo.titulo, template: `%s | ${empresa.nombre}` },
  description: seo.descripcion,
  keywords: palabrasClave.inicio,
  applicationName: empresa.nombre,
  authors: [{ name: empresa.nombre, url: empresa.url }],
  alternates: { canonical: "/" },
  // Cómo se ve al compartir el enlace en WhatsApp, Facebook, etc.
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: empresa.nombre,
    title: seo.titulo,
    description: seo.descripcion,
    images: [{ url: seo.imagen, width: 1200, height: 630, alt: `${empresa.nombre}: ${empresa.lema}` }],
  },
  twitter: { card: "summary_large_image", title: seo.titulo, description: seo.descripcion, images: [seo.imagen] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  ...(empresa.verificacionGoogle && { verification: { google: empresa.verificacionGoogle } }),
  formatDetection: { telephone: false }, // que iPhone no cambie el estilo de los teléfonos
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <DatosEmpresa />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
        <Interacciones />
      </body>
    </html>
  );
}
