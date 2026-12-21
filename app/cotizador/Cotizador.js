"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { CATEGORIAS, PAGOS, WHATSAPP_NUMERO } from "./precios";
import Pagos from "./Pagos";
import { EJEMPLOS } from "../ejemplos/datos";
import { whatsapp } from "../components/iconos";
import { Store, HeartPulse, Briefcase, HardHat, Plane, GraduationCap, Truck, ArrowLeft } from "lucide-react";

const ICONO_CAT = {
  "Comercio y ventas": Store,
  "Salud, belleza y bienestar": HeartPulse,
  "Servicios profesionales": Briefcase,
  "Construcción, industria y agro": HardHat,
  "Turismo, eventos y entretenimiento": Plane,
  "Educación y organizaciones": GraduationCap,
  "Transporte y servicios técnicos": Truck,
};

const NOMBRE_MODELO = Object.fromEntries(EJEMPLOS.map((e) => [e.slug, e.nombre]));
const EJEMPLO = Object.fromEntries(EJEMPLOS.map((e) => [e.slug, e]));

const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;

// Quita tildes y mayúsculas para que "gimnasio" encuentre "Deportes y gimnasios".
const normal = (t) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const TODOS = CATEGORIAS.flatMap((c) => c.sectores.map((s) => ({ ...s, cat: c.nombre })));

