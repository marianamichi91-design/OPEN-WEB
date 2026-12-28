import { avisoTitular, copiaCliente, enviar } from "./correo";
import { fallo, llamar } from "./base";

export const maxDuration = 60;

// Registra la hoja, avisa a OPEN WEB y manda la copia al cliente.
export async function POST(req) {
  const { clave, datos } = (await req.json().catch(() => null)) ?? {};
  if (typeof clave !== "string" || !datos || typeof datos !== "object") return fallo("datos", 400);

  const { data: r, error } = await llamar("crear_reclamacion", { p_clave: clave, p: datos });
  if (error) {
    if (error.code === "P0429") return fallo("limite", 429);
    // 22xxx y 23xxx: algún dato no cumple lo que pide la tabla.
    if (/^2[23]/.test(error.code ?? "")) return fallo("datos", 400);
    console.error("Reclamos: no se registró la hoja.", error.code);
    return fallo("servidor", 503);
  }

  // Si es un reintento, solo sale lo que faltó.
  const [titular, cliente] = await Promise.all([
    r.aviso_titular || enviar(avisoTitular(r)).then(Boolean),
    r.copia_cliente || enviar(copiaCliente(r)).then(Boolean),
  ]);
  if (titular !== r.aviso_titular || cliente !== r.copia_cliente) {
    const { error } = await llamar("anotar_correos_reclamacion", { p_clave: clave, p_titular: titular, p_cliente: cliente });
    if (error) console.error("Reclamos: no se anotó el envío.", error.code);
  }

  const { clave: _, ...hoja } = r;
  return Response.json({ ...hoja, aviso_titular: titular, copia_cliente: cliente });
}
