import LegalLayout from "../components/LegalLayout";
import { CUENTAS_ACTIVAS } from "../cuentas/supabase";

export const metadata = {
  title: "Política de cookies | OPEN WEB",
  description: "Cómo usa cookies el sitio web de OPEN WEB.",
};

export default function Cookies() {
  return (
    <LegalLayout titulo="Política de cookies" actualizado={CUENTAS_ACTIVAS ? "25 de diciembre de 2026" : "19 de diciembre de 2026"}>
      <p>
        Las cookies son pequeños archivos que algunos sitios guardan en tu navegador para
        recordar información. Aquí te explicamos qué pasa con ellas en el sitio de OPEN WEB.
      </p>

      <h2>Lo que hace este sitio</h2>
      <p>
        Este sitio no usa cookies de analítica, de publicidad ni de seguimiento. No te pedimos
        aceptar cookies porque no las usamos para esos fines.
      </p>

      {CUENTAS_ACTIVAS && (
        <p>
          Si inicias sesión, tu navegador guarda los datos necesarios para mantenerla abierta. Se
          borran cuando cierras sesión. Si vas a iniciar sesión desde el carrito, también guarda los
          rubros que elegiste hasta que vuelves.
        </p>
      )}

      <h2>Datos técnicos de acceso</h2>
      <p>
        El servicio que aloja el sitio puede registrar datos técnicos de cada visita, como la
        dirección IP o el tipo de navegador. Se usan para que el sitio funcione y se mantenga
        seguro, no para crear un perfil tuyo.
      </p>

      <h2>Cookies de otros sitios</h2>
      <p>
        Cuando haces clic en WhatsApp o en nuestras redes sociales (Facebook, Instagram, TikTok
        y X) sales de este sitio. Esos servicios pueden usar sus propias cookies, que se rigen
        por sus políticas.
      </p>

      <h2>Cómo controlar las cookies</h2>
      <p>
        Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Si más
        adelante agregamos herramientas que usen cookies, actualizaremos esta página y te
        pediremos tu consentimiento cuando corresponda.
      </p>

      <h2>Contacto</h2>
      <p>
        Si tienes dudas, escríbenos por{" "}
        <a href="https://wa.me/51902549823">WhatsApp al 902 549 823</a>.
      </p>
    </LegalLayout>
  );
}
