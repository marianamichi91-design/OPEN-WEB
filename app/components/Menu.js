"use client";

import { useEffect, useRef, useState } from "react";
import { PROYECTOS } from "../portafolio/datos";

const SERVICIOS = [
  { texto: "Páginas web", href: "/#paginas-web" },
  { texto: "Tiendas virtuales", href: "/#tiendas-virtuales" },
  { texto: "Diseño adaptable", href: "/#diseno-adaptable" },
];

const ENLACES = [
  ...(PROYECTOS.length ? [{ texto: "Portafolio", href: "/#portafolio" }] : []),
  { texto: "Ejemplos", href: "/#ejemplos" },
  { texto: "Precios", href: "/#precios" },
  { texto: "Por qué elegirnos", href: "/#confianza" },
  { texto: "Cómo trabajamos", href: "/#proceso" },
  { texto: "Contacto", href: "/#contacto" },
];

// Siempre visibles en la barra de escritorio; los demás ("menu-extra") aparecen en pantallas grandes.
const ESCRITORIO = ["/#portafolio", "/#ejemplos", "/#precios", "/#contacto"];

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

// Menú de celular: botón de tres rayas que abre un panel debajo de la cabecera.
export function MenuMovil() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const esc = (e) => e.key === "Escape" && setAbierto(false);
    const ancho = window.matchMedia("(min-width: 1101px)");
    const cerrarSiEscritorio = () => ancho.matches && setAbierto(false);
    document.addEventListener("keydown", esc);
    ancho.addEventListener("change", cerrarSiEscritorio);
    document.body.classList.add("sin-scroll");
    return () => {
      document.removeEventListener("keydown", esc);
      ancho.removeEventListener("change", cerrarSiEscritorio);
      document.body.classList.remove("sin-scroll");
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <button
        type="button"
        className={`hamburguesa${abierto ? " activa" : ""}`}
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <div id="menu-movil" className={`panel-movil${abierto ? " abierto" : ""}`} hidden={!abierto}>
        <nav className="contenedor" aria-label="Principal (celular)">
          <a href="/#inicio" onClick={cerrar}>Inicio</a>
          <p className="panel-titulo">Servicios</p>
          {SERVICIOS.map((s) => (
            <a key={s.href} href={s.href} onClick={cerrar} className="panel-sub">
              {s.texto}
            </a>
          ))}
          {ENLACES.map((e) => (
            <a key={e.href} href={e.href} onClick={cerrar}>
              {e.texto}
            </a>
          ))}
          <a className="btn btn-wsp panel-cta" href="https://wa.me/51902549823" onClick={cerrar}>
            Escríbenos por WhatsApp
          </a>
        </nav>
      </div>
    </>
  );
}
