// Lo que comparten el formulario del libro, los correos y los paneles.
// Los nombres de los datos son los de la tabla "reclamos" (supabase/reclamos.sql).
import { EMPRESA } from "../datos-empresa";

export const PROVEEDOR = [
  ["Proveedor", EMPRESA.nombre],
  ["Titular", EMPRESA.titularCompleto],
  ["RUC", EMPRESA.ruc],
  ["Dirección", EMPRESA.direccion],
].filter(([, v]) => v);

// Lo que se puede leer desde los paneles (la "clave" no se entrega).
export const COLUMNAS =
  "id, codigo, nombre, tipo_doc, num_doc, domicilio, telefono, correo, apoderado, bien, monto, descripcion, tipo, detalle, pedido, creado, aviso_titular, copia_cliente, respondido, reclamo_respuestas(*)";

export const fechaHoja = (iso) =>
  new Intl.DateTimeFormat("es-PE", { dateStyle: "long", timeStyle: "short", timeZone: "America/Lima" }).format(new Date(iso));

export function filas(d) {
  return [
    ["1. Consumidor", [
      ["Nombre", d.nombre],
      ["Documento", `${d.tipo_doc} ${d.num_doc}`],
      ["Domicilio", d.domicilio],
      ["Teléfono", d.telefono],
      ["Correo", d.correo],
      ["Padre, madre o apoderado", d.apoderado],
    ]],
    ["2. Bien contratado", [
      ["Tipo", d.bien],
      ["Monto reclamado", d.monto && `S/ ${Number(d.monto).toFixed(2)}`],
      ["Descripción", d.descripcion],
    ]],
    ["3. Detalle", [
      ["Tipo", d.tipo],
      ["Detalle", d.detalle],
      ["Pedido", d.pedido],
    ]],
    // La respuesta va aparte: en la hoja recién presentada este espacio dice que está pendiente.
    ["4. Acciones u observaciones del proveedor", [
      ["Respuesta", d.respondido ? `Respondida el ${fechaHoja(d.respondido)}` : "Pendiente"],
    ]],
  ].map(([t, f]) => [t, f.filter(([, v]) => v)]);
}

export const textoHoja = (d) =>
  [
    ...(d.codigo ? [`Código: ${d.codigo}`, `Fecha: ${fechaHoja(d.creado)}`] : []),
    ...filas(d).flatMap(([t, f]) => ["", t, ...f.map(([k, v]) => `${k}: ${v}`)]),
  ].join("\n");

// Último día para responder: 15 días de lunes a viernes desde el día siguiente. No descuenta
// feriados, así que con feriados de por medio la fecha legal es algo posterior a esta.
export function limite(iso) {
  const dia = new Date(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima" }).format(new Date(iso)) + "T00:00:00Z");
  for (let n = 0; n < 15; ) {
    dia.setUTCDate(dia.getUTCDate() + 1);
    if (dia.getUTCDay() % 6) n++;
  }
  return new Intl.DateTimeFormat("es-PE", { dateStyle: "long", timeZone: "UTC" }).format(dia);
}
