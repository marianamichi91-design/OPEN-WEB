import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import Carrito from "../Carrito";

export const metadata = { title: "Lúa Moda · Ejemplo de tienda virtual de ropa | OPEN WEB" };

const TALLAS = ["S", "M", "L", "XL"];

const productos = [
  { id: 1, cat: "Ropa", nombre: "Camisa de lino", detalle: "Lino 100%, color arena", precio: 99, fondo: "linear-gradient(160deg,#f3ede6,#e2d3c3)", color: "#7a5c43", icono: "Shirt", tallas: TALLAS, etiqueta: "Nuevo" },
  { id: 2, cat: "Accesorios", nombre: "Bolso de cuero", detalle: "Cuero genuino, hecho a mano", precio: 189, antes: 229, fondo: "linear-gradient(160deg,#f1e7dc,#d8bfa3)", color: "#6b4529", icono: "ShoppingBag", etiqueta: "-17%" },
  { id: 3, cat: "Ropa", nombre: "Polo pima", detalle: "Algodón pima peruano, blanco", precio: 49, fondo: "linear-gradient(160deg,#f5f5f4,#dcdcda)", color: "#3d3d3b", icono: "Shirt", tallas: TALLAS },
  { id: 4, cat: "Calzado", nombre: "Zapatillas urbanas", detalle: "Suela de caucho natural", precio: 219, fondo: "linear-gradient(160deg,#e9edf1,#c3ccd6)", color: "#36475a", icono: "Footprints", tallas: ["38", "39", "40", "41"] },
  { id: 5, cat: "Accesorios", nombre: "Reloj minimalista", detalle: "Correa de cuero, acero", precio: 159, fondo: "linear-gradient(160deg,#efece8,#d1c8bd)", color: "#4a3f35", icono: "Watch" },
  { id: 6, cat: "Accesorios", nombre: "Lentes de sol", detalle: "Protección UV400", precio: 89, fondo: "linear-gradient(160deg,#ecebf0,#c9c6d4)", color: "#3e3a52", icono: "Glasses", etiqueta: "Más vendido" },
  { id: 7, cat: "Accesorios", nombre: "Collar de plata", detalle: "Plata 950, hecho en Perú", precio: 129, fondo: "linear-gradient(160deg,#f0f2f3,#cfd6da)", color: "#4c5a63", icono: "Gem" },
  { id: 8, cat: "Accesorios", nombre: "Mochila de lona", detalle: "Resistente al agua", precio: 139, fondo: "linear-gradient(160deg,#eceee6,#c6ccb5)", color: "#4a5536", icono: "Backpack" },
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
        enlaces={[["Ropa", "#tienda"], ["Accesorios", "#tienda"], ["Calzado", "#tienda"], ["Nosotros", "#nosotros"]]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Colección verano 2026</p>
            <h1>Ropa simple, hecha para durar</h1>
            <p className="ej-lead">
              Ropa y accesorios de algodón pima, lino y cuero, diseñados en
              Lima. Elige tu talla, agrégalo al carrito y recíbelo en casa.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#tienda">Comprar ahora</a>
              <a className="ej-boton borde" href="#nosotros">Conócenos</a>
            </div>
          </div>
          <Arte figuras={["ShoppingBag","Shirt","Tag"]} />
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
            categorias={["Ropa", "Accesorios", "Calzado"]}
            textoBoton="Agregar"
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
