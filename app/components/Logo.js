// Logo de OPEN WEB: cubo morado + texto. Mismo diseño que en la laptop, la taza y la pantalla de la foto.
export function Cubo({ size = 30 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="cubo">
      <g strokeLinejoin="round" stroke="currentColor" strokeWidth="0">
        <path d="M16 1.5 29 9 16 16.5 3 9Z" fill="#b57bff" />
        <path d="M3 9 16 16.5V30.5L3 23Z" fill="#8b3df0" />
        <path d="M29 9 16 16.5V30.5L29 23Z" fill="#6b21d1" />
        <path d="M16 10.5 21.2 13.5 16 16.5 10.8 13.5Z" fill="#ffffff" />
        <path d="M10.8 13.5 16 16.5V22.5L10.8 19.5Z" fill="#e7dcff" />
        <path d="M21.2 13.5 16 16.5V22.5L21.2 19.5Z" fill="#c9b3ff" />
      </g>
    </svg>
  );
}

export default function Logo({ href = "/#inicio", size = 30 }) {
  return (
    <a className="logo" href={href} aria-label="OPEN WEB, ir al inicio">
      <Cubo size={size} />
      <span className="logo-texto">
        OPEN<span>WEB</span>
      </span>
    </a>
  );
}
