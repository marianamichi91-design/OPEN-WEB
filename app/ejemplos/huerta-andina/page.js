import { Marco, Cabecera, PieEjemplo, Arte } from "../Partes";
import Carrito from "../Carrito";

export const metadata = { title: "Huerta Andina · Ejemplo de tienda virtual de productos orgánicos | OPEN WEB" };

const productos = [
  { id: 1, cat: "Frutas", nombre: "Manzana delicia", detalle: "1 kg · Valle de Huaral", precio: 6.9, fondo: "linear-gradient(160deg,#fbe9e6,#f1b9ae)", color: "#b3362a", icono: "Apple", etiqueta: "Temporada" },
  { id: 2, cat: "Frutas", nombre: "Mandarina", detalle: "1 kg · Huaral", precio: 5.5, fondo: "linear-gradient(160deg,#fdf0e0,#f6c58a)", color: "#c06a12", icono: "Citrus" },
  { id: 3, cat: "Frutas", nombre: "Plátano de seda", detalle: "Mano de 6 unidades", precio: 4.9, fondo: "linear-gradient(160deg,#fdf7dc,#f1dd84)", color: "#9a7b0e", icono: "Banana" },
  { id: 4, cat: "Frutas", nombre: "Uva red globe", detalle: "1 kg · Ica", precio: 9.9, fondo: "linear-gradient(160deg,#f2e8f5,#d3b4df)", color: "#6c3a86", icono: "Grape" },
  { id: 5, cat: "Verduras", nombre: "Zanahoria", detalle: "1 kg · cultivo sin químicos", precio: 3.9, fondo: "linear-gradient(160deg,#fdeee2,#f5bf93)", color: "#c4561b", icono: "Carrot" },
  { id: 6, cat: "Verduras", nombre: "Mix de lechugas", detalle: "Bolsa de 300 g", precio: 7.5, fondo: "linear-gradient(160deg,#ebf3e2,#bcd9a1)", color: "#3f7d2c", icono: "Salad" },
  { id: 7, cat: "Despensa", nombre: "Quinua blanca", detalle: "500 g · Puno", precio: 12.9, fondo: "linear-gradient(160deg,#f7f1e3,#e1cfa2)", color: "#86692a", icono: "Wheat" },
  { id: 8, cat: "Despensa", nombre: "Café de altura", detalle: "250 g · Cusco, molido", precio: 29, antes: 34, fondo: "linear-gradient(160deg,#efe6df,#cdb3a1)", color: "#5e3a22", icono: "Coffee", etiqueta: "Oferta" },
];

export default function HuertaAndina() {
  return (
    <Marco tema="t-huerta">
      <div className="ej-beneficios">
        <span>Delivery en Lima de martes a sábado</span>
        <span>Directo del productor</span>
      </div>
      <Cabecera
        marca="Huerta Andina"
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
          <Arte figuras={["ShoppingBasket","Carrot","Apple"]} />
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
