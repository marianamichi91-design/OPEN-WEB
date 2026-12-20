import { Marco, Cabecera, PieEjemplo } from "../Partes";

export const metadata = { title: "Rivera & Asociados · Ejemplo de página corporativa | OPEN WEB" };

const servicios = [
  ["Contabilidad mensual", "Registro de compras y ventas, libros electrónicos y estados financieros."],
  ["Declaraciones de impuestos", "Declaraciones mensuales y anuales, a tiempo y sin multas."],
  ["Planillas", "Cálculo de sueldos, beneficios sociales y boletas de pago."],
  ["Constitución de empresas", "Te acompañamos desde la idea hasta el inicio de operaciones."],
];

export default function RiveraAsociados() {
  return (
    <Marco tema="t-rivera">
      <Cabecera
        marca="Rivera & Asociados"
        enlaces={[["Servicios", "#servicios"], ["Nosotros", "#nosotros"], ["Contacto", "#contacto"]]}
        boton={["Agendar reunión", "#contacto"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Estudio contable</p>
            <h1>Tus cuentas en orden, tu negocio tranquilo</h1>
            <p className="ej-lead">
              Llevamos la contabilidad, los impuestos y las planillas de tu
              empresa para que tú te enfoques en crecer.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#contacto" style={{ background: "white", color: "#0f1f36" }}>
                Solicitar asesoría
              </a>
              <a className="ej-boton borde" href="#servicios">Nuestros servicios</a>
            </div>
          </div>
          <div className="ej-arte" aria-hidden="true" />
        </div>
      </section>

      <section className="ej-sec" id="servicios">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Servicios</h2>
            <p>Soluciones para emprendedores, pymes y profesionales independientes.</p>
          </div>
          <ul className="ej-grid dos">
            {servicios.map(([t, d]) => (
              <li key={t} className="ej-card">
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="nosotros">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Experiencia que da confianza</h2>
          </div>
          <ul className="ej-grid">
            <li className="ej-card">
              <div className="ej-num">15</div>
              <h3>Años de trayectoria</h3>
              <p>Acompañando a empresas de distintos rubros.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">200+</div>
              <h3>Empresas atendidas</h3>
              <p>De emprendimientos a medianas empresas.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">24 h</div>
              <h3>Tiempo de respuesta</h3>
              <p>Respondemos tus consultas en un día hábil.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ej-sec" id="contacto">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>Conversemos</h2>
              <p>Cuéntanos sobre tu empresa y te enviamos una propuesta.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Oficina</strong>Av. Ejemplo 789, oficina 501, Lima</li>
              <li><strong>Atención</strong>Lunes a viernes, 9:00 a 18:00</li>
            </ul>
          </div>
          <form className="ej-form ej-card" action="#">
            <label>
              Nombre y empresa
              <input type="text" placeholder="Ej.: Ana Torres, Comercial Sur" />
            </label>
            <label>
              Correo
              <input type="email" placeholder="tucorreo@empresa.com" />
            </label>
            <label>
              ¿En qué te ayudamos?
              <textarea rows={4} placeholder="Escribe tu consulta" />
            </label>
            <button type="button" className="ej-boton">Enviar consulta</button>
          </form>
        </div>
      </section>

      <PieEjemplo marca="Rivera & Asociados" />
    </Marco>
  );
}
