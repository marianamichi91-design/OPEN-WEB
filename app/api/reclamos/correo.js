// Correos del Libro de Reclamaciones. Salen del Gmail de OPEN WEB con una "contraseña de aplicación",
// que va en Vercel como GMAIL_CLAVE_APP (nunca en el código).
import nodemailer from "nodemailer";
import { EMPRESA } from "../../datos-empresa";
import { PROVEEDOR, fechaHoja, filas, limite, textoHoja } from "../../libro-de-reclamaciones/reclamos";

const html = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const tabla = (f) =>
  `<table style="width:100%;border-collapse:collapse">${f
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;width:150px;vertical-align:top;color:#5d5674">${html(k)}</td><td style="padding:6px 0;white-space:pre-wrap;word-break:break-word">${html(v)}</td></tr>`)
    .join("")}</table>`;

const cuerpo = (titulo, parrafos, r) => `<div style="font:16px/1.5 Arial,sans-serif;color:#1a1330;max-width:620px">
<h1 style="font-size:22px">${html(titulo)}</h1>
${parrafos.map((p) => `<p style="white-space:pre-wrap">${html(p)}</p>`).join("")}
${tabla([["Código", r.codigo], ["Fecha", fechaHoja(r.created_at)], ...PROVEEDOR])}
${filas(r).map(([t, f]) => `<h2 style="font-size:17px;margin:22px 0 6px">${html(t)}</h2>${tabla(f)}`).join("")}
</div>`;

function mensaje({ para, copia, responderA, asunto, titulo, parrafos, r }) {
  return {
    from: { name: EMPRESA.nombre, address: EMPRESA.correo },
    to: { name: "", address: para },
    ...(copia && { bcc: copia }),
    replyTo: { name: "", address: responderA },
    subject: asunto,
    text: [titulo, ...parrafos, textoHoja(r), PROVEEDOR.map(([k, v]) => `${k}: ${v}`).join("\n")].join("\n\n"),
    html: cuerpo(titulo, parrafos, r),
  };
}

export const avisoTitular = (r) =>
  mensaje({
    para: EMPRESA.correo,
    responderA: r.correo,
    asunto: `${r.tipo_reclamo} nuevo en el libro: ${r.codigo}`.replace("Queja nuevo", "Queja nueva"),
    titulo: `${r.tipo_reclamo} ${r.codigo}`,
    parrafos: [`Responde a más tardar el ${limite(r.created_at)}. Hazlo desde tu panel para que quede registrado.`],
    r,
  });

export const copiaCliente = (r) =>
  mensaje({
    para: r.correo,
    responderA: EMPRESA.correo,
    asunto: `Copia de tu hoja de reclamación ${r.codigo}`,
    titulo: "Recibimos tu hoja de reclamación",
    parrafos: ["Esta es tu copia. Te responderemos a este correo en un plazo máximo de 15 días hábiles."],
    r,
  });

export const respuestaCliente = (r) =>
  mensaje({
    para: r.correo,
    copia: EMPRESA.correo,
    responderA: EMPRESA.correo,
    asunto: `Respuesta a tu hoja de reclamación ${r.codigo}`,
    titulo: `Respuesta a tu hoja ${r.codigo}`,
    parrafos: [
      r.nueva.texto,
      ...(r.nueva.acciones ? [`Acciones u observaciones del proveedor:\n${r.nueva.acciones}`] : []),
      "Abajo está la hoja que presentaste.",
    ],
    r,
  });

let transporte;

// Devuelve el identificador del mensaje si Gmail lo aceptó, o null. Nunca interrumpe: la hoja ya está guardada.
export async function enviar(m) {
  const clave = process.env.GMAIL_CLAVE_APP?.replace(/\s/g, "");
  if (!clave) {
    console.error("Reclamos: falta GMAIL_CLAVE_APP, no se envió el correo.");
    return null;
  }
  try {
    transporte ??= nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: EMPRESA.correo, pass: clave },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    return (await transporte.sendMail(m)).messageId;
  } catch (e) {
    console.error("Reclamos: no salió el correo.", e.code, e.responseCode);
    return null;
  }
}
