import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import { Ico } from "../iconos";

export const metadata = { title: "Altura Inmobiliaria · Proyecto demostrativo de página para inmobiliaria | OPEN WEB" };

const inmuebles = [
  { titulo: "Departamento con vista al parque", zona: "Miraflores", precio: "US$ 185,000", m2: 92, dorm: 3, banos: 2, tipo: "Venta", fondo: "linear-gradient(150deg,#d7c4a3,#8b6e47)", icono: "Building2" },
  { titulo: "Casa con jardín y terraza", zona: "La Molina", precio: "US$ 320,000", m2: 210, dorm: 4, banos: 3, tipo: "Venta", fondo: "linear-gradient(150deg,#c9d6c3,#5f7a55)", icono: "House" },
  { titulo: "Departamento amoblado", zona: "San Isidro", precio: "S/ 3,800 al mes", m2: 70, dorm: 2, banos: 2, tipo: "Alquiler", fondo: "linear-gradient(150deg,#c8cfdc,#55627a)", icono: "KeyRound" },
];

export default function AlturaInmobiliaria() {
  return (
    <Marco tema="t-inmo">
      <Cabecera
        marca="ALTURA"
        enlaces={[["Propiedades", "#propiedades"], ["Vender", "#vender"], ["Contacto", "#contacto"]]}
        boton={["Agendar visita", "#contacto"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Inmobiliaria</p>
            <h1>El hogar que buscas, sin complicaciones</h1>
            <p className="ej-lead">
              Compra, venta y alquiler de casas y departamentos en Lima, con
              asesoría legal y acompañamiento de principio a fin.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#propiedades">Ver propiedades</a>
              <a className="ej-boton borde" href="#vender">Quiero vender</a>
            </div>
          </div>
          <Arte figuras={["Building2", "KeyRound", "MapPin"]} />
        </div>
      </section>

      <section className="ej-sec" id="propiedades">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Propiedades destacadas</h2>
            <p>Agenda una visita y te mostramos el inmueble en persona o por videollamada.</p>
          </div>
          <ul className="ej-grid">
            {inmuebles.map((p) => (
              <li key={p.titulo} className="ej-card ej-inmueble">
                <div className="ej-inmueble-img" style={{ background: p.fondo }}>
                  <span className="ej-etiqueta">{p.tipo}</span>
                  <Ico nombre={p.icono} size={64} />
                </div>
                <div className="ej-inmueble-info">
                  <p className="ej-precio-txt">{p.precio}</p>
                  <h3>{p.titulo}</h3>
                  <p className="ej-zona"><Ico nombre="MapPin" size={15} /> {p.zona}</p>
                  <ul className="ej-specs">
                    <li><Ico nombre="Ruler" size={16} /> {p.m2} m²</li>
                    <li><Ico nombre="BedDouble" size={16} /> {p.dorm} dorm.</li>
                    <li><Ico nombre="Bath" size={16} /> {p.banos} baños</li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="vender">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>¿Quieres vender o alquilar?</h2>
            <p>Tasamos tu inmueble, lo publicamos y te acompañamos hasta la firma.</p>
          </div>
          <ul className="ej-grid">
            <li className="ej-card">
              <div className="ej-num">1</div>
              <h3>Tasación</h3>
              <p>Visitamos tu inmueble y te damos un precio de mercado.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">2</div>
              <h3>Publicación</h3>
              <p>Fotos profesionales y difusión en portales y redes.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">3</div>
              <h3>Cierre seguro</h3>
              <p>Revisión legal y acompañamiento en la notaría.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ej-sec" id="contacto">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>Agenda una visita</h2>
              <p>Déjanos tus datos y un asesor te escribe hoy mismo.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Oficina</strong>Av. Ejemplo 1200, Lima</li>
              <li><strong>Atención</strong>Lunes a sábado, 9:00 a 19:00</li>
            </ul>
          </div>
          <form className="ej-form ej-card" action="#">
            <label>
              Nombre
              <input type="text" placeholder="Tu nombre" />
            </label>
            <label>
              ¿Qué buscas?
              <select defaultValue="">
                <option value="" disabled>Elige una opción</option>
                <option>Comprar</option>
                <option>Alquilar</option>
                <option>Vender mi inmueble</option>
              </select>
            </label>
            <label>
              Zona de interés
              <input type="text" placeholder="Ej.: Miraflores" />
            </label>
            <button type="button" className="ej-boton">Quiero que me contacten</button>
          </form>
        </div>
      </section>

      <PieEjemplo marca="Altura Inmobiliaria" />
    </Marco>
  );
}
