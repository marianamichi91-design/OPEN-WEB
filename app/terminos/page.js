import LegalLayout from "../components/LegalLayout";

export const metadata = {
  title: "Términos y condiciones | OPEN WEB",
  description: "Condiciones de uso del sitio web de OPEN WEB.",
};

export default function Terminos() {
  return (
    <LegalLayout titulo="Términos y condiciones" actualizado="19 de diciembre de 2026">
      <p>
        Estos términos explican las reglas para usar el sitio web de OPEN WEB. Al navegar por
        este sitio aceptas lo que se indica aquí. Si no estás de acuerdo, te pedimos que no lo
        uses.
      </p>

      <h2>Quiénes somos</h2>
      <p>
        OPEN WEB crea páginas web y tiendas virtuales para negocios. Puedes contactarnos por
        WhatsApp al 902 549 823.
      </p>

      <h2>Uso del sitio</h2>
      <p>
        Este sitio presenta nuestros servicios y te permite escribirnos. Debes usarlo de forma
        lícita y sin intentar dañarlo, acceder a partes que no son públicas o afectar su
        funcionamiento.
      </p>

      <h2>Cotizaciones y proyectos</h2>
      <p>
        La información de este sitio es general y no constituye una oferta por sí sola. El
        alcance, el precio, los plazos y las condiciones de cada proyecto se acuerdan
        directamente con cada cliente antes de empezar a trabajar.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        La marca OPEN WEB, el diseño, los textos y las imágenes de este sitio pertenecen a OPEN
        WEB. No puedes copiarlos, reproducirlos ni usarlos con fines comerciales sin nuestra
        autorización.
      </p>

      <h2>Enlaces a otros sitios</h2>
      <p>
        Este sitio enlaza a WhatsApp y a nuestras redes sociales (Facebook, Instagram, TikTok y
        X). Esos servicios son de terceros, tienen sus propias reglas y no los controlamos.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Hacemos un esfuerzo razonable para que la información del sitio sea correcta y para que
        esté disponible, pero no podemos garantizar que no tenga errores ni interrupciones.
      </p>

      <h2>Cambios en estos términos</h2>
      <p>
        Podemos actualizar estos términos cuando sea necesario. La versión vigente es la que
        aparece en esta página, con su fecha de actualización.
      </p>

      <h2>Ley aplicable</h2>
      <p>Estos términos se rigen por las leyes de la República del Perú.</p>

      <h2>Contacto</h2>
      <p>
        Si tienes preguntas sobre estos términos, escríbenos por{" "}
        <a href="https://wa.me/51902549823">WhatsApp al 902 549 823</a>.
      </p>
    </LegalLayout>
  );
}
