"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, CreditCard, Plus, ShoppingCart, X } from "lucide-react";
import { CATEGORIAS } from "./precios";
import Pagos from "./Pagos";

const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;

export function Items({ elegidos, quitar }) {
  return (
    <ul className="coti-items">
      {elegidos.map((s) => (
        <li key={s.n}>
          <span>
            Página web
            <small>{s.nombre}</small>
          </span>
          <b>{soles(s.precio)}</b>
          <button type="button" onClick={() => quitar(s.n)} aria-label={`Quitar ${s.nombre}`}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Total({ total }) {
  return (
    <div className="coti-total">
      <span>Total</span>
      <b>{soles(total)}</b>
    </div>
  );
}

// Carrito abierto: rubros elegidos, opciones para agregar y formas de pago.
export function PanelCarrito({ elegidos, total, carrito, alternar, cerrar }) {
  const panel = useRef(null);
  const vacio = elegidos.length === 0;

  useEffect(() => {
    panel.current?.showModal();
    document.body.classList.add("sin-scroll");
    return () => document.body.classList.remove("sin-scroll");
  }, []);

  return createPortal(
    <dialog
      ref={panel}
      className="panel-carrito"
      aria-labelledby="panel-carrito-tit"
      onClose={cerrar}
      // Un toque fuera del panel lo cierra.
      onClick={(e) => e.target === panel.current && panel.current.close()}
    >
      <div className="panel-carrito-in">
        <div className="panel-carrito-cab">
          <ShoppingCart size={24} aria-hidden="true" />
          <h2 id="panel-carrito-tit">Tu carrito</h2>
          <button type="button" aria-label="Cerrar carrito" onClick={() => panel.current.close()}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <div className="panel-carrito-cuerpo">
          {vacio ? (
            <p className="coti-carrito-vacio">Tu carrito está vacío. Toca una categoría y agrega tu rubro.</p>
          ) : (
            <Items elegidos={elegidos} quitar={alternar} />
          )}

          <details className="opciones" open={vacio}>
            <summary>
              <Plus size={18} aria-hidden="true" />
              {vacio ? "Elige tu rubro" : "Agregar otro rubro"}
            </summary>
            {CATEGORIAS.map((c) => (
              <details key={c.nombre} className="opciones-cat" name="categoria-carrito">
                <summary>
                  {c.nombre}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                {c.sectores.map((s) => {
                  const dentro = carrito.includes(s.n);
                  return (
                    <button key={s.n} type="button" aria-pressed={dentro} onClick={() => alternar(s.n)}>
                      <span>{s.nombre}</span>
                      <b>{soles(s.precio)}</b>
                      {dentro ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                    </button>
                  );
                })}
              </details>
            ))}
          </details>

          {vacio && (
            <div className="panel-pagos">
              <p>Podrás pagar con:</p>
              <span className="pago-chip yape">Yape</span>
              <span className="pago-chip plin">Plin</span>
              <span className="pago-chip tarjeta">
                <CreditCard size={15} aria-hidden="true" /> Tarjeta
              </span>
            </div>
          )}

          {!vacio && (
            <>
              <Total total={total} />
              <Pagos total={total} rubros={carrito} detalle={elegidos.map((s) => `• ${s.nombre}: ${soles(s.precio)}`).join("\n")} />
              <p className="coti-nota">Después del pago te escribimos por WhatsApp para empezar tu página.</p>
            </>
          )}
        </div>
      </div>
    </dialog>,
    document.body
  );
}
