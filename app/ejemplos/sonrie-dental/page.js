import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import { Ico } from "../iconos";

export const metadata = { title: "Sonríe Dental · Proyecto demostrativo de página para clínica dental | OPEN WEB" };

const tratamientos = [
  ["Smile", "Limpieza dental", "Profilaxis y destartraje en una sola cita.", "desde S/ 80"],
  ["Sparkles", "Blanqueamiento", "Sonrisa más blanca con tratamiento supervisado.", "desde S/ 450"],
  ["ShieldCheck", "Ortodoncia", "Brackets metálicos, estéticos o alineadores.", "Evaluación gratuita"],
  ["Stethoscope", "Implantes", "Reposición de piezas con planificación digital.", "Previa evaluación"],
  ["Heart", "Odontopediatría", "Atención amable para los más pequeños.", "desde S/ 70"],
  ["CalendarCheck", "Urgencias", "Atención el mismo día para dolor o fracturas.", "Llámanos"],
];

export default function SonrieDental() {
  return (
    <Marco tema="t-dental">
      <Cabecera
        marca="Sonríe Dental"
        enlaces={[["Tratamientos", "#tratamientos"], ["Nosotros", "#nosotros"], ["Citas", "#citas"]]}
        boton={["Reservar cita", "#citas"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Clínica dental</p>
            <h1>Tu sonrisa en manos expertas</h1>
            <p className="ej-lead">
              Odontología general, estética y ortodoncia con tecnología moderna y
              un trato cercano, para toda la familia.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#citas">Reservar mi cita</a>
              <a className="ej-boton borde" href="#tratamientos">Ver tratamientos</a>
            </div>
          </div>
          <Arte figuras={["Smile", "CalendarCheck", "ShieldCheck"]} />
        </div>
      </section>

      <section className="ej-sec alt" id="tratamientos">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Tratamientos</h2>
            <p>Precios referenciales. Te confirmamos el presupuesto después de la evaluación.</p>
          </div>
          <ul className="ej-grid">
            {tratamientos.map(([icono, t, d, precio]) => (
              <li key={t} className="ej-card">
                <span className="ej-ico"><Ico nombre={icono} size={24} /></span>
                <h3>{t}</h3>
                <p>{d}</p>
                <p className="ej-precio-txt">{precio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ej-sec" id="nosotros">
        <div className="ej-in">
          <ul className="ej-grid">
            <li className="ej-card">
              <div className="ej-num">12</div>
              <h3>Años de experiencia</h3>
              <p>Un equipo de especialistas que trabaja en conjunto.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">4</div>
              <h3>Especialidades</h3>
              <p>Estética, ortodoncia, implantes y odontopediatría.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">100%</div>
              <h3>Esterilización</h3>
              <p>Protocolos de bioseguridad en cada atención.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="citas">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>Reserva tu cita</h2>
              <p>Elige el tratamiento y el día. Te confirmamos por WhatsApp.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Dirección</strong>Av. Ejemplo 555, Lima</li>
              <li><strong>Horario</strong>Lunes a sábado, 9:00 a 20:00</li>
            </ul>
          </div>
          <form className="ej-form ej-card" action="#">
            <label>
              Tu nombre
              <input type="text" placeholder="Ej.: Lucía" />
            </label>
            <label>
              Tratamiento
              <select defaultValue="">
                <option value="" disabled>Elige un tratamiento</option>
                {tratamientos.map(([, t]) => (
                  <option key={t}>{t}</option>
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

      <PieEjemplo marca="Sonríe Dental" />
    </Marco>
  );
}
