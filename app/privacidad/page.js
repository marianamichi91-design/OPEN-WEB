import LegalLayout from "../components/LegalLayout";
import { CUENTAS_ACTIVAS } from "../cuentas/supabase";

export const metadata = {
  title: "Política de privacidad | OPEN WEB",
  description: "Cómo trata OPEN WEB tus datos personales.",
};

export default function Privacidad() {
  return (
    <LegalLayout titulo="Política de privacidad" actualizado="27 de diciembre de 2026">
      <p>
        En OPEN WEB cuidamos tus datos personales. Esta página explica qué datos recibimos, para
        qué los usamos y qué derechos tienes, de acuerdo con la Ley N.° 29733, Ley de Protección
        de Datos Personales del Perú.
      </p>

      <h2>Quién es responsable</h2>
      <p>
        El responsable del tratamiento de tus datos es OPEN WEB. Puedes contactarnos por
        WhatsApp al 902 549 823.
      </p>

      <h2>Qué datos recibimos</h2>
      <p>
        {CUENTAS_ACTIVAS
          ? "Puedes usar este sitio sin crear una cuenta. En ese caso, los datos que recibimos son los que tú nos das cuando"
          : "Este sitio no tiene cuentas de usuario. Los datos que recibimos son los que tú nos das cuando"}{" "}
        nos escribes por WhatsApp: tu nombre, tu número de teléfono, el contenido de tus
        mensajes y la información que compartas sobre tu negocio.
      </p>
      <p>
        El formulario de registro prepara un mensaje de WhatsApp con lo que escribiste. El sitio no
        guarda esos datos: los recibimos solo si envías el mensaje.
      </p>
      <p>
        En el Libro de Reclamaciones pedimos tu nombre, documento de identidad, domicilio y correo,
        para identificarte y responderte. Al registrar tu hoja la guardamos en Supabase, cuyos
        servidores pueden estar fuera del Perú, y la enviamos por Gmail a nuestro correo y al tuyo.
      </p>

      {CUENTAS_ACTIVAS && (
        <p>
          Si creas una cuenta, guardamos tu nombre, tu correo y los datos técnicos de tus accesos.
          También guardamos los pedidos que envías con tu sesión abierta y, si los completas, tu celular
          y los datos de tu negocio.
          Tu contraseña se guarda cifrada y nosotros no podemos verla. Usamos Supabase para
          administrar las cuentas, y sus servidores pueden estar fuera del Perú. Para eliminar tu
          cuenta, escríbenos por WhatsApp.
        </p>
      )}

      <h2>Para qué los usamos</h2>
      <ul>
        {CUENTAS_ACTIVAS && <li>Crear tu cuenta, permitirte entrar en ella y mostrarte el avance de tus pedidos.</li>}
        <li>Responder tus consultas.</li>
        <li>Preparar cotizaciones de páginas web y tiendas virtuales.</li>
        <li>Desarrollar el proyecto, si decides contratarnos.</li>
        <li>Atender y responder tus reclamos o quejas.</li>
      </ul>
      <p>No usamos tus datos para vender tu información a terceros.</p>

      <h2>Con quién los compartimos</h2>
      <p>
        Solo usamos los servicios necesarios para atenderte, como WhatsApp, que pertenece a
        Meta y tiene su propia política de privacidad, Supabase, para guardar los reclamos{CUENTAS_ACTIVAS && " y las cuentas"}, y Gmail, de Google, para los correos. Podemos compartir datos si una autoridad
        competente lo exige por ley.
      </p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>
        Conservamos tus datos mientras sean necesarios para atender tu consulta o tu proyecto, y
        el tiempo que exija la normativa aplicable.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedirnos acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso.
        Para saber cómo hacerlo, revisa nuestra página de{" "}
        <a href="/datos-personales">datos personales</a>.
      </p>

      <h2>Seguridad</h2>
      <p>
        Aplicamos medidas razonables para proteger tus datos frente a accesos no autorizados,
        pérdida o uso indebido.
      </p>

      <h2>Menores de edad</h2>
      <p>Este sitio no está dirigido a menores de edad.</p>

      <h2>Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política cuando sea necesario. La versión vigente es la que
        aparece aquí, con su fecha de actualización.
      </p>
    </LegalLayout>
  );
}
