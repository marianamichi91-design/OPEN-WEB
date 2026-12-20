import Logo from "./Logo";
import Pie from "./Pie";
import BotonWhatsapp from "./BotonWhatsapp";

export default function LegalLayout({ titulo, actualizado, children }) {
  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-in">
          <Logo href="/" />
          <a className="enlace" href="/">
            Volver al inicio
          </a>
        </div>
      </header>

      <main className="legal">
        <article className="legal-in">
          <h1>{titulo}</h1>
          <p className="legal-fecha">Última actualización: {actualizado}</p>
          {children}
        </article>
      </main>

      <Pie />
      <BotonWhatsapp />
    </>
  );
}
