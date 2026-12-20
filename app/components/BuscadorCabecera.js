"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIAS } from "../cotizador/precios";

const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;
const normal = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const TODOS = CATEGORIAS.flatMap((c) => c.sectores.map((s) => ({ ...s, cat: c.nombre })));

// Buscador de la cabecera: muestra rubros con su precio y lleva a la sección de precios.
export default function BuscadorCabecera() {
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);
  const ref = useRef(null);

  const resultados = useMemo(() => {
    const q = normal(texto.trim());
    if (!q) return [];
    return TODOS.filter((s) => normal(s.nombre).includes(q) || normal(s.cat).includes(q)).slice(0, 8);
  }, [texto]);

  useEffect(() => {
    const fuera = (e) => ref.current && !ref.current.contains(e.target) && setAbierto(false);
    document.addEventListener("pointerdown", fuera);
    return () => document.removeEventListener("pointerdown", fuera);
  }, []);

  const ir = (s) => {
    window.dispatchEvent(new CustomEvent("openweb:rubro", { detail: { categoria: s.cat, n: s.n } }));
    setAbierto(false);
    setTexto("");
  };

  const teclas = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActivo((i) => Math.min(i + 1, resultados.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActivo((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && resultados[activo]) {
      e.preventDefault();
      ir(resultados[activo]);
    } else if (e.key === "Escape") {
      setAbierto(false);
    }
  };

  return (
    <div className="buscador-cab" ref={ref}>
      <label className="buscador-cab-campo">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="sr">Busca tu rubro</span>
        <input
          type="search"
          placeholder="Busca tu rubro…"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            setAbierto(true);
            setActivo(0);
          }}
          onFocus={() => setAbierto(true)}
          onKeyDown={teclas}
          role="combobox"
          aria-expanded={abierto && texto.trim() !== ""}
          aria-controls="buscador-cab-lista"
          aria-autocomplete="list"
        />
      </label>

      {abierto && texto.trim() && (
        <ul className="buscador-cab-lista" id="buscador-cab-lista" role="listbox">
          {resultados.length === 0 ? (
            <li className="buscador-cab-vacio">
              No encontramos ese rubro.{" "}
              <a href="https://wa.me/51902549823" target="_blank" rel="noopener noreferrer">
                Escríbenos por WhatsApp
              </a>{" "}
              y te cotizamos igual.
            </li>
          ) : (
            resultados.map((s, i) => (
              <li key={s.n} role="option" aria-selected={i === activo}>
                <button
                  type="button"
                  className={i === activo ? "activo" : ""}
                  onMouseEnter={() => setActivo(i)}
                  onClick={() => ir(s)}
                >
                  <span>
                    {s.nombre}
                    <small>{s.cat}</small>
                  </span>
                  <b>{soles(s.precio)}</b>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
