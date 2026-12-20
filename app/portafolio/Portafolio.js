import Image from "next/image";
import { PROYECTOS } from "./datos";
import { EJEMPLOS, DEMOS_PORTAFOLIO } from "../ejemplos/datos";

const DEMOS = DEMOS_PORTAFOLIO.map((slug) => EJEMPLOS.find((e) => e.slug === slug)).filter(Boolean);

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Portafolio: 1) proyecto propio, 2) proyectos demostrativos, 3) proyectos de clientes (cuando existan).
export default function Portafolio() {
  return (
    <section className="oscuro portafolio" id="portafolio">
      <div className="contenedor">
        <div className="cabeza-seccion">
          <h2>Nuestro portafolio</h2>
          <p>Diseñamos experiencias digitales para diferentes sectores.</p>
        </div>

        {/* 1. Proyecto propio */}
        <h3 className="porta-grupo">Proyecto propio</h3>
        <article className="porta-propio">
          <a className="porta-propio-img" href="/" aria-hidden="true" tabIndex={-1}>
            <Image src="/portafolio/open-web.webp" alt="" width={960} height={600} sizes="(max-width: 900px) 100vw, 560px" />
          </a>
          <div className="porta-propio-info">
            <span className="etiqueta etiqueta-propio">
              <span className="punto" aria-hidden="true" /> Proyecto propio · En línea
            </span>
            <h4>Página oficial de OPEN WEB</h4>
            <ul className="porta-checks">
              <li><Check /> Diseño y desarrollo con Next.js</li>
              <li><Check /> Publicación en Vercel</li>
              <li><Check /> Adaptada a computadoras y celulares</li>
              <li><Check /> Cotizador con carrito y pedidos por WhatsApp</li>
            </ul>
            <p className="porta-aqui">Estás navegando en ella ahora mismo.</p>
          </div>
        </article>

        {/* 2. Proyectos demostrativos */}
        <h3 className="porta-grupo">Proyectos demostrativos</h3>
        <ul className="galeria">
          {DEMOS.map((e) => (
            <li key={e.slug}>
              <a className="ejemplo" href={`/ejemplos/${e.slug}`}>
                <div className="ejemplo-img">
                  <span className="etiqueta-muestra">Proyecto demostrativo</span>
                  <Image
                    src={`/ejemplos/${e.slug}.webp`}
                    alt={`Vista del proyecto demostrativo ${e.nombre}`}
                    width={640}
                    height={400}
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px"
                  />
                </div>
                <div className="ejemplo-info">
                  <span className="ejemplo-tipo">{e.rubro} · Demostración</span>
                  <h4>{e.nombre}</h4>
                  <p>{e.texto}</p>
                  <span className="ejemplo-ver">Ver demostración →</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <p className="ejemplos-nota">
          Los proyectos demostrativos son diseños originales de OPEN WEB con negocios
          ficticios. Tu página se hace a medida, con tu marca, tus productos y tus colores.
        </p>

        {/* 3. Proyectos de clientes (aparece cuando haya alguno en app/portafolio/datos.js) */}
        {PROYECTOS.length > 0 && (
          <>
            <h3 className="porta-grupo">Proyectos de clientes</h3>
            <ul className="galeria">
              {PROYECTOS.map((p) => (
                <li key={p.url}>
                  <div className="ejemplo porta-cliente">
                    <a className="ejemplo-img" href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                      {p.imagen && <Image src={p.imagen} alt="" width={640} height={400} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px" />}
                    </a>
                    <div className="ejemplo-info">
                      <span className="etiqueta etiqueta-real">
                        <span className="punto" aria-hidden="true" /> Cliente real · En línea
                      </span>
                      <h4>{p.nombre}</h4>
                      <span className="ejemplo-tipo">
                        {p.tipo} · {p.rubro}
                        {p.anio ? ` · ${p.anio}` : ""}
                      </span>
                      {p.descripcion && <p>{p.descripcion}</p>}
                      <a className="btn porta-visitar" href={p.url} target="_blank" rel="noopener noreferrer">
                        Visitar página ↗<span className="sr"> de {p.nombre}</span>
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
