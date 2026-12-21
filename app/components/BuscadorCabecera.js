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

// Rubros que aparecen al tocar el buscador, antes de escribir. "n" es el rubro de precios.js.
const SUGERIDOS = [
  { etiqueta: "Restaurante", n: 1 },
  { etiqueta: "Veterinaria", n: 12 },
  { etiqueta: "Abogados", n: 16 },
  { etiqueta: "Inmobiliaria", n: 3 },
  { etiqueta: "Peluquería", n: 2 },
  { etiqueta: "Dentista", n: 4 },
  { etiqueta: "Tienda de ropa", n: 14 },
  { etiqueta: "Agencia de viajes", n: 6 },
  { etiqueta: "Construcción", n: 3 },
  { etiqueta: "Diseño web", n: 7 },
].map(({ etiqueta, n }) => {
  const s = TODOS.find((t) => t.n === n);
  return { ...s, etiqueta };
});

// Palabras que no ayudan a buscar ("pagina web para mi restaurante" → "restaurante").
const VACIAS = new Set([
  "de", "del", "la", "las", "el", "los", "un", "una", "y", "o", "para", "por", "con", "en",
  "mi", "mis", "tu", "su", "quiero", "necesito", "busco", "tengo", "pagina", "paginas", "web",
  "sitio", "negocio", "hola", "favor", "quisiera", "deseo", "quieres", "hacer", "hagan", "crear",
  "me", "nos", "que", "es", "se", "si", "al", "soy", "somos", "cuanto", "cuesta", "cuestan",
  "precio", "precios", "costo", "cotizar", "cotizacion", "nuevo", "nueva", "webs", "sitios",
]);

// Quita el plural: "dentistas" → "dentista", "peluquerías" → "peluqueria".
const singular = (w) => (w.length > 4 ? w.replace(/s$/, "") : w);

// Puntaje: más alto si coincide con el nombre del rubro, luego con sus palabras clave.
function puntaje(s, q, palabras) {
  let p = 0;
  if (s._nombre.includes(q)) p += 100;
  if (s._claves.some((k) => k === q)) p += 80;
  if (s._claves.some((k) => k.includes(q))) p += 40;
  // La clave completa aparece dentro de la frase: "quiero pagina para tienda de ropa".
  const frase = ` ${q.split(/[^a-z0-9]+/).map(singular).join(" ")} `;
  const dentro = s._claves.filter((k) => !VACIAS.has(k) && frase.includes(` ${k.split(" ").map(singular).join(" ")} `));
  if (dentro.length) p += 30 + Math.max(...dentro.map((k) => k.split(" ").length)) * 10;
  for (const w of palabras) {
    if (s._nombre.includes(w)) p += 20;
    else if (s._claves.some((k) => k.startsWith(w) || k.split(" ").some((x) => x.startsWith(w)))) p += 15;
    else if (s._cat.includes(w)) p += 5;
  }
  return p;
}

// Cuántas letras cambian entre dos palabras ("vetrinaria" y "veterinaria": 1).
function distancia(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

// Si no hubo coincidencias, busca palabras parecidas (errores al escribir).
function parecido(s, palabras) {
  let p = 0;
  const terminos = [s._nombre, ...s._claves].flatMap((k) => k.split(" ")).filter((x) => x.length > 3);
  for (const w of palabras) {
    if (w.length < 4) continue;
    const tope = w.length >= 8 ? 2 : 1;
    const mejor = Math.min(...terminos.map((x) => (Math.abs(x.length - w.length) > tope ? 9 : distancia(w, x))));
    if (mejor <= tope) p += 10 - mejor;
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
    if (!q) return SUGERIDOS;
    const palabras = q
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 1 && !VACIAS.has(w))
      .map(singular);
    if (!palabras.length) return SUGERIDOS; // solo relleno: "quiero una página web"
    const ordenar = (puntos) =>
      TODOS.map((s) => ({ s, p: puntos(s) }))
        .filter((r) => r.p > 0)
        .sort((a, b) => b.p - a.p)
        .slice(0, 8)
        .map((r) => r.s);
    const exactos = ordenar((s) => puntaje(s, q, palabras));
    return exactos.length ? exactos : ordenar((s) => parecido(s, palabras));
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
          onFocus={() => {
            setAbierto(true);
            setActivo(0);
          }}
          onClick={() => setAbierto(true)}
          onKeyDown={teclas}
          role="combobox"
          aria-expanded={abierto}
          aria-controls="buscador-cab-lista"
          aria-autocomplete="list"
        />
      </label>

      {abierto && (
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
              <li key={s.etiqueta ?? s.n} role="option" aria-selected={i === activo}>
                <button
                  type="button"
                  className={i === activo ? "activo" : ""}
                  onMouseEnter={() => setActivo(i)}
                  onClick={() => ir(s)}
                >
                  <span>
                    {s.etiqueta ?? s.nombre}
                    {!s.etiqueta && <small>{s.cat}</small>}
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