export default function Cotizador() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState(null); // ninguna elegida al inicio
  const [carrito, setCarrito] = useState([]); // lista de números de sector
  const resultadosRef = useRef(null);
  const carritoRef = useRef(null);
  const listaRef = useRef(null);
  const [carritoVisible, setCarritoVisible] = useState(false);

  // Oculta la barra "Ver carrito" cuando el carrito ya está en pantalla.
  useEffect(() => {
    if (!carritoRef.current || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([e]) => setCarritoVisible(e.isIntersecting), { threshold: 0.15 });
    obs.observe(carritoRef.current);
    return () => obs.disconnect();
  }, []);
  const [destacado, setDestacado] = useState(null);
  const [pedido, setPedido] = useState(null); // rubro elegido en el buscador de la cabecera
  const desdeBuscador = useRef(false);

  // El buscador de la cabecera avisa qué rubro eligió el cliente.
  useEffect(() => {
    const alElegir = (e) => {
      setBusqueda("");
      setCategoria(e.detail.categoria);
      setPedido({ n: e.detail.n });
      desdeBuscador.current = true;
    };
    window.addEventListener("openweb:rubro", alElegir);
    return () => window.removeEventListener("openweb:rubro", alElegir);
  }, []);

  // Al elegir una categoría, baja suavemente hasta sus rubros y precios.
  useEffect(() => {
    if (categoria && resultadosRef.current && !desdeBuscador.current) {
      resultadosRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [categoria]);

  // Desde el buscador, salta de inmediato al rubro elegido y lo resalta.
  useEffect(() => {
    if (!pedido) return;
    desdeBuscador.current = false;
    document.getElementById(`rubro-${pedido.n}`)?.scrollIntoView({ behavior: "instant", block: "center" });
    setDestacado(pedido.n);
    const t = setTimeout(() => setDestacado(null), 2600);
    return () => clearTimeout(t);
  }, [pedido]);

  const grupos = useMemo(() => {
    const q = normal(busqueda.trim());
    // Sin búsqueda ni categoría elegida, no se muestra ningún rubro: solo los botones de categoría.
    if (!q && !categoria) return [];
    return CATEGORIAS.filter((c) => q || c.nombre === categoria)
      .map((c) => ({
        ...c,
        sectores: c.sectores.filter((s) => !q || normal(s.nombre).includes(q) || normal(c.nombre).includes(q)),
      }))
      .filter((c) => c.sectores.length);
  }, [busqueda, categoria]);

  // Avisa al carrito de la cabecera cuántos rubros hay.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("openweb:carrito", { detail: carrito.length }));
  }, [carrito]);

  // Al tocar el carrito de la cabecera, resalta el recuadro un momento.
  const [resaltado, setResaltado] = useState(false);
  useEffect(() => {
    let t;
    const ver = () => {
      setResaltado(true);
      clearTimeout(t);
      t = setTimeout(() => setResaltado(false), 1500);
    };
    window.addEventListener("openweb:ver-carrito", ver);
    return () => {
      clearTimeout(t);
      window.removeEventListener("openweb:ver-carrito", ver);
    };
  }, []);

  const elegirRubro = () => {
    setCategoria(null);
    listaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const elegidos = carrito.map((n) => TODOS.find((s) => s.n === n));
  const total = elegidos.reduce((t, s) => t + s.precio, 0);

  const alternar = (n) =>
    setCarrito((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n]));


  return (
    <div className="coti">
      <div className="coti-lista" ref={listaRef}>

        {!busqueda.trim() && (
          <div className="coti-cats" role="group" aria-label="Elige la categoría de tu negocio">
            {CATEGORIAS.map((c) => {
              const Ico = ICONO_CAT[c.nombre];
              const desde = Math.min(...c.sectores.map((x) => x.precio));
              const activa = categoria === c.nombre;
              return (
                <button
                  key={c.nombre}
                  type="button"
                  className={`coti-cat${activa ? " activa" : ""}`}
                  aria-pressed={activa}
                  onClick={() => setCategoria(activa ? null : c.nombre)}
                >
                  <span className="coti-cat-ico">{Ico && <Ico size={22} strokeWidth={1.8} aria-hidden="true" />}</span>
                  <span className="coti-cat-txt">
                    <b>{c.nombre}</b>
                    <small>{c.sectores.length} rubros · desde {soles(desde)}</small>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {!busqueda.trim() && !categoria && (
          <p className="coti-ayuda">Toca la categoría de tu negocio para ver los rubros y sus precios.</p>
        )}

        <div ref={resultadosRef} className="coti-resultados" />

        {categoria && !busqueda.trim() && (
          <button type="button" className="coti-volver" onClick={() => setCategoria(null)}>
            <ArrowLeft size={16} aria-hidden="true" /> Ver todas las categorías
          </button>
        )}

        {categoria && !busqueda.trim() && (() => {
          const cat = CATEGORIAS.find((c) => c.nombre === categoria);
          const modelos = [...new Set(cat.sectores.map((x) => x.modelo).filter(Boolean))];
          return (
            <div className="coti-ejemplos">
              <p className="coti-ejemplos-tit">
                {modelos.length > 1 ? "Ejemplos de páginas para esta categoría" : "Ejemplo de página para esta categoría"}
              </p>
              <div className="coti-ejemplos-lista">
                {modelos.map((slug) => (
                  <a key={slug} className="coti-ejemplo" href={`/ejemplos/${slug}`} target="_blank" rel="noopener">
                    <Image
                      src={`/ejemplos/${slug}.webp`}
                      alt={`Vista del ejemplo ${EJEMPLO[slug].nombre}`}
                      width={640}
                      height={400}
                      sizes="(max-width: 560px) 90vw, 300px"
                    />
                    <span className="coti-ejemplo-info">
                      <small>{EJEMPLO[slug].tipo} · {EJEMPLO[slug].rubro}</small>
                      <b>{EJEMPLO[slug].nombre}</b>
                      <span className="coti-ejemplo-ver">Ver ejemplo completo →</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          );
        })()}

        {grupos.length === 0 && busqueda.trim() && (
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
                  <li key={s.n} id={`rubro-${s.n}`} className={`${dentro ? "elegido" : ""}${destacado === s.n ? " destello" : ""}`}>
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
                    <div className="coti-acciones">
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
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <aside className={`coti-carrito${resaltado ? " resaltado" : ""}`} id="carrito" tabIndex={-1} aria-label="Tu carrito" ref={carritoRef}>
        <h3>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="10" cy="20" r="1.4" fill="currentColor" />
            <circle cx="17" cy="20" r="1.4" fill="currentColor" />
          </svg>
          Tu carrito
        </h3>

        {elegidos.length === 0 ? (
          <>
            <p className="coti-carrito-vacio">
              Elige el rubro de tu negocio y aquí verás el precio de tu página web.
            </p>
            <button type="button" className="btn coti-elegir" onClick={elegirRubro}>
              Elegir mi rubro
            </button>
          </>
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
            <Pagos total={total} detalle={elegidos.map((s) => `• ${s.nombre}: ${soles(s.precio)}`).join("\n")} />
            <p className="coti-nota">
              Después del pago te escribimos por WhatsApp para empezar tu página.
            </p>
          </>
        )}
      </aside>

      {elegidos.length > 0 && !carritoVisible && (
        <a className="coti-barra" href="#carrito">
          <span className="coti-barra-num">{elegidos.length}</span>
          Ver carrito · {soles(total)}
        </a>
      )}
    </div>
  );
}
