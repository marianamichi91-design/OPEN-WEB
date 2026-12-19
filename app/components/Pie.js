"use client";

import { useEffect, useRef } from "react";
import { siFacebook, siInstagram, siTiktok, siX } from "simple-icons";

const WHATSAPP = "https://wa.me/51902549823";

// Pega aquí el enlace de cada red. Si queda vacío, el ícono se muestra sin enlace.
const REDES = [
  { nombre: "Facebook", url: "https://www.facebook.com/profile.php?id=61596705848040", icono: siFacebook },
  { nombre: "Instagram", url: "https://www.instagram.com/marianamichi91/", icono: siInstagram },
  { nombre: "TikTok", url: "https://www.tiktok.com/@openweb5", icono: siTiktok },
  { nombre: "X", url: "https://x.com/marianamichi91", icono: siX },
];

function Icono({ icono }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d={icono.path} />
    </svg>
  );
}

export default function Pie() {
  const ref = useRef(null);

  // En celular las secciones empiezan cerradas; en escritorio quedan abiertas.
  useEffect(() => {
    const movil = window.matchMedia("(max-width: 900px)");
    const ajustar = () => {
      ref.current?.querySelectorAll("details").forEach((d) => {
        d.open = !movil.matches;
      });
    };
    ajustar();
    movil.addEventListener("change", ajustar);
    return () => movil.removeEventListener("change", ajustar);
  }, []);

  return (
    <footer className="pie" ref={ref}>
      <div className="contenedor">
        <div className="pie-grid">
          <div className="pie-marca">
            <a className="logo" href="/#inicio" aria-label="OPEN WEB, ir al inicio">
              OPEN<span>WEB</span>
            </a>
            <p>Páginas web y tiendas virtuales para negocios que quieren crecer en Internet.</p>
          </div>

          <details className="pie-sec" open>
            <summary>Servicios</summary>
            <ul>
              <li><a href="/#servicios">Páginas web</a></li>
              <li><a href="/#servicios">Tiendas virtuales</a></li>
              <li><a href="/#servicios">Diseño adaptable</a></li>
            </ul>
          </details>

          <details className="pie-sec" open>
            <summary>Contacto</summary>
            <ul>
              <li><a href={WHATSAPP}>WhatsApp 902 549 823</a></li>
              <li><a href="/#proceso">Cómo trabajamos</a></li>
              <li className="pie-horario">
                <strong>Horario</strong>
                Lunes a domingo: abierto las 24 horas
              </li>
            </ul>
          </details>

          <details className="pie-sec" open>
            <summary>Síguenos</summary>
            <ul className="redes">
              {REDES.map((r) => (
                <li key={r.nombre}>
                  {r.url ? (
                    <a className="red" href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nombre}>
                      <Icono icono={r.icono} />
                    </a>
                  ) : (
                    <span className="red" role="img" aria-label={r.nombre}>
                      <Icono icono={r.icono} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </div>

        <nav className="pie-legal" aria-label="Información legal">
          <a href="/terminos">Términos y condiciones</a>
          <a href="/cookies">Política de cookies</a>
          <a href="/privacidad">Política de privacidad</a>
          <a href="/datos-personales">Datos personales</a>
        </nav>

        <div className="pie-base">© 2026 OPEN WEB. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}
