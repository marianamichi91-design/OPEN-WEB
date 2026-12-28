import { createClient } from "@supabase/supabase-js";
import { CUENTAS_ACTIVAS } from "../../cuentas/supabase";

// Llama una función de la base de datos desde el servidor. Con "token" lo hace a nombre de esa sesión.
export async function llamar(funcion, datos, token) {
  if (!CUENTAS_ACTIVAS) return { error: { code: "sin_configurar" } };
  const s = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    ...(token && { global: { headers: { Authorization: `Bearer ${token}` } } }),
  });
  return s.rpc(funcion, datos).abortSignal(AbortSignal.timeout(10000));
}

export const fallo = (error, status) => Response.json({ error }, { status });
