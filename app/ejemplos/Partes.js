import BarraEjemplo from "./BarraEjemplo";
import { Ico } from "./iconos";

// Piezas comunes de los ejemplos: marco, cabecera y pie del negocio ficticio.
export function Marco({ tema, children }) {
  return (
    <div className={`ej ${tema}`}>
      <BarraEjemplo />
      {children}
    </div>
  );
}

export function Cabecera({ marca, enlaces, boton }) {
  return (
    <header className="ej-cab">
      <div className="ej-in">
        <a className="ej-marca" href="#">{marca}</a>
        <nav className="ej-nav" aria-label="Menú del ejemplo">
          {enlaces.map(([texto, href]) => (
            <a key={href} href={href}>{texto}</a>
          ))}
        </nav>
        {boton && <a className="ej-boton chico" href={boton[1]}>{boton[0]}</a>}
      </div>
    </header>
  );
}

export function PieEjemplo({ marca }) {
  return (
    <footer className="ej-pie">
      <div className="ej-in">
        <span>© 2026 {marca} · proyecto demostrativo, negocio ficticio</span>
        <span>
          Diseñado por <a href="/">OPEN WEB</a>
        </span>
      </div>
    </footer>
  );
}

// Imagen de portada decorativa: una figura grande y dos pequeñas sobre el fondo del tema.
export function Arte({ figuras = [] }) {
  const [a, b, c] = figuras;
  return (
    <div className="ej-arte" aria-hidden="true">
      {a && <span className="ej-chip c1"><Ico nombre={a} /></span>}
      {b && <span className="ej-chip c2"><Ico nombre={b} /></span>}
      {c && <span className="ej-chip c3"><Ico nombre={c} /></span>}
    </div>
  );
}
