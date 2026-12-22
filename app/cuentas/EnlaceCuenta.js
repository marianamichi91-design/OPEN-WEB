"use client";

import { UserRound } from "lucide-react";
import { useSesion } from "./useSesion";

// Enlace de la cabecera, junto al carrito: "Inicia sesión" o "Mi cuenta", según si el cliente ya entró.
export default function EnlaceCuenta() {
  const dentro = useSesion();

  return (
    <a className="cuenta-enlace" href={dentro ? "/cuenta" : "/ingresar"}>
      <UserRound size={22} aria-hidden="true" />
      <span>{dentro ? "Mi cuenta" : "Inicia sesión"}</span>
    </a>
  );
}
