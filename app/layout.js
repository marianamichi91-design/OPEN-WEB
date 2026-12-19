import "./globals.css";

export const metadata = {
  title: "OPEN WEB | Páginas Web Profesionales",
  description:
    "Creamos páginas web profesionales y tiendas virtuales para impulsar tu negocio en Internet.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
