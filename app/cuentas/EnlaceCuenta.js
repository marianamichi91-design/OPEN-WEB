"use client";

import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import { CUENTAS_ACTIVAS, supabase } from "./supabase";

// Enlace de la cabecera, junto al carrito: "Inicia sesión" o "Mi cuenta", según si el cliente ya entró.
export default function EnlaceCuenta() {
  const [dentro, setDentro] = useState(false);

  useEffect(() => {
    if (!CUENTAS_ACTIVAS) return;
    supabase()
      .then((s) => s.auth.getSession())
      .then(({ data }) => setDentro(Boolean(data.session)))
      .catch(() => {});
  }, []);

  return (
    <a className="cuenta-enlace" href={dentro ? "/cuenta" : "/ingresar"}>
      <UserRound size={22} aria-hidden="true" />
      <span>{dentro ? "Mi cuenta" : "Inicia sesión"}</span>
    </a>
  );
}
