import { BookOpen } from "lucide-react";
import Logo from "../components/Logo";
import Pie from "../components/Pie";
import BotonWhatsapp from "../components/BotonWhatsapp";
import HojaReclamacion from "./HojaReclamacion";

export const metadata = {
  title: "Libro de Reclamaciones | OPEN WEB",
  description: "Libro de Reclamaciones virtual de OPEN WEB. Presenta aquí tu reclamo o queja.",
  alternates: { canonical: "/libro-de-reclamaciones" },
};

export default function LibroDeReclamaciones() {
  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-in libro-cab">
          <Logo href="/" />
          <a className="enlace" href="/">Volver al inicio</a>
        </div>
      </header>

      <main className="legal">
        <div className="legal-in">
          <div className="libro-tit">
            <BookOpen size={44} strokeWidth={1.6} aria-hidden="true" />
            <h1>Libro de Reclamaciones</h1>
          </div>
          <HojaReclamacion />
        </div>
      </main>

      <Pie />
      <BotonWhatsapp />
    </>
  );
}
