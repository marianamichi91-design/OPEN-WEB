import localFont from "next/font/local";
import "./globals.css";

// Fuentes servidas desde el propio sitio, con precarga y solo los caracteres latinos (incluye á, é, ñ, ¿, ¡).
const display = localFont({
  src: "./fonts/bricolage.woff2",
  weight: "200 800",
  variable: "--fuente-display",
  display: "swap",
});

const cuerpo = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  variable: "--fuente-cuerpo",
  display: "swap",
});

// Dirección pública del sitio: Vercel la entrega sola al construir (dominio de producción).
const URL_SITIO = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const TITULO = "OPEN WEB | Diseño de páginas web y tiendas virtuales en Perú";
const DESCRIPCION =
  "Diseño de páginas web profesionales y tiendas virtuales en Perú para negocios, emprendedores y pymes. Páginas rápidas, adaptadas a celulares y con precios claros. Cotiza gratis por WhatsApp.";

// Palabras que la gente escribe en Google cuando busca lo que ofrecemos.
const PALABRAS_CLAVE = [
  "páginas web",
  "diseño de páginas web",
  "diseño web Perú",
  "páginas web Perú",
  "páginas web en Lima",
  "crear página web",
  "hacer una página web para mi negocio",
  "página web para negocio",
  "página web para emprendedores",
  "página web para pymes",
  "página web económica",
  "página web barata",
  "precio de página web",
  "cuánto cuesta una página web",
  "tienda virtual",
  "tienda online",
  "crear tienda virtual",
  "tienda virtual Perú",
  "vender por Internet",
  "tienda virtual con Yape y Plin",
  "diseño web adaptable a celulares",
  "página web profesional",
  "página web para restaurante",
  "página web para clínica dental",
  "página web para veterinaria",
  "página web para inmobiliaria",
  "página web para salón de belleza",
  "página web para agencia de viajes",
  "diseñador web",
  "agencia de diseño web",
  "OPEN WEB",
];

export const metadata = {
  metadataBase: new URL(URL_SITIO),
  title: {
    default: TITULO,
    template: "%s",
  },
  description: DESCRIPCION,
  keywords: PALABRAS_CLAVE,
  applicationName: "OPEN WEB",
  category: "Diseño web",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    url: "/",
    images: [{ url: "/asesora-open-web.webp", alt: "Asesora de OPEN WEB" }],
    title: TITULO,
    description: DESCRIPCION,
    siteName: "OPEN WEB",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/asesora-open-web.webp"],
    title: TITULO,
    description: DESCRIPCION,
  },
};

export const viewport = {
  themeColor: "#071329",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${display.variable} ${cuerpo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
