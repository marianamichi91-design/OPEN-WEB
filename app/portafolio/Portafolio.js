import Image from "next/image";
import { PROYECTOS } from "./datos";

// Proyectos reales terminados. Si la lista está vacía, la sección no se muestra.
export default function Portafolio() {
  if (!PROYECTOS.length) return null;
  return (
    <section className="claro portafolio" id="portafolio">
      <div className="contenedor">
        <div className="cabeza-seccion">
          <h2>Portafolio</h2>
          <p>Páginas reales que ya diseñamos y publicamos para nuestros clientes. Entra y visítalas.</p>
        </div>
        <ul className="porta-lista">
          {PROYECTOS.map((p) => (
            <li key={p.url} className="porta-card">
              <a className="porta-img" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                {p.imagen && (
                  <Image src={p.imagen} alt="" width={640} height={400} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px" />
                )}
              </a>
              <div className="porta-info">
                <span className="etiqueta-real">
                  <span className="punto" aria-hidden="true" /> Proyecto real · En línea
                </span>
                <h3>{p.nombre}</h3>
                <p className="porta-meta">
                  {p.tipo} · {p.rubro}
                  {p.anio ? ` · ${p.anio}` : ""}
                </p>
                {p.descripcion && <p>{p.descripcion}</p>}
                <a className="btn porta-visitar" href={p.url} target="_blank" rel="noopener noreferrer">
                  Visitar página ↗<span className="sr"> de {p.nombre}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
