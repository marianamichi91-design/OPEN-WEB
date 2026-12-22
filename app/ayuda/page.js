import { BookOpen, ChevronRight, Phone } from "lucide-react";
import Marco from "../cuentas/Marco";
import { Icono, whatsapp } from "../components/iconos";

export const metadata = {
  title: "Centro de ayuda | OPEN WEB",
  description: "Respuestas a las preguntas más comunes y formas de contactar a OPEN WEB.",
  alternates: { canonical: "/ayuda" },
};

const PREGUNTAS = [
  {
    p: "¿Cómo pido mi página web?",
    r: "Busca tu rubro en «Precios», agrégalo al carrito y envíanos el pedido por WhatsApp. También puedes escribirnos directamente y contarnos qué necesitas.",
  },
  {
    p: "¿Cuánto cuesta?",
    r: "El precio depende del rubro de tu negocio y lo ves al elegirlo en «Precios». El alcance, los plazos y las condiciones se acuerdan contigo antes de empezar.",
  },
  {
    p: "¿Cómo puedo pagar?",
    r: "Con Yape, Plin o tarjeta de crédito o débito. Si pagas con tarjeta, te enviamos un link de pago por WhatsApp. Nunca te pediremos los datos de tu tarjeta por chat.",
  },
  {
    p: "¿Veré el diseño antes de publicarlo?",
    r: "Sí. Te mostramos la propuesta y la ajustamos contigo antes de publicar tu página.",
  },
  {
    p: "¿Mi página se verá bien en celulares?",
    r: "Sí. La diseñamos para celulares, tablets y computadoras.",
  },
];

export default function Ayuda() {
  return (
    <Marco>
      <div className="ayuda">
        <h1>Centro de ayuda</h1>
        <p>¿En qué te podemos ayudar?</p>

        <div className="ayuda-canales">
          <a href="https://wa.me/51902549823">
            <Icono d={whatsapp} size={26} />
            <span>WhatsApp <small>902 549 823</small></span>
          </a>
          <a href="tel:+51902549823">
            <Phone size={26} aria-hidden="true" />
            <span>Venta telefónica <small>902 549 823</small></span>
          </a>
          <a href="/libro-de-reclamaciones">
            <BookOpen size={26} aria-hidden="true" />
            <span>Libro de Reclamaciones <small>Reclamos y quejas</small></span>
          </a>
        </div>

        <h2>Preguntas frecuentes</h2>
        {PREGUNTAS.map(({ p, r }) => (
          <details key={p}>
            <summary>
              {p} <ChevronRight size={20} aria-hidden="true" />
            </summary>
            <p>{r}</p>
          </details>
        ))}
      </div>
    </Marco>
  );
}
