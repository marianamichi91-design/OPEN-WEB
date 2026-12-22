import Logo from "./Logo";
import { Icono, facebook, instagram, tiktok, x } from "./iconos";
import BotonLibro from "./BotonLibro";
import { EMPRESA } from "../datos-empresa";
import { CreditCard } from "lucide-react";

const WHATSAPP = "https://wa.me/51902549823";

// Pega aquí el enlace de cada red. Si queda vacío, el ícono se muestra sin enlace.
const REDES = [
  { nombre: "Facebook", url: "https://www.facebook.com/profile.php?id=61596705848040", icono: facebook },
  { nombre: "Instagram", url: "https://www.instagram.com/marianamichi91/", icono: instagram },
  { nombre: "TikTok", url: "https://www.tiktok.com/@openweb5", icono: tiktok },
  { nombre: "X", url: "https://x.com/marianamichi91", icono: x },
];

export default function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie-grid">
          <div className="pie-marca">
            <Logo />
            <p>Páginas web y tiendas virtuales para negocios que quieren crecer en Internet.</p>
          </div>

          <div className="pie-sec">
            <p className="pie-titulo">Servicios</p>
            <ul>
              <li><a href="/#paginas-web">Páginas web</a></li>
              <li><a href="/#tiendas-virtuales">Tiendas virtuales</a></li>
              <li><a href="/#diseno-adaptable">Diseño adaptable</a></li>
              <li><a href="/#portafolio">Portafolio</a></li>
              <li><a href="/#precios">Precios</a></li>
            </ul>
          </div>

          <div className="pie-sec">
            <p className="pie-titulo">Contacto</p>
            <ul>
              <li><a href={WHATSAPP}>WhatsApp 902 549 823</a></li>
              <li><a href="tel:+51902549823">Venta telefónica 902 549 823</a></li>
              <li><a href="/ayuda">Centro de ayuda</a></li>
              <li><a href="/#registro">Regístrate con nosotros</a></li>
              <li><a href="/#proceso">Cómo trabajamos</a></li>
              <li className="pie-horario">
                <strong>Horario</strong>
                Todos los días, las 24 horas
              </li>
            </ul>
          </div>

          <div className="pie-sec pie-redes">
            <p className="pie-titulo">Síguenos</p>
            <ul className="redes">
              {REDES.map((r) => (
                <li key={r.nombre}>
                  {r.url ? (
                    <a className="red" href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nombre}>
                      <Icono d={r.icono} />
                    </a>
                  ) : (
                    <span className="red" role="img" aria-label={r.nombre}>
                      <Icono d={r.icono} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pie-pagos" aria-label="Medios de pago">
          <span>Medios de pago:</span>
          <span className="pago-chip yape">Yape</span>
          <span className="pago-chip plin">Plin</span>
          <span className="pago-chip tarjeta">
            <CreditCard size={15} aria-hidden="true" /> Tarjeta de crédito o débito
          </span>
        </div>

        <BotonLibro />

        <nav className="pie-legal" aria-label="Información legal">
          <a href="/terminos">Términos y condiciones</a>
          <a href="/cookies">Política de cookies</a>
          <a href="/privacidad">Política de privacidad</a>
          <a href="/datos-personales">Datos personales</a>
        </nav>

        <div className="pie-base">
          <p>
            {EMPRESA.nombre} · Titular: {EMPRESA.titular} · RUC {EMPRESA.ruc}
          </p>
          <p>© 2026 OPEN WEB. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
