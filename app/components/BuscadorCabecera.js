"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIAS } from "../cotizador/precios";
import { PALABRAS_CLAVE } from "../cotizador/palabras-clave";

const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;
const normal = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const TODOS = CATEGORIAS.flatMap((c) =>
  c.sectores.map((s) => ({
    ...s,
    cat: c.nombre,
    _nombre: normal(s.nombre),
    _cat: normal(c.nombre),
    _claves: (PALABRAS_CLAVE[s.n] || []).map(normal),
  }))
);

// Palabras que no ayudan a buscar ("pagina web para mi restaurante" → "restaurante").
const VACIAS = new Set([
  "de", "del", "la", "las", "el", "los", "un", "una", "y", "o", "para", "por", "con", "en",
  "mi", "mis", "tu", "su", "quiero", "necesito", "busco", "tengo", "pagina", "paginas", "web",
  "sitio", "negocio",
]);

// Puntaje: más alto si coincide con el nombre del rubro, luego con sus palabras clave.
function puntaje(s, q, palabras) {
  let p = 0;
  if (s._nombre.includes(q)) p += 100;
  if (s._claves.some((k) => k === q)) p += 80;
  if (s._claves.some((k) => k.includes(q))) p += 40;
  for (const w of palabras) {
    if (s._nombre.includes(w)) p += 20;
    else if (s._claves.some((k) => k.startsWith(w) || k.split(" ").some((x) => x.startsWith(w)))) p += 15;
    else if (s._cat.includes(w)) p += 5;
  }
  return p;
}

// Buscador de la cabecera: muestra rubros con su precio y lleva a la sección de precios.
export default function BuscadorCabecera() {
  const [texto, setTexto] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);
  const ref = useRef(null);

  const resultados = useMemo(() => {
    const q = normal(texto.trim());
    if (!q) return [];
    const palabras = q.split(/\s+/).filter((w) => w.length > 1 && !VACIAS.has(w));
    if (!palabras.length && q.length < 2) return [];
    return TODOS.map((s) => ({ s, p: puntaje(s, q, palabras) }))
      .filter((r) => r.p > 0)
      .sort((a, b) => b.p - a.p)
      .slice(0, 8)
      .map((r) => r.s);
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
