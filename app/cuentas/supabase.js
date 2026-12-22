// Cuentas de clientes con Supabase. Se activan al poner estas dos variables en Vercel
// (Settings → Environment Variables) y volver a publicar. Sin ellas, el formulario de /ingresar
// se ve, pero al enviarlo avisa que las cuentas aún no están activas y no envía ningún dato.
// La clave debe ser la pública ("publishable" o "anon"); nunca la "secret" ni la "service_role".
const URL_SUPABASE = process.env.NEXT_PUBLIC_SUPABASE_URL;
const CLAVE_PUBLICA = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const CUENTAS_ACTIVAS = Boolean(URL_SUPABASE && CLAVE_PUBLICA);

let cliente;

// La librería se descarga recién cuando hace falta, para no hacer más lenta la página.
export function supabase() {
  cliente ??= import("@supabase/supabase-js").then(({ createClient }) => createClient(URL_SUPABASE, CLAVE_PUBLICA));
  return cliente;
}

// Mensajes de Supabase en español y sin detalles técnicos.
export function mensajeError(error) {
  switch (error?.code) {
    case "invalid_credentials":
      return "El correo o la contraseña no son correctos.";
    case "email_not_confirmed":
      return "Falta confirmar tu correo. Abre el enlace que te enviamos y vuelve a intentar.";
    case "weak_password":
      return "Usa una contraseña más segura: más larga y con letras y números.";
    case "same_password":
      return "La contraseña nueva debe ser distinta de la anterior.";
    case "over_email_send_rate_limit":
    case "over_request_rate_limit":
      return "Hiciste varios intentos seguidos. Espera unos minutos y vuelve a probar.";
    default:
      return "No pudimos completar la solicitud. Revisa tu conexión y vuelve a intentar.";
  }
}
