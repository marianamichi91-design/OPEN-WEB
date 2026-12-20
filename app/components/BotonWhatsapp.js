import { Icono, whatsapp } from "./iconos";

const ENLACE = "https://wa.me/51902549823";

// soloEscritorio: en celular se oculta porque la cabecera ya tiene el botón de WhatsApp siempre visible.
export default function BotonWhatsapp({ soloEscritorio = false }) {
  return (
    <a
      className={`wsp${soloEscritorio ? " wsp-escritorio" : ""}`}
      href={ENLACE}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <Icono d={whatsapp} size={30} />
    </a>
  );
}
