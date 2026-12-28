"use client";

import { useEffect, useRef, useState } from "react";
import { Printer, ArrowLeft } from "lucide-react";
import { WHATSAPP_NUMERO } from "../cotizador/precios";
import { Icono, whatsapp } from "../components/iconos";
import { PROVEEDOR, fechaHoja, filas, textoHoja } from "./reclamos";

export default function HojaReclamacion() {
  const [hoja, setHoja] = useState(null); // lo escrito y, al registrarse, su código y fecha
  const [clave, setClave] = useState("");
  const [editando, setEditando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [menor, setMenor] = useState(false);
  const resumen = useRef(null);
  const codigo = hoja?.codigo;

  useEffect(() => {
    if (!editando) resumen.current?.focus();
  }, [editando, codigo]);

  const revisar = (e) => {
    e.preventDefault();
    setHoja(Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, v.trim()])));
    // Identifica este envío: si se corta la conexión y se reintenta, la hoja no se duplica.
    setClave(crypto.randomUUID());
    setError("");
    setEditando(false);
  };

  const registrar = async () => {
    setEnviando(true);
    setError("");
    try {
      const res = await fetch("/api/reclamos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clave, datos: hoja }),
        signal: AbortSignal.timeout(60000),
      });
      const r = await res.json();
      if (!res.ok) throw new Error(r.error);
      setHoja(r);
    } catch (e) {
      setError(
        e.message === "datos"
          ? "Hay un dato que no es válido. Pulsa «Corregir datos» y revísalo."
          : "No pudimos registrar tu hoja. Vuelve a intentar o envíanosla por WhatsApp."
      );
    }
    setEnviando(false);
  };

  return (
    <>
      {/* Se oculta (no se borra) al revisar, para que "Corregir datos" conserve lo escrito. */}
      <div hidden={!editando}>
        <p>
          Completa la hoja, revísala y regístrala. Te enviaremos una copia a tu correo y te
          responderemos en un plazo máximo de 15 días hábiles.
        </p>
        <dl className="hoja-datos hoja-proveedor">
          {PROVEEDOR.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <form className="form" onSubmit={revisar}>
          <fieldset>
            <legend>1. Tus datos</legend>
            <div className="form-grid">
              <label className="campo campo-ancho">
                <span>Nombres y apellidos</span>
                <input name="nombres" autoComplete="name" required pattern=".*\S.*" maxLength={100} />
              </label>
              <label className="campo">
                <span>Tipo de documento</span>
                <select name="tipo_documento" defaultValue="DNI">
                  <option>DNI</option>
                  <option>CE</option>
                  <option>Pasaporte</option>
                  <option>RUC</option>
                </select>
              </label>
              <label className="campo">
                <span>Número de documento</span>
                <input name="numero_documento" required pattern="[A-Za-z0-9]{6,15}" title="Entre 6 y 15 letras o números, sin espacios" />
              </label>
              <label className="campo campo-ancho">
                <span>Domicilio</span>
                <input name="domicilio" autoComplete="street-address" required pattern=".*\S.*" maxLength={160} />
              </label>
              <label className="campo">
                <span>Teléfono <small>(opcional)</small></span>
                <input name="telefono" type="tel" autoComplete="tel" pattern="[0-9+ ]{6,16}" title="Escribe tu número, solo con dígitos" />
              </label>
              <label className="campo">
                <span>Correo electrónico</span>
                <input name="correo" type="email" autoComplete="email" required maxLength={100} />
              </label>
              <label className="opcion campo-ancho">
                <input type="checkbox" checked={menor} onChange={(e) => setMenor(e.target.checked)} />
                Soy menor de edad
              </label>
              {menor && (
                <label className="campo campo-ancho">
                  <span>Nombre de tu padre, madre o apoderado</span>
                  <input name="apoderado" required pattern=".*\S.*" maxLength={100} />
                </label>
              )}
            </div>
          </fieldset>

          <fieldset>
            <legend>2. Qué contrataste</legend>
            <div className="form-grid">
              <label className="campo">
                <span>Tipo</span>
                <select name="tipo_bien" defaultValue="Servicio">
                  <option>Servicio</option>
                  <option>Producto</option>
                </select>
              </label>
              <label className="campo">
                <span>Monto reclamado en soles <small>(opcional)</small></span>
                <input name="monto_reclamado" type="number" inputMode="decimal" min="0" step="0.01" />
              </label>
              <label className="campo campo-ancho">
                <span>Descripción</span>
                <input name="descripcion_bien" required pattern=".*\S.*" maxLength={200} placeholder="Ej.: página web para mi restaurante" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>3. Tu reclamo o queja</legend>
            <div className="form-grid">
              <label className="opcion opcion-caja">
                <input type="radio" name="tipo_reclamo" value="Reclamo" required />
                <span><b>Reclamo</b>No estoy conforme con el producto o servicio.</span>
              </label>
              <label className="opcion opcion-caja">
                <input type="radio" name="tipo_reclamo" value="Queja" />
                <span><b>Queja</b>No estoy conforme con la atención recibida.</span>
              </label>
              <label className="campo campo-ancho">
                <span>Qué pasó</span>
                <textarea name="detalle_reclamo" rows={5} required maxLength={1500} />
              </label>
              <label className="campo campo-ancho">
                <span>Qué pides</span>
                <textarea name="pedido_consumidor" rows={3} required maxLength={600} />
              </label>
            </div>
          </fieldset>

          <button type="submit" className="btn form-enviar">Revisar mi hoja</button>
        </form>
      </div>

      {!editando && hoja && (
        <section className="hoja" aria-labelledby="hoja-tit">
          <h2 id="hoja-tit" ref={resumen} tabIndex={-1}>Hoja de reclamación</h2>
          {codigo ? (
            <p className="hoja-lista" role="status">
              <strong>Tu hoja quedó registrada con el código {codigo}.</strong>{" "}
              {hoja.copia_cliente
                ? `Enviamos una copia a ${hoja.correo}. Si no la ves, revisa la carpeta de spam.`
                : "No pudimos enviarte la copia por correo: imprímela o guárdala en PDF."}
            </p>
          ) : (
            <p className="hoja-falta">
              <strong>Falta un paso:</strong> revisa tus datos y pulsa «Registrar mi hoja».
            </p>
          )}
          <dl className="hoja-datos">
            {codigo && (
              <>
                <div><dt>Código</dt><dd><strong>{codigo}</strong></dd></div>
                <div><dt>Fecha</dt><dd>{fechaHoja(hoja.created_at)}</dd></div>
              </>
            )}
            {PROVEEDOR.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {filas(hoja).map(([t, f]) => (
            <div key={t}>
              <h3>{t}</h3>
              <dl className="hoja-datos">
                {f.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          ))}
          <p className="hoja-error" role="alert">{error}</p>
          <div className="hoja-acciones">
            {!codigo && (
              <button type="button" className="btn hoja-registrar" onClick={registrar} disabled={enviando}>
                {enviando ? "Registrando…" : "Registrar mi hoja"}
              </button>
            )}
            {(codigo || error) && (
              <a
                className="btn btn-wsp"
                href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(`LIBRO DE RECLAMACIONES – OPEN WEB\n${textoHoja(hoja)}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icono d={whatsapp} size={20} /> {codigo ? "Avisar también por WhatsApp" : "Enviar por WhatsApp"}
              </a>
            )}
            {codigo ? (
              <button type="button" className="btn-linea" onClick={() => window.print()}>
                <Printer size={18} aria-hidden="true" /> Imprimir o guardar en PDF
              </button>
            ) : (
              <button type="button" className="btn-linea" onClick={() => setEditando(true)} disabled={enviando}>
                <ArrowLeft size={18} aria-hidden="true" /> Corregir datos
              </button>
            )}
          </div>
        </section>
      )}

      <ul className="libro-notas">
        <li>
          Presentar un reclamo no impide acudir a otras vías de solución de controversias ni es
          requisito previo para denunciar ante el Indecopi.
        </li>
        <li>
          Debemos responder en un plazo no mayor a quince (15) días hábiles, que es improrrogable.
        </li>
      </ul>
    </>
  );
}
