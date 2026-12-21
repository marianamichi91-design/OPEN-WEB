import LegalLayout from "../components/LegalLayout";

export const metadata = {
  title: "Política de privacidad | OPEN WEB",
  description: "Cómo trata OPEN WEB tus datos personales.",
};

export default function Privacidad() {
  return (
    <LegalLayout titulo="Política de privacidad" actualizado="21 de diciembre de 2026">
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
        Este sitio no tiene cuentas de usuario. Los datos que recibimos son los que tú nos das
        cuando nos escribes por WhatsApp: tu nombre, tu número de teléfono, el contenido de tus
        mensajes y la información que compartas sobre tu negocio.
      </p>
      <p>
        Los formularios de registro y del Libro de Reclamaciones preparan un mensaje de WhatsApp
        con lo que escribiste. El sitio no guarda esos datos: los recibimos solo si envías el
        mensaje. En el Libro de Reclamaciones pedimos además tu documento de identidad, domicilio
        y correo, para identificarte y responderte.
      </p>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>Responder tus consultas.</li>
        <li>Preparar cotizaciones de páginas web y tiendas virtuales.</li>
        <li>Desarrollar el proyecto, si decides contratarnos.</li>
        <li>Atender y responder tus reclamos o quejas.</li>
      </ul>
      <p>No usamos tus datos para vender tu información a terceros.</p>

      <h2>Con quién los compartimos</h2>
      <p>
        Solo usamos los servicios necesarios para atenderte, como WhatsApp, que pertenece a
        Meta y tiene su propia política de privacidad. Podemos compartir datos si una autoridad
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
