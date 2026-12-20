import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";

export const metadata = { title: "Estudio Brillo · Ejemplo de página web para salón de belleza | OPEN WEB" };

const servicios = [
  ["Corte y peinado", "Incluye lavado y secado", "desde S/ 45"],
  ["Coloración completa", "Tinte profesional sin amoníaco", "desde S/ 120"],
  ["Mechas y balayage", "Según largo del cabello", "desde S/ 180"],
  ["Manicure spa", "Exfoliación, hidratación y esmaltado", "S/ 35"],
  ["Pedicure spa", "Con masaje relajante", "S/ 45"],
  ["Maquillaje para eventos", "Incluye pestañas", "S/ 90"],
];

const equipo = [
  ["Carla", "Colorista", "linear-gradient(135deg,#f6c1d4,#c2477a)"],
  ["Diego", "Estilista", "linear-gradient(135deg,#f3d1bd,#c67a54)"],
  ["Rosa", "Manicurista", "linear-gradient(135deg,#e2cdf2,#8f5bbd)"],
];

export default function EstudioBrillo() {
  return (
    <Marco tema="t-brillo">
      <Cabecera
        marca="Estudio Brillo"
        enlaces={[["Servicios", "#servicios"], ["Equipo", "#equipo"], ["Reservas", "#reservas"]]}
        boton={["Reservar cita", "#reservas"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Salón de belleza</p>
            <h1>Tu momento para brillar</h1>
            <p className="ej-lead">
              Cortes, color, uñas y maquillaje en un espacio tranquilo, con
              profesionales que escuchan lo que quieres.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#reservas">Reservar mi cita</a>
              <a className="ej-boton borde" href="#servicios">Ver precios</a>
            </div>
          </div>
          <Arte figuras={["Scissors","Sparkles","Flower2"]} />
        </div>
      </section>

      <section className="ej-sec alt" id="servicios">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Servicios y precios</h2>
            <p>Precios referenciales. Te confirmamos el valor exacto al reservar.</p>
          </div>
          <ul className="ej-grid">
            {servicios.map(([nombre, desc, precio]) => (
              <li key={nombre} className="ej-card">
                <h3>{nombre}</h3>
                <p>{desc}</p>
                <p style={{ marginTop: 14, color: "var(--acento)", fontWeight: 700, fontSize: 18 }}>{precio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ej-sec" id="equipo">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Nuestro equipo</h2>
            <p>Profesionales con años de experiencia y formación constante.</p>
          </div>
          <ul className="ej-grid">
            {equipo.map(([nombre, rol, fondo]) => (
              <li key={nombre} className="ej-card" style={{ textAlign: "center" }}>
                <div
                  aria-hidden="true"
                  style={{ width: 96, height: 96, borderRadius: "50%", background: fondo, margin: "0 auto 16px" }}
                />
                <h3>{nombre}</h3>
                <p>{rol}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="reservas">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>Reserva tu cita</h2>
              <p>Elige el servicio y el día. Te confirmamos por WhatsApp.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Dirección</strong>Calle Ejemplo 456, Lima</li>
              <li><strong>Horario</strong>Martes a domingo, 9:00 a 20:00</li>
            </ul>
          </div>
          <form className="ej-form ej-card" action="#">
            <label>
              Tu nombre
              <input type="text" placeholder="Ej.: María" />
            </label>
            <label>
              Servicio
              <select defaultValue="">
                <option value="" disabled>Elige un servicio</option>
                {servicios.map(([n]) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label>
              Fecha
              <input type="date" />
            </label>
            <button type="button" className="ej-boton">Solicitar cita</button>
          </form>
        </div>
      </section>

      <PieEjemplo marca="Estudio Brillo" />
    </Marco>
  );
}
