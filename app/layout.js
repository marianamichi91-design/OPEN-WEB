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

const TITULO = "OPEN WEB | Páginas web y tiendas virtuales en Perú";
const DESCRIPCION =
  "Creamos páginas web profesionales y tiendas virtuales para que tu negocio crezca en Internet. Cotiza por WhatsApp.";

export const metadata = {
  title: TITULO,
  description: DESCRIPCION,
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    siteName: "OPEN WEB",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary",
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
