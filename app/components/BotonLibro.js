"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { BookOpen, X } from "lucide-react";

const HojaReclamacion = dynamic(() => import("../libro-de-reclamaciones/HojaReclamacion"));
const RUTA = "/libro-de-reclamaciones";

// Botón del pie: abre el formulario en una ventana. Sin JavaScript, el enlace lleva a la página del libro.
export default function BotonLibro() {
  const ruta = usePathname();
  const [montado, setMontado] = useState(false); // se conserva al cerrar, para no perder lo escrito
  const [abierto, setAbierto] = useState(false);
  const ventana = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    ventana.current?.showModal();
    document.body.classList.add("sin-scroll");
    return () => document.body.classList.remove("sin-scroll");
  }, [abierto]);

  const abrir = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || ruta === RUTA) return;
    e.preventDefault();
    setMontado(true);
    setAbierto(true);
  };

  return (
    <>
      <a className="pie-libro" href={RUTA} onClick={abrir}>
        <BookOpen size={28} strokeWidth={1.8} aria-hidden="true" />
        Libro de Reclamaciones
      </a>

      {montado &&
        createPortal(
          <dialog ref={ventana} className="libro-ventana legal" aria-labelledby="libro-ventana-tit" onClose={() => setAbierto(false)}>
            <div className="libro-ventana-cab">
              <BookOpen size={28} strokeWidth={1.8} aria-hidden="true" />
              <h2 id="libro-ventana-tit">Libro de Reclamaciones</h2>
              <button type="button" aria-label="Cerrar" onClick={() => ventana.current?.close()}>
                <X size={24} aria-hidden="true" />
              </button>
            </div>
            <div className="libro-ventana-cuerpo">
              <HojaReclamacion />
            </div>
          </dialog>,
          document.body
        )}
    </>
  );
}
