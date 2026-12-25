"use client";

import { useState } from "react";
import Image from "next/image";
import { CreditCard, Smartphone, Copy, Check, ShieldCheck } from "lucide-react";
import { useUbicacion } from "../ubicacion/ubicacion";
import { CUENTAS_ACTIVAS } from "../cuentas/supabase";
import { apartarCarrito, numero as numeroPedido, registrarPedido } from "../cuentas/pedidos";
import { useSesion } from "../cuentas/useSesion";
import { PAGOS, WHATSAPP_NUMERO } from "./precios";

const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;
const telefono = (n) => n.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
const wsp = (texto) => `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;

const METODOS = [
  { id: "yape", nombre: "Yape", Ico: Smartphone },
  { id: "plin", nombre: "Plin", Ico: Smartphone },
  { id: "tarjeta", nombre: "Tarjeta", Ico: CreditCard },
];

// Elección del método de pago dentro del carrito.
export default function Pagos({ total, detalle, rubros }) {
  const [metodo, setMetodo] = useState("yape");
  const [copiado, setCopiado] = useState(false);

  const ubicacion = useUbicacion();
  const pedido =
    `Hola OPEN WEB, este es mi pedido:\n${detalle}\nTotal: ${soles(total)}` +
    (ubicacion ? `\nUbicación: ${ubicacion}` : "");

  const copiar = async (numero) => {
    try {
      await navigator.clipboard.writeText(numero);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* si el navegador no permite copiar, el número igual se ve en pantalla */
    }
  };

  // WhatsApp se abre como siempre; si el cliente tiene sesión, el pedido queda además en su cuenta y en el panel.
  const dentro = useSesion();
  const [guardado, setGuardado] = useState(null); // número de pedido, o "error"
  const guardar = (elegido) => () => {
    registrarPedido({ rubros, total, metodo: elegido, ubicacion })
      .then((id) => id && setGuardado(id))
      .catch(() => setGuardado("error"));
  };

  const billetera = PAGOS[metodo];

  return (
    <div className="pagos">
      <p className="pagos-tit">Elige cómo pagar</p>
      <div className="pagos-tabs" role="radiogroup" aria-label="Método de pago">
        {METODOS.map(({ id, nombre, Ico }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={metodo === id}
            className={`pagos-tab pagos-${id}${metodo === id ? " activo" : ""}`}
            onClick={() => setMetodo(id)}
          >
            <Ico size={18} aria-hidden="true" />
            {nombre}
          </button>
        ))}
      </div>

      {(metodo === "yape" || metodo === "plin") && (
        <div className="pagos-panel">
          {billetera.qr && (
            <Image className="pagos-qr" src={billetera.qr} alt={`Código QR de ${metodo}`} width={180} height={180} />
          )}
          <p className="pagos-monto">
            {metodo === "yape" ? "Yapea" : "Plinea"} <b>{soles(total)}</b> al número:
          </p>
          <div className="pagos-numero">
            <span>
              {telefono(billetera.numero)}
              {billetera.titular && <small>{billetera.titular}</small>}
            </span>
            <button type="button" onClick={() => copiar(billetera.numero)} aria-label="Copiar número">
              {copiado ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copiado ? "Copiado" : "Copiar"}
            </button>
          </div>
          <ol className="pagos-pasos">
            <li>Abre tu app de {metodo === "yape" ? "Yape" : "Plin"} y paga el monto exacto.</li>
            <li>Toma una captura del comprobante.</li>
            <li>Envíanosla por WhatsApp con el botón de abajo.</li>
          </ol>
          <a
            className="btn btn-wsp pagos-cta"
            href={wsp(`${pedido}\n\nYa pagué con ${metodo === "yape" ? "Yape" : "Plin"}. Te envío el comprobante.`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={guardar(metodo)}
          >
            Ya pagué: enviar comprobante
          </a>
        </div>
      )}

      {metodo === "tarjeta" && (
        <div className="pagos-panel">
          <p className="pagos-monto">
            Paga <b>{soles(total)}</b> con tarjeta de crédito o débito.
          </p>
          {PAGOS.tarjeta.enlace ? (
            <>
              <p className="pagos-texto">Te llevamos a una página de pago segura de nuestra pasarela.</p>
              <a className="btn pagos-cta" href={PAGOS.tarjeta.enlace} target="_blank" rel="noopener noreferrer" onClick={guardar("tarjeta")}>
                <CreditCard size={18} aria-hidden="true" /> Pagar con tarjeta
              </a>
            </>
          ) : (
            <>
              <p className="pagos-texto">
                Te enviamos por WhatsApp un link de pago seguro para que pagues con tu tarjeta.
              </p>
              <a
                className="btn pagos-cta"
                href={wsp(`${pedido}\n\nQuiero pagar con tarjeta. Por favor, envíenme el link de pago.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={guardar("tarjeta")}
              >
                <CreditCard size={18} aria-hidden="true" /> Pedir link de pago con tarjeta
              </a>
            </>
          )}
          <p className="pagos-seguro">
            <ShieldCheck size={15} aria-hidden="true" /> Nunca te pediremos los datos de tu tarjeta por chat.
          </p>
        </div>
      )}

      <a className="pagos-solo-pedido" href={wsp(pedido)} target="_blank" rel="noopener noreferrer" onClick={guardar("por_definir")}>
        ¿Tienes dudas? Envía tu pedido por WhatsApp sin pagar todavía
      </a>

      {CUENTAS_ACTIVAS && !dentro && (
        <p className="pagos-cuenta">
          <a href="/ingresar" onClick={() => apartarCarrito(rubros)}>Inicia sesión</a> antes de enviar tu pedido y sigue su avance desde tu cuenta.
        </p>
      )}
      <p className="pagos-cuenta" role="status">
        {guardado === "error" && "No pudimos guardar el pedido en tu cuenta. Envíalo por WhatsApp y lo atendemos igual."}
        {guardado && guardado !== "error" && (
          <>
            Tu pedido {numeroPedido(guardado)} quedó registrado. <a href="/cuenta#pedidos">Ver mis pedidos</a>
          </>
        )}
      </p>
    </div>
  );
}
