import LegalLayout from "../components/LegalLayout";

export const metadata = {
  title: "Datos personales | OPEN WEB",
  description: "Cómo ejercer tus derechos sobre tus datos personales en OPEN WEB.",
};

export default function DatosPersonales() {
  return (
    <LegalLayout titulo="Datos personales" actualizado="19 de diciembre de 2026">
      <p>
        La Ley N.° 29733, Ley de Protección de Datos Personales del Perú, te da control sobre tu
        información. Esta página explica cómo pedirnos lo que necesites sobre tus datos.
      </p>

      <h2>Tus derechos</h2>
      <ul>
        <li>
          <strong>Acceso:</strong> saber qué datos tuyos tenemos y cómo los usamos.
        </li>
        <li>
          <strong>Rectificación:</strong> corregir datos incorrectos o incompletos.
        </li>
        <li>
          <strong>Cancelación:</strong> pedir que eliminemos tus datos.
        </li>
        <li>
          <strong>Oposición:</strong> pedir que dejemos de usar tus datos para una finalidad.
        </li>
      </ul>

      <h2>Cómo hacer tu solicitud</h2>
      <p>
        Escríbenos por <a href="https://wa.me/51902549823">WhatsApp al 902 549 823</a> e indica:
      </p>
      <ul>
        <li>Tu nombre y el número desde el que nos escribiste antes.</li>
        <li>Qué derecho quieres ejercer.</li>
        <li>Qué datos te interesan, si puedes precisarlo.</li>
      </ul>
      <p>
        Podemos pedirte información adicional para confirmar que eres tú. Responderemos dentro
        de los plazos que establece la normativa peruana.
      </p>

      <h2>Si no estás conforme</h2>
      <p>
        Si crees que no atendimos bien tu solicitud, puedes acudir a la Autoridad Nacional de
        Protección de Datos Personales, del Ministerio de Justicia y Derechos Humanos del Perú.
      </p>

      <h2>Más información</h2>
      <p>
        Para saber qué datos recibimos y para qué los usamos, lee nuestra{" "}
        <a href="/privacidad">política de privacidad</a>.
      </p>
    </LegalLayout>
  );
}
