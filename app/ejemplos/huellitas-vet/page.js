import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import { Ico } from "../iconos";

export const metadata = { title: "Huellitas Vet · Proyecto demostrativo de página para veterinaria | OPEN WEB" };

const servicios = [
  ["Stethoscope", "Consulta general", "Chequeo completo y plan de cuidado.", "S/ 50"],
  ["Syringe", "Vacunas", "Calendario de vacunación para perros y gatos.", "desde S/ 45"],
  ["Scissors", "Baño y peluquería", "Corte, baño medicado y limpieza de oídos.", "desde S/ 40"],
  ["Heart", "Cirugías", "Esterilización y cirugías con anestesia segura.", "Previa evaluación"],
  ["Bone", "Tienda", "Alimento, juguetes y accesorios.", "Delivery en la zona"],
  ["CalendarCheck", "Emergencias", "Atención prioritaria para casos urgentes.", "Llámanos"],
];

export default function HuellitasVet() {
  return (
    <Marco tema="t-vet">
      <Cabecera
        marca="Huellitas Vet"
        enlaces={[["Servicios", "#servicios"], ["Nosotros", "#nosotros"], ["Citas", "#citas"]]}
        boton={["Pedir cita", "#citas"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Veterinaria</p>
            <h1>Cuidamos a tu mascota como parte de la familia</h1>
            <p className="ej-lead">
              Consultas, vacunas, peluquería y tienda en un solo lugar, con
              veterinarios que aman a los animales tanto como tú.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#citas">Pedir una cita</a>
              <a className="ej-boton borde" href="#servicios">Ver servicios</a>
            </div>
          </div>
          <Arte figuras={["PawPrint", "Dog", "Cat"]} />
        </div>
      </section>

      <section className="ej-sec alt" id="servicios">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Servicios</h2>
            <p>Precios referenciales para mascotas pequeñas y medianas.</p>
          </div>
          <ul className="ej-grid">
            {servicios.map(([icono, t, d, precio]) => (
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
              <div className="ej-num">3</div>
              <h3>Veterinarios</h3>
              <p>Especializados en perros, gatos y animales exóticos.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">7/7</div>
              <h3>Abierto toda la semana</h3>
              <p>También domingos y feriados por la mañana.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">1</div>
              <h3>Historial digital</h3>
              <p>Las vacunas y consultas de tu mascota, siempre a mano.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="citas">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>Pide una cita</h2>
              <p>Cuéntanos de tu mascota y te confirmamos el horario por WhatsApp.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Dirección</strong>Calle Ejemplo 88, Lima</li>
              <li><strong>Horario</strong>Lunes a sábado, 9:00 a 20:00 · Domingo, 9:00 a 13:00</li>
            </ul>
          </div>
          <form className="ej-form ej-card" action="#">
            <label>
              Nombre de tu mascota
              <input type="text" placeholder="Ej.: Toby" />
            </label>
            <label>
              Especie
              <select defaultValue="">
                <option value="" disabled>Elige una opción</option>
                <option>Perro</option>
                <option>Gato</option>
                <option>Otro</option>
              </select>
            </label>
            <label>
              Servicio
              <select defaultValue="">
                <option value="" disabled>Elige un servicio</option>
                {servicios.map(([, t]) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <button type="button" className="ej-boton">Solicitar cita</button>
          </form>
        </div>
      </section>

      <PieEjemplo marca="Huellitas Vet" />
    </Marco>
  );
}
