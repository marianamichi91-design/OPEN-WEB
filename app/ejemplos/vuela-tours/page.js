import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";

export const metadata = { title: "Vuela Tours · Ejemplo de página web para agencia de viajes | OPEN WEB" };

const paquetes = [
  {
    destino: "Cusco y Machu Picchu",
    dias: "4 días / 3 noches",
    incluye: "Tren, hotel, guía y entradas",
    precio: "S/ 1,290",
    arte: "linear-gradient(170deg,transparent 55%,#5b7a3a 55%),linear-gradient(200deg,transparent 45%,#7d6a58 45% 60%,transparent 60%),linear-gradient(180deg,#bfe3f2,#7cc3dd)",
  },
  {
    destino: "Paracas e Ica",
    dias: "2 días / 1 noche",
    incluye: "Islas Ballestas, Huacachina y bus",
    precio: "S/ 490",
    arte: "radial-gradient(circle at 75% 30%,#ffd36b 0 10%,transparent 10.5%),linear-gradient(170deg,transparent 55%,#e9c58a 55%),linear-gradient(180deg,#9ad8e8,#2fb3c0)",
  },
  {
    destino: "Arequipa y Colca",
    dias: "3 días / 2 noches",
    incluye: "City tour, cañón y aguas termales",
    precio: "S/ 790",
    arte: "linear-gradient(160deg,transparent 50%,#a0826d 50% 62%,transparent 62%),linear-gradient(200deg,transparent 40%,#e8e1d9 40% 48%,#8b7562 48%),linear-gradient(180deg,#cde7f5,#86bfe0)",
  },
];

export default function VuelaTours() {
  return (
    <Marco tema="t-vuela">
      <Cabecera
        marca="Vuela Tours"
        enlaces={[["Paquetes", "#paquetes"], ["Por qué viajar con nosotros", "#nosotros"], ["Consultas", "#consultas"]]}
        boton={["Cotizar viaje", "#consultas"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Agencia de viajes</p>
            <h1>Descubre el Perú sin preocuparte de nada</h1>
            <p className="ej-lead">
              Paquetes armados con transporte, hotel y guía. Tú solo eliges el
              destino y la fecha.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#paquetes">Ver paquetes</a>
              <a className="ej-boton borde" href="#consultas">Hacer una consulta</a>
            </div>
          </div>
          <Arte figuras={["MountainSnow","Plane","Luggage"]} />
        </div>
      </section>

      <section className="ej-sec" id="paquetes">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Paquetes destacados</h2>
            <p>Precios por persona en habitación doble. Salidas todas las semanas.</p>
          </div>
          <ul className="ej-grid">
            {paquetes.map((p) => (
              <li key={p.destino} className="ej-card" style={{ padding: 16 }}>
                <div className="ej-paquete-arte" style={{ background: p.arte, margin: 0, marginBottom: 16 }} aria-hidden="true" />
                <div style={{ padding: "0 8px 8px" }}>
                  <h3>{p.destino}</h3>
                  <p>{p.incluye}</p>
                  <div className="ej-paquete-meta">
                    <span>
                      <small>{p.dias}</small>
                      <b>{p.precio}</b>
                    </span>
                    <a className="ej-boton chico" href="#consultas">Reservar</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="nosotros">
        <div className="ej-in">
          <ul className="ej-grid cuatro">
            <li className="ej-card">
              <h3>Todo incluido</h3>
              <p>Transporte, alojamiento y guías en un solo precio.</p>
            </li>
            <li className="ej-card">
              <h3>Grupos pequeños</h3>
              <p>Viajes más cómodos y personalizados.</p>
            </li>
            <li className="ej-card">
              <h3>Pago en cuotas</h3>
              <p>Reserva con un adelanto y paga el resto después.</p>
            </li>
            <li className="ej-card">
              <h3>Asistencia 24/7</h3>
              <p>Te acompañamos antes y durante tu viaje.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ej-sec" id="consultas">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>¿A dónde quieres ir?</h2>
              <p>Cuéntanos tu destino y fechas, y te enviamos una cotización.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Oficina</strong>Jr. Ejemplo 321, Lima</li>
              <li><strong>Atención</strong>Lunes a sábado, 9:00 a 19:00</li>
            </ul>
          </div>
          <form className="ej-form ej-card" action="#">
            <label>
              Destino
              <select defaultValue="">
                <option value="" disabled>Elige un destino</option>
                {paquetes.map((p) => (
                  <option key={p.destino}>{p.destino}</option>
                ))}
              </select>
            </label>
            <label>
              Fecha de viaje
              <input type="date" />
            </label>
            <label>
              Número de viajeros
              <input type="number" min={1} defaultValue={2} />
            </label>
            <button type="button" className="ej-boton">Pedir cotización</button>
          </form>
        </div>
      </section>

      <PieEjemplo marca="Vuela Tours" />
    </Marco>
  );
}
