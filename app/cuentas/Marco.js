import Logo from "../components/Logo";
import Pie from "../components/Pie";
import BotonWhatsapp from "../components/BotonWhatsapp";

export default function Marco({ children }) {
  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-in libro-cab">
          <Logo href="/" />
          <a className="enlace" href="/">Volver al inicio</a>
        </div>
      </header>
      <main className="legal">
        <div className="acceso">{children}</div>
      </main>
      <Pie />
      <BotonWhatsapp />
    </>
  );
}
