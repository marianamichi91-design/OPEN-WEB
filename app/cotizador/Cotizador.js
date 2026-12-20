"use client";

import { useMemo, useState } from "react";
import { CATEGORIAS, ENLACE_PAGO, WHATSAPP_NUMERO } from "./precios";
import { EJEMPLOS } from "../ejemplos/datos";

const NOMBRE_MODELO = Object.fromEntries(EJEMPLOS.map((e) => [e.slug, e.nombre]));

const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;

// Quita tildes y mayúsculas para que "gimnasio" encuentre "Deportes y gimnasios".
const normal = (t) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const TODOS = CATEGORIAS.flatMap((c) => c.sectores.map((s) => ({ ...s, cat: c.nombre })));

export default function Cotizador() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [carrito, setCarrito] = useState([]); // lista de números de sector

  const grupos = useMemo(() => {
    const q = normal(busqueda.trim());
    return CATEGORIAS.filter((c) => categoria === "Todas" || c.nombre === categoria)
      .map((c) => ({
        ...c,
        sectores: c.sectores.filter((s) => !q || normal(s.nombre).includes(q) || normal(c.nombre).includes(q)),
      }))
      .filter((c) => c.sectores.length);
  }, [busqueda, categoria]);

  const elegidos = carrito.map((n) => TODOS.find((s) => s.n === n));
  const total = elegidos.reduce((t, s) => t + s.precio, 0);

  const alternar = (n) =>
    setCarrito((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n]));

  const mensaje =
    "Hola OPEN WEB, quiero cotizar mi página web:\n" +
    elegidos.map((s) => `• ${s.nombre}: ${soles(s.precio)}`).join("\n") +
    `\nTotal: ${soles(total)}`;
  const enlaceWsp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;

  return (
    <div className="coti">
      <div className="coti-lista">
        <label className="coti-buscar">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="sr">Busca tu rubro</span>
          <input
            type="search"
            placeholder="Busca tu rubro: restaurante, abogado, gimnasio…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </label>

        <div className="coti-chips" role="group" aria-label="Filtrar por categoría">
          {["Todas", ...CATEGORIAS.map((c) => c.nombre)].map((c) => (
            <button
              key={c}
              type="button"
              className={c === categoria ? "activo" : ""}
              aria-pressed={c === categoria}
              onClick={() => setCategoria(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {grupos.length === 0 && (
          <p className="coti-vacio">
            No encontramos ese rubro. Escríbenos por WhatsApp y te cotizamos igual.
          </p>
        )}

        {grupos.map((c) => (
          <div key={c.nombre} className="coti-grupo">
            <h3>{c.nombre}</h3>
            <ul>
              {c.sectores.map((s) => {
                const dentro = carrito.includes(s.n);
                return (
                  <li key={s.n} className={dentro ? "elegido" : ""}>
                    <button
                      type="button"
                      className="coti-fila"
                      aria-pressed={dentro}
                      onClick={() => alternar(s.n)}
                    >
                      <span className={`coti-check${dentro ? " on" : ""}`} aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="14" height="14">
                          <path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="coti-nombre">{s.nombre}</span>
                      <span className="coti-precio">{soles(s.precio)}</span>
                      <span className="coti-accion">{dentro ? "Agregado" : "Agregar"}</span>
                    </button>
                    {s.modelo && (
                      <a
                        className="coti-modelo"
                        href={`/ejemplos/${s.modelo}`}
                        target="_blank"
                        rel="noopener"
                        title={`Modelo de ejemplo: ${NOMBRE_MODELO[s.modelo]}`}
                      >
                        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="2" />
                          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
                        </svg>
                        Ver modelo
                        <span className="sr"> de página para {s.nombre}</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <aside className="coti-carrito" id="carrito" aria-label="Tu carrito">
        <h3>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1.4" fill="currentColor" />
            <circle cx="17" cy="20" r="1.4" fill="currentColor" />
          </svg>
          Tu carrito
        </h3>

        {elegidos.length === 0 ? (
          <p className="coti-carrito-vacio">
            Elige el rubro de tu negocio y aquí verás el precio de tu página web.
          </p>
        ) : (
          <>
            <ul className="coti-items">
              {elegidos.map((s) => (
                <li key={s.n}>
                  <span>
                    Página web
                    <small>{s.nombre}</small>
                  </span>
                  <b>{soles(s.precio)}</b>
                  <button type="button" onClick={() => alternar(s.n)} aria-label={`Quitar ${s.nombre}`}>
                    ✕
                  </button>
                </li>
              ))}
            </ul>
            <div className="coti-total">
              <span>Total</span>
              <b>{soles(total)}</b>
            </div>
            <a className="btn btn-wsp coti-pedir" href={enlaceWsp} target="_blank" rel="noopener noreferrer">
              Enviar pedido por WhatsApp
            </a>
            {ENLACE_PAGO && (
              <a className="btn coti-pagar" href={ENLACE_PAGO} target="_blank" rel="noopener noreferrer">
                Pagar en línea
              </a>
            )}
            <p className="coti-nota">
              Te respondemos por WhatsApp para confirmar los detalles de tu página.
            </p>
          </>
        )}
      </aside>

      {elegidos.length > 0 && (
        <a className="coti-barra" href="#carrito">
          <span className="coti-barra-num">{elegidos.length}</span>
          Ver carrito · {soles(total)}
        </a>
      )}
    </div>
  );
}
