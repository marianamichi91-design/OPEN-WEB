"use client";

import { useMemo, useState } from "react";
import { Ico } from "./iconos";

const soles = (n) => `S/ ${n.toFixed(2)}`;

// Catálogo con carrito funcional (solo de muestra: no procesa pedidos reales).
export default function Carrito({ productos, categorias, textoBoton = "Agregar al carrito" }) {
  const [filtro, setFiltro] = useState("Todo");
  const [items, setItems] = useState({});
  const [abierto, setAbierto] = useState(false);
  const [aviso, setAviso] = useState(false);

  const visibles = filtro === "Todo" ? productos : productos.filter((p) => p.cat === filtro);
  const cantidad = Object.values(items).reduce((a, b) => a + b, 0);
  const total = useMemo(
    () => productos.reduce((t, p) => t + (items[p.id] || 0) * p.precio, 0),
    [items, productos]
  );

  const sumar = (id, d) =>
    setItems((prev) => {
      const n = Math.max(0, (prev[id] || 0) + d);
      const copia = { ...prev, [id]: n };
      if (!n) delete copia[id];
      return copia;
    });

  return (
    <>
      <div className="ej-filtros" role="group" aria-label="Categorías">
        {["Todo", ...categorias].map((c) => (
          <button
            key={c}
            type="button"
            className={c === filtro ? "activo" : ""}
            aria-pressed={c === filtro}
            onClick={() => setFiltro(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="ej-productos">
        {visibles.map((p) => (
          <li key={p.id} className="ej-producto">
            <div className="ej-foto" style={{ background: p.fondo }}>
              {p.etiqueta && <span className="ej-etiqueta">{p.etiqueta}</span>}
              <span className="ej-figura" style={{ color: p.color }}><Ico nombre={p.icono} /></span>
            </div>
            <div className="ej-producto-info">
              <h3>{p.nombre}</h3>
              <p className="ej-detalle">{p.detalle}</p>
              {p.tallas && (
                <div className="ej-tallas" aria-label="Tallas disponibles">
                  {p.tallas.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              <div className="ej-precio-fila">
                <span className="ej-precio">
                  {soles(p.precio)}
                  {p.antes && <s>{soles(p.antes)}</s>}
                </span>
                {items[p.id] ? (
                  <div className="ej-contador">
                    <button type="button" onClick={() => sumar(p.id, -1)} aria-label={`Quitar ${p.nombre}`}>−</button>
                    <span>{items[p.id]}</span>
                    <button type="button" onClick={() => sumar(p.id, 1)} aria-label={`Agregar otro ${p.nombre}`}>+</button>
                  </div>
                ) : (
                  <button type="button" className="ej-agregar" onClick={() => sumar(p.id, 1)}>
                    {textoBoton}
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`ej-bolsa${cantidad ? " visible" : ""}`}
        onClick={() => setAbierto(true)}
        aria-label={`Ver carrito, ${cantidad} productos`}
      >
        <span className="ej-bolsa-num">{cantidad}</span>
        Ver carrito · {soles(total)}
      </button>

      {abierto && (
        <div className="ej-panel-fondo" onClick={() => setAbierto(false)}>
          <aside className="ej-panel" onClick={(e) => e.stopPropagation()} aria-label="Tu carrito">
            <div className="ej-panel-cab">
              <h2>Tu carrito</h2>
              <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar carrito">✕</button>
            </div>
            {cantidad === 0 ? (
              <p>Tu carrito está vacío.</p>
            ) : (
              <>
                <ul className="ej-panel-lista">
                  {productos
                    .filter((p) => items[p.id])
                    .map((p) => (
                      <li key={p.id}>
                        <span className="ej-mini" style={{ background: p.fondo, color: p.color }}><Ico nombre={p.icono} /></span>
                        <span className="ej-panel-nombre">
                          {p.nombre}
                          <small>{items[p.id]} × {soles(p.precio)}</small>
                        </span>
                        <b>{soles(items[p.id] * p.precio)}</b>
                      </li>
                    ))}
                </ul>
                <div className="ej-panel-total">
                  <span>Total</span>
                  <b>{soles(total)}</b>
                </div>
                <button type="button" className="ej-pagar" onClick={() => setAviso(true)}>
                  Finalizar pedido
                </button>
                {aviso && (
                  <p className="ej-aviso">
                    Esto es un ejemplo, así que el pedido no se envía. En tu tienda real,
                    aquí tus clientes pagan o te mandan el pedido por WhatsApp.
                  </p>
                )}
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
