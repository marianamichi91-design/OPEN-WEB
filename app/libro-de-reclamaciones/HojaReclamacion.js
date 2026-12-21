"use client";

import { useEffect, useRef, useState } from "react";
import { Printer, ArrowLeft } from "lucide-react";
import { EMPRESA } from "../datos-empresa";
import { WHATSAPP_NUMERO } from "../cotizador/precios";
import { Icono, whatsapp } from "../components/iconos";

const PROVEEDOR = [
  ["Proveedor", EMPRESA.nombre],
  ["Razón social", EMPRESA.razonSocial],
  ["RUC", EMPRESA.ruc],
  ["Dirección", EMPRESA.direccion],
].filter(([, v]) => v);

// Código único de la hoja, ej.: OW-20261221-7KQ2M. Sin letras que se confundan (0/O, 1/I).
function nuevoCodigo(fecha) {
  const letras = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const azar = Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => letras[b % 32]).join("");
  const dia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima" }).format(fecha).replaceAll("-", "");
  return `OW-${dia}-${azar}`;
}

function filas(d) {
  return [
    ["1. Consumidor", [
      ["Nombre", d.nombre],
      ["Documento", `${d.tipoDoc} ${d.numDoc}`],
      ["Domicilio", d.domicilio],
      ["Teléfono", d.telefono],
      ["Correo", d.correo],
      ["Padre, madre o apoderado", d.apoderado],
    ]],
    ["2. Bien contratado", [
      ["Tipo", d.bien],
      ["Monto reclamado", d.monto && `S/ ${d.monto}`],
      ["Descripción", d.descripcion],
    ]],
    ["3. Detalle", [
      ["Tipo", d.tipo],
      ["Detalle", d.detalle],
      ["Pedido", d.pedido],
    ]],
  ].map(([t, f]) => [t, f.filter(([, v]) => v)]);
}

export default function HojaReclamacion() {
  const [hoja, setHoja] = useState(null);
  const [editando, setEditando] = useState(true);
  const [menor, setMenor] = useState(false);
  const resumen = useRef(null);

  useEffect(() => {
    if (!editando) resumen.current?.focus();
  }, [editando]);

  const revisar = (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(
      [...new FormData(e.currentTarget)].map(([k, v]) => [k, v.trim()])
    );
    const ahora = new Date();
    setHoja({
      datos,
      codigo: hoja?.codigo ?? nuevoCodigo(ahora),
      fecha: new Intl.DateTimeFormat("es-PE", {
        dateStyle: "long", timeStyle: "short", timeZone: "America/Lima",
      }).format(ahora),
    });
    setEditando(false);
  };

  const texto = hoja && [
    "*LIBRO DE RECLAMACIONES – OPEN WEB*",
    `Código: ${hoja.codigo}`,
    `Fecha: ${hoja.fecha}`,
    ...filas(hoja.datos).flatMap(([t, f]) => ["", `*${t}*`, ...f.map(([k, v]) => `${k}: ${v}`)]),
  ].join("\n");

  return (
    <>
      {/* Se oculta (no se borra) al revisar, para que "Corregir datos" conserve lo escrito. */}
      <div hidden={!editando}>
        <p>
          Completa la hoja, revísala y envíanosla por WhatsApp. Te responderemos en un plazo
          máximo de 15 días hábiles.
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
                <input name="nombre" autoComplete="name" required pattern=".*\S.*" maxLength={100} />
              </label>
              <label className="campo">
                <span>Tipo de documento</span>
                <select name="tipoDoc" defaultValue="DNI">
                  <option>DNI</option>
                  <option>CE</option>
                  <option>Pasaporte</option>
                  <option>RUC</option>
                </select>
              </label>
              <label className="campo">
                <span>Número de documento</span>
                <input name="numDoc" required pattern="[A-Za-z0-9]{6,15}" title="Entre 6 y 15 letras o números, sin espacios" />
              </label>
              <label className="campo campo-ancho">
                <span>Domicilio</span>
                <input name="domicilio" autoComplete="street-address" required pattern=".*\S.*" maxLength={160} />
              </label>
              <label className="campo">
                <span>Teléfono</span>
                <input name="telefono" type="tel" autoComplete="tel" required pattern="[0-9+ ]{6,16}" title="Escribe tu número, solo con dígitos" />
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
                <select name="bien" defaultValue="Servicio">
                  <option>Servicio</option>
                  <option>Producto</option>
                </select>
              </label>
              <label className="campo">
                <span>Monto reclamado en soles <small>(opcional)</small></span>
                <input name="monto" type="number" inputMode="decimal" min="0" step="0.01" />
              </label>
              <label className="campo campo-ancho">
                <span>Descripción</span>
                <input name="descripcion" required pattern=".*\S.*" maxLength={200} placeholder="Ej.: página web para mi restaurante" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>3. Tu reclamo o queja</legend>
            <div className="form-grid">
              <label className="opcion opcion-caja">
                <input type="radio" name="tipo" value="Reclamo" required />
                <span><b>Reclamo</b>No estoy conforme con el producto o servicio.</span>
              </label>
              <label className="opcion opcion-caja">
                <input type="radio" name="tipo" value="Queja" />
                <span><b>Queja</b>No estoy conforme con la atención recibida.</span>
              </label>
              <label className="campo campo-ancho">
                <span>Qué pasó</span>
                <textarea name="detalle" rows={5} required maxLength={1500} />
              </label>
              <label className="campo campo-ancho">
                <span>Qué pides</span>
                <textarea name="pedido" rows={3} required maxLength={600} />
              </label>
            </div>
          </fieldset>

          <button type="submit" className="btn form-enviar">Revisar mi hoja</button>
        </form>
      </div>

      {!editando && hoja && (
        <section className="hoja" aria-labelledby="hoja-tit">
          <h2 id="hoja-tit" ref={resumen} tabIndex={-1}>Hoja de reclamación</h2>
          <p className="hoja-falta">
            <strong>Falta un paso:</strong> envíala por WhatsApp para que la recibamos.
          </p>
          <dl className="hoja-datos">
            <div><dt>Código</dt><dd><strong>{hoja.codigo}</strong></dd></div>
            <div><dt>Fecha</dt><dd>{hoja.fecha}</dd></div>
            {PROVEEDOR.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {filas(hoja.datos).map(([t, f]) => (
            <div key={t}>
              <h3>{t}</h3>
              <dl className="hoja-datos">
                {f.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          ))}
          <div className="hoja-acciones">
            <a
              className="btn btn-wsp"
              href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icono d={whatsapp} size={20} /> Enviar por WhatsApp
            </a>
            <button type="button" className="btn-linea" onClick={() => window.print()}>
              <Printer size={18} aria-hidden="true" /> Imprimir o guardar en PDF
            </button>
            <button type="button" className="btn-linea" onClick={() => setEditando(true)}>
              <ArrowLeft size={18} aria-hidden="true" /> Corregir datos
            </button>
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
