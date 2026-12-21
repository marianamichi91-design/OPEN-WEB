"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";

// Carrito de la cabecera: muestra cuántos rubros hay y lleva al carrito al tocarlo.
export default function BotonCarrito() {
  const [cantidad, setCantidad] = useState(0);

  useEffect(() => {
    const alCambiar = (e) => setCantidad(e.detail);
    window.addEventListener("openweb:carrito", alCambiar);
    return () => window.removeEventListener("openweb:carrito", alCambiar);
  }, []);

  return (
    <a
      className="carrito-cab"
      href="#carrito"
      aria-label={cantidad ? `Ver carrito, ${cantidad} ${cantidad === 1 ? "rubro" : "rubros"}` : "Ver carrito, vacío"}
      onClick={(e) => {
        const carrito = document.getElementById("carrito");
        if (!carrito) return;
        e.preventDefault();
        carrito.scrollIntoView({ behavior: "instant", block: "start" });
        carrito.focus({ preventScroll: true });
        window.dispatchEvent(new Event("openweb:ver-carrito"));
      }}
    >
      <ShoppingCart size={22} aria-hidden="true" />
      {cantidad > 0 && <span className="carrito-cab-num">{cantidad}</span>}
    </a>
  );
}
