import { siWhatsapp } from "simple-icons";

const ENLACE =
  "https://wa.me/51902549823?text=" +
  encodeURIComponent("Hola, quiero cotizar una página web para mi negocio.");

export default function BotonWhatsapp() {
  return (
    <a
      className="wsp"
      href={ENLACE}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
        <path d={siWhatsapp.path} />
      </svg>
      <span className="wsp-texto">WhatsApp</span>
    </a>
  );
}
