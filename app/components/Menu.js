"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookOpen, ChevronRight, CircleUserRound, MessageCircleQuestionMark, Phone, ShoppingCart, X } from "lucide-react";
import { CATEGORIAS } from "../cotizador/precios";
import { useSesion } from "../cuentas/useSesion";

const SERVICIOS = [
  { texto: "Páginas web", href: "/#paginas-web" },
  { texto: "Tiendas virtuales", href: "/#tiendas-virtuales" },
  { texto: "Diseño adaptable", href: "/#diseno-adaptable" },
];

const ENLACES = [
  { texto: "Portafolio", href: "/#portafolio" },
  { texto: "Precios", href: "/#precios" },
  { texto: "Por qué elegirnos", href: "/#confianza" },
  { texto: "Cómo trabajamos", href: "/#proceso" },
  { texto: "Regístrate", href: "/#registro" },
  { texto: "Contacto", href: "/#contacto" },
];

// Siempre visibles en la barra de escritorio; los demás ("menu-extra") aparecen en pantallas grandes.
const ESCRITORIO = ["/#portafolio", "/#precios", "/#registro", "/#contacto"];

// Menú de escritorio (con "Servicios" desplegable).
export default function Menu() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const fuera = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false);
    };
    const esc = (e) => {
      if (e.key === "Escape") setAbierto(false);
    };
    document.addEventListener("pointerdown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <nav className="menu" aria-label="Principal">

      <div
        className="menu-drop"
        ref={ref}
        onMouseEnter={() => setAbierto(true)}
        onMouseLeave={() => setAbierto(false)}
      >
        <button
          type="button"
          className="menu-btn"
          aria-expanded={abierto}
          aria-controls="menu-servicios"
          // Con teclado (detail 0) alterna; con mouse o toque siempre abre.
          onClick={(e) => setAbierto((v) => (e.detail === 0 ? !v : true))}
        >
          Servicios
          <svg viewBox="0 0 12 8" width="11" height="8" aria-hidden="true">
            <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>

        {abierto && (
          <ul className="menu-lista" id="menu-servicios">
            {SERVICIOS.map((s) => (
              <li key={s.texto}>
                <a href={s.href} onClick={() => setAbierto(false)}>
                  {s.texto}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {ENLACES.map((e) => (
        <a key={e.href} href={e.href} className={ESCRITORIO.includes(e.href) ? undefined : "menu-extra"}>
          {e.texto}
        </a>
      ))}
    </nav>
  );
}

// Menú de celular y tablet: botón de tres rayas que abre un panel lateral.
export function MenuMovil() {
  const [abierto, setAbierto] = useState(false);
  const dentro = useSesion();
  const panel = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    panel.current?.showModal();
    const ancho = window.matchMedia("(min-width: 1101px)");
    const cerrarSiEscritorio = () => ancho.matches && panel.current?.close();
    ancho.addEventListener("change", cerrarSiEscritorio);
    document.body.classList.add("sin-scroll");
    return () => {
      ancho.removeEventListener("change", cerrarSiEscritorio);
      document.body.classList.remove("sin-scroll");
    };
  }, [abierto]);

  const cerrar = () => panel.current?.close();
  const avisar = (evento) => {
    cerrar();
    window.dispatchEvent(evento);
  };

  return (
    <>
      <button
        type="button"
        className="hamburguesa"
        aria-haspopup="dialog"
        aria-label="Abrir menú"
        onClick={() => setAbierto(true)}
      >
        <span />
        <span />
        <span />
      </button>

      {abierto &&
        createPortal(
          <dialog
            ref={panel}
            className="menu-panel"
            aria-labelledby="menu-panel-tit"
            onClose={() => setAbierto(false)}
            // Un toque fuera del panel lo cierra.
            onClick={(e) => e.target === panel.current && cerrar()}
          >
            <div className="menu-panel-cab">
              <h2 id="menu-panel-tit">¡Hola!</h2>
              <button type="button" aria-label="Cerrar menú" onClick={cerrar}>
                <X size={24} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Principal (celular)">
              <div className="menu-panel-accesos">
                <a href={dentro ? "/cuenta" : "/ingresar"}>
                  <CircleUserRound size={26} aria-hidden="true" />
                  Mi cuenta
                </a>
                <button type="button" onClick={() => avisar(new Event("openweb:ver-carrito"))}>
                  <ShoppingCart size={26} aria-hidden="true" />
                  Mi carrito
                </button>
                <a href="/ayuda">
                  <MessageCircleQuestionMark size={26} aria-hidden="true" />
                  Centro de ayuda
                </a>
                <a href="tel:+51902549823">
                  <Phone size={26} aria-hidden="true" />
                  <span>Venta telefónica <small>902 549 823</small></span>
                </a>
                <a href="/libro-de-reclamaciones">
                  <BookOpen size={26} aria-hidden="true" />
                  Libro de Reclamaciones
                </a>
              </div>

              <a href="/#inicio" onClick={cerrar}>Inicio</a>
              <details name="menu-panel">
                <summary>
                  Servicios <ChevronRight size={20} aria-hidden="true" />
                </summary>
                {SERVICIOS.map((s) => (
                  <a key={s.href} href={s.href} onClick={cerrar}>{s.texto}</a>
                ))}
              </details>
              {ENLACES.map((e) => (
                <a key={e.href} href={e.href} onClick={cerrar}>{e.texto}</a>
              ))}

              <p>Precios por rubro</p>
              {CATEGORIAS.map((c) => (
                <details key={c.nombre} name="menu-panel">
                  <summary>
                    {c.nombre} <ChevronRight size={20} aria-hidden="true" />
                  </summary>
                  {c.sectores.map((s) => (
                    <button
                      key={s.n}
                      type="button"
                      onClick={() =>
                        avisar(new CustomEvent("openweb:rubro", { detail: { categoria: c.nombre, n: s.n } }))
                      }
                    >
                      {s.nombre}
                    </button>
                  ))}
                </details>
              ))}
            </nav>
          </dialog>,
          document.body
        )}
    </>
  );
}
