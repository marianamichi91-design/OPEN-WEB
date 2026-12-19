"use client";

import { useEffect, useRef, useState } from "react";

const SERVICIOS = [
  { texto: "Páginas web", href: "/#paginas-web" },
  { texto: "Tiendas virtuales", href: "/#tiendas-virtuales" },
  { texto: "Diseño adaptable", href: "/#diseno-adaptable" },
];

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
      <a href="/#inicio">Inicio</a>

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

      <a href="/#proceso">Cómo trabajamos</a>
      <a href="/#contacto">Contacto</a>
    </nav>
  );
}
