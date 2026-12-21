"use client";

import { useState } from "react";
import { CATEGORIAS, WHATSAPP_NUMERO } from "../cotizador/precios";
import { Icono, whatsapp } from "../components/iconos";

const SERVICIOS = ["Página web", "Tienda virtual", "Todavía no lo sé"];

// Formulario "Regístrate con nosotros": arma el mensaje y lo abre en WhatsApp. El sitio no guarda nada.
export default function Registro() {
  const [enlace, setEnlace] = useState("");

  const enviar = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const texto = [
      "Hola OPEN WEB, quiero registrarme:",
      `• Nombre: ${d.nombre.trim()}`,
      `• Celular: ${d.celular.trim()}`,
      d.correo.trim() && `• Correo: ${d.correo.trim()}`,
      d.negocio.trim() && `• Negocio: ${d.negocio.trim()}`,
      `• Rubro: ${d.rubro}`,
      `• Me interesa: ${d.servicio}`,
      d.mensaje.trim() && `• Mensaje: ${d.mensaje.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
    setEnlace(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="form" onSubmit={enviar} onChange={() => enlace && setEnlace("")}>
      <div className="form-grid">
        <label className="campo">
          <span>Nombre y apellido</span>
          <input name="nombre" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
        </label>
        <label className="campo">
          <span>Celular</span>
          <input name="celular" type="tel" autoComplete="tel" required pattern="[0-9+ ]{9,16}" title="Escribe tu número de celular, solo con dígitos" />
        </label>
        <label className="campo">
          <span>Correo <small>(opcional)</small></span>
          <input name="correo" type="email" autoComplete="email" maxLength={100} />
        </label>
        <label className="campo">
          <span>Nombre de tu negocio <small>(opcional)</small></span>
          <input name="negocio" autoComplete="organization" maxLength={80} />
        </label>
        <label className="campo">
          <span>Rubro</span>
          <select name="rubro" required defaultValue="">
            <option value="" disabled>Elige una opción</option>
            {CATEGORIAS.map((c) => (
              <option key={c.nombre}>{c.nombre}</option>
            ))}
            <option>Otro</option>
          </select>
        </label>
        <label className="campo">
          <span>¿Qué necesitas?</span>
          <select name="servicio" defaultValue={SERVICIOS[0]}>
            {SERVICIOS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="campo campo-ancho">
          <span>Cuéntanos de tu negocio <small>(opcional)</small></span>
          <textarea name="mensaje" rows={3} maxLength={600} />
        </label>
      </div>

      <button type="submit" className="btn btn-wsp form-enviar">
        <Icono d={whatsapp} size={20} />
        Registrarme por WhatsApp
      </button>
      <p className="form-nota">
        Se abrirá WhatsApp con tus datos escritos; solo falta que toques enviar. Mira cómo los
        cuidamos en nuestra <a href="/privacidad">política de privacidad</a>.
      </p>
      <p className="form-aviso" role="status">
        {enlace && (
          <>
            ¿No se abrió WhatsApp?{" "}
            <a href={enlace} target="_blank" rel="noopener noreferrer">Ábrelo aquí</a>.
          </>
        )}
      </p>
    </form>
  );
}
