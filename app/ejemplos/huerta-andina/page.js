import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import Carrito from "../Carrito";

export const metadata = { title: "Huerta Andina · Ejemplo de tienda virtual de productos orgánicos | OPEN WEB" };

const productos = [
  { id: 1, cat: "Frutas", nombre: "Palta fuerte", detalle: "1 kg · Valle de Huaral", precio: 9.9, fondo: "linear-gradient(160deg,#e6f0d6,#9cc06b)", figura: "🥑", etiqueta: "Temporada" },
  { id: 2, cat: "Frutas", nombre: "Mango Kent", detalle: "1 kg · Piura", precio: 7.5, fondo: "linear-gradient(160deg,#fbefd2,#f2b13c)", figura: "🥭" },
  { id: 3, cat: "Verduras", nombre: "Tomate orgánico", detalle: "1 kg · cultivo sin químicos", precio: 6.9, fondo: "linear-gradient(160deg,#fde0d9,#e2533a)", figura: "🍅" },
  { id: 4, cat: "Verduras", nombre: "Brócoli", detalle: "Unidad grande", precio: 4.5, fondo: "linear-gradient(160deg,#e1efd8,#6fa553)", figura: "🥦" },
  { id: 5, cat: "Despensa", nombre: "Quinua blanca", detalle: "500 g · Puno", precio: 12.9, fondo: "linear-gradient(160deg,#f4eddc,#d7c08e)", figura: "🌾" },
  { id: 6, cat: "Despensa", nombre: "Miel de abeja", detalle: "Frasco 350 g", precio: 24, antes: 28, fondo: "linear-gradient(160deg,#fdf0cf,#e9a724)", figura: "🍯", etiqueta: "Oferta" },
  { id: 7, cat: "Verduras", nombre: "Zanahoria", detalle: "1 kg", precio: 3.9, fondo: "linear-gradient(160deg,#fde6d2,#ee8a3a)", figura: "🥕" },
  { id: 8, cat: "Despensa", nombre: "Café de altura", detalle: "250 g · Cusco, molido", precio: 29, fondo: "linear-gradient(160deg,#eadfd6,#8b5e3c)", figura: "☕" },
];

export default function HuertaAndina() {
  return (
    <Marco tema="t-huerta">
      <div className="ej-beneficios">
        <span>Delivery en Lima de martes a sábado</span>
        <span>Directo del productor</span>
      </div>
      <Cabecera
        marca="Huerta Andina 🌱"
        enlaces={[["Productos", "#tienda"], ["Cómo funciona", "#como"]]}
        boton={["Hacer pedido", "#tienda"]}
      />

      <section className="ej-hero">
        <div className="ej-in">
          <div>
            <p className="ej-kicker">Del campo a tu mesa</p>
            <h1>Productos frescos y orgánicos, a tu puerta</h1>
            <p className="ej-lead">
              Frutas, verduras y despensa de pequeños productores del Perú.
              Arma tu canasta en minutos y te la llevamos.
            </p>
            <div className="ej-botones">
              <a className="ej-boton" href="#tienda">Armar mi canasta</a>
            </div>
          </div>
          <Arte figuras={["🧺","🥑","🥕"]} />
        </div>
      </section>

      <section className="ej-sec alt" id="tienda">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Productos de la semana</h2>
            <p>Filtra por categoría y agrega a tu carrito.</p>
          </div>
          <Carrito productos={productos} categorias={["Frutas", "Verduras", "Despensa"]} textoBoton="Agregar" />
        </div>
      </section>

      <section className="ej-sec" id="como">
        <div className="ej-in">
          <div className="ej-sec-cab">
            <h2>Así de fácil</h2>
          </div>
          <ul className="ej-grid">
            <li className="ej-card">
              <div className="ej-num">1</div>
              <h3>Elige tus productos</h3>
              <p>Agrega al carrito lo que necesitas para la semana.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">2</div>
              <h3>Confirma tu pedido</h3>
              <p>Paga en línea o al recibir, como prefieras.</p>
            </li>
            <li className="ej-card">
              <div className="ej-num">3</div>
              <h3>Recibe en casa</h3>
              <p>Te avisamos cuando tu canasta está en camino.</p>
            </li>
          </ul>
        </div>
      </section>

      <PieEjemplo marca="Huerta Andina" />
    </Marco>
  );
}
