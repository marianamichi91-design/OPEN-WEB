import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import Carrito from "../Carrito";

export const metadata = { title: "Lúa Moda · Ejemplo de tienda virtual de ropa | OPEN WEB" };

const productos = [
  { id: 1, cat: "Mujer", nombre: "Blusa de lino", detalle: "Lino 100%, color arena", precio: 89, fondo: "linear-gradient(160deg,#efe6dc,#d9c6b3)", figura: "👚", etiqueta: "Nuevo" },
  { id: 2, cat: "Mujer", nombre: "Vestido midi", detalle: "Algodón, estampado floral", precio: 139, antes: 179, fondo: "linear-gradient(160deg,#f3dede,#d9a9a9)", figura: "👗", etiqueta: "-22%" },
  { id: 3, cat: "Hombre", nombre: "Camisa oxford", detalle: "Corte regular, celeste", precio: 99, fondo: "linear-gradient(160deg,#e1e9f3,#a9bfd9)", figura: "👔" },
  { id: 4, cat: "Hombre", nombre: "Polo básico", detalle: "Algodón pima peruano", precio: 49, fondo: "linear-gradient(160deg,#eeeeee,#c9c9c9)", figura: "👕" },
  { id: 5, cat: "Mujer", nombre: "Jean recto", detalle: "Tiro alto, azul clásico", precio: 119, fondo: "linear-gradient(160deg,#dfe6ef,#8fa4bf)", figura: "👖" },
  { id: 6, cat: "Accesorios", nombre: "Bolso tejido", detalle: "Hecho a mano", precio: 75, fondo: "linear-gradient(160deg,#f1e6d3,#cfb48a)", figura: "👜", etiqueta: "Hecho en Perú" },
  { id: 7, cat: "Accesorios", nombre: "Gorro de alpaca", detalle: "Suave y abrigador", precio: 59, fondo: "linear-gradient(160deg,#e9e3ee,#b9a8c9)", figura: "🧢" },
  { id: 8, cat: "Hombre", nombre: "Casaca ligera", detalle: "Impermeable, verde oliva", precio: 169, fondo: "linear-gradient(160deg,#e3e8dc,#a3b08f)", figura: "🧥" },
];

export default function LuaModa() {
  return (
    <Marco tema="t-lua">
      <div className="ej-beneficios">
        <span>Envío gratis desde S/ 150</span>
        <span>Cambios hasta 30 días</span>
        <span>Paga con Yape, Plin o tarjeta</span>
      </div>
      <Cabecera
        marca="LÚA"
        enlaces={[["Mujer", "#tienda"], ["Hombre", "#tienda"], ["Accesorios", "#tienda"], ["Nosotros", "#nosotros"]]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Colección verano 2026</p>
            <h1>Ropa simple, hecha para durar</h1>
            <p className="ej-lead">
              Prendas de algodón pima y lino, diseñadas en Lima. Elige tu talla,
              agrega al carrito y recíbelo en tu casa.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#tienda">Comprar ahora</a>
              <a className="ej-boton borde" href="#nosotros">Conócenos</a>
            </div>
          </div>
          <Arte figuras={["👗","👚","👜"]} />
        </div>
      </section>

      <section className="ej-sec" id="tienda">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Lo más vendido</h2>
            <p>Prueba el carrito: agrega productos y mira cómo se suma tu pedido.</p>
          </div>
          <Carrito
            productos={productos}
            categorias={["Mujer", "Hombre", "Accesorios"]}
            textoBoton="Agregar"
            tallas={["S", "M", "L", "XL"]}
          />
        </div>
      </section>

      <section className="ej-sec alt" id="nosotros">
        <div className="ej-in">
          <ul className="ej-grid">
            <li className="ej-card">
              <h3>Algodón pima</h3>
              <p>Usamos fibras peruanas de la mejor calidad, suaves y resistentes.</p>
            </li>
            <li className="ej-card">
              <h3>Envíos a todo el Perú</h3>
              <p>Lima en 24 a 48 horas y provincias en 3 a 5 días hábiles.</p>
            </li>
            <li className="ej-card">
              <h3>Compra segura</h3>
              <p>Pagos protegidos y atención por WhatsApp antes y después de tu compra.</p>
            </li>
          </ul>
        </div>
      </section>

      <PieEjemplo marca="Lúa Moda" />
    </Marco>
  );
}
