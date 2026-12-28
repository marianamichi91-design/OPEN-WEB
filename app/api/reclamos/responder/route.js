import { enviar, respuestaCliente } from "../correo";
import { fallo, llamar } from "../base";

export const maxDuration = 60;

// La base de datos comprueba que la sesión sea de la administradora.
export async function POST(req) {
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
  const { id, respuesta, acciones } = (await req.json().catch(() => null)) ?? {};
  if (!token) return fallo("sesion", 401);
  if (!Number.isInteger(id) || typeof respuesta !== "string" || !respuesta.trim()) return fallo("datos", 400);

  const { data: r, error } = await llamar("responder_reclamacion", { p_id: id, p_texto: respuesta, p_acciones: typeof acciones === "string" ? acciones : "" }, token);
  if (error) return fallo("servidor", error.code === "42501" ? 403 : 503);
  const correo = await enviar(respuestaCliente(r));
  if (correo) {
    const { error } = await llamar("anotar_respuesta_enviada", { p_id: r.nueva.id, p_id_correo: correo }, token);
    if (error) console.error("Reclamos: no se anotó la respuesta enviada.", error.code);
  }
  return Response.json({ enviado: Boolean(correo) });
}
