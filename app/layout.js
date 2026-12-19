import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata = {
  title: "OPEN WEB | Páginas Web Profesionales",
  description:
    "Creamos páginas web profesionales y tiendas virtuales para impulsar tu negocio en Internet.",
};

export const viewport = {
  themeColor: "#071329",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
