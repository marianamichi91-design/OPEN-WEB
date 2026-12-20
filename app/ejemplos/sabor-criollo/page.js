import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";

export const metadata = { title: "Sabor Criollo · Ejemplo de página web para restaurante | OPEN WEB" };

const carta = {
  Entradas: [
    ["Papa a la huancaína", "Papa amarilla, crema de ají amarillo y aceituna", 18],
    ["Causa limeña", "Rellena de pollo, palta y mayonesa casera", 22],
    ["Anticuchos", "Dos palitos con papa dorada y choclo", 26],
  ],
  Fondos: [
    ["Lomo saltado", "Lomo fino, papas fritas y arroz", 42],
    ["Ají de gallina", "Con arroz, huevo y aceituna", 34],
    ["Arroz con mariscos", "Al estilo de la casa, con salsa criolla", 46],
  ],
  Postres: [
    ["Suspiro a la limeña", "Manjar blanco y merengue al oporto", 16],
    ["Picarones", "Con miel de chancaca", 15],
  ],
};

export default function SaborCriollo() {
  return (
    <Marco tema="t-criollo">
      <Cabecera
        marca="Sabor Criollo"
        enlaces={[["Carta", "#carta"], ["Nosotros", "#nosotros"], ["Ubicación", "#ubicacion"]]}
        boton={["Reservar mesa", "#ubicacion"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Cocina peruana desde 1998</p>
            <h1>El sabor de casa, en cada plato</h1>
            <p className="ej-lead">
              Recetas de la abuela, ingredientes frescos del mercado y la sazón
              que nuestros clientes vuelven a buscar.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#carta">Ver la carta</a>
              <a className="ej-boton borde" href="#ubicacion">Reservar por WhatsApp</a>
            </div>
          </div>
          <Arte figuras={["Soup","ChefHat","Citrus"]} />
        </div>
      </section>

      <section className="ej-sec alt" id="carta">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Nuestra carta</h2>
            <p>Precios en soles. Pregúntanos por el menú del día.</p>
          </div>
          <div className="ej-grid">
            {Object.entries(carta).map(([seccion, platos]) => (
              <div key={seccion}>
                <h3 style={{ fontSize: 24, marginBottom: 6 }}>{seccion}</h3>
                <ul className="ej-precios">
                  {platos.map(([nombre, desc, precio]) => (
                    <li key={nombre}>
                      <span className="ej-plato">
                        {nombre}
                        <small>{desc}</small>
                      </span>
                      <span className="ej-relleno" />
                      <b>S/ {precio}</b>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ej-sec" id="nosotros">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Por qué nos eligen</h2>
          </div>
          <ul className="ej-grid">
            <li className="ej-card">
              <div className="ej-num">25+</div>
              <h3>Años cocinando</h3>
              <p>Una tradición familiar que pasó de generación en generación.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">100%</div>
              <h3>Producto fresco</h3>
              <p>Compramos cada mañana en el mercado del barrio.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">7/7</div>
              <h3>Abierto toda la semana</h3>
              <p>Almuerzos y cenas, también delivery por la zona.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="ej-sec alt" id="ubicacion">
        <div className="ej-in ej-contacto">
          <div>
            <div className="ej-sec-cab">
              <h2>Visítanos</h2>
              <p>Reserva tu mesa con un mensaje y te confirmamos al instante.</p>
            </div>
            <ul className="ej-datos">
              <li><strong>Dirección</strong>Av. Ejemplo 123, Lima</li>
              <li><strong>Horario</strong>Lunes a domingo, 12:00 a 22:00</li>
              <li><strong>Reservas</strong>Por WhatsApp o en el local</li>
            </ul>
            <div className="ej-botones" style={{ marginTop: 28 }}>
              <a className="ej-boton" href="#">Reservar por WhatsApp</a>
            </div>
          </div>
          <div className="ej-mapa" role="img" aria-label="Mapa de ubicación (ilustrativo)">
            <span className="ej-pin" />
          </div>
        </div>
      </section>

      <PieEjemplo marca="Sabor Criollo" />
    </Marco>
  );
}
