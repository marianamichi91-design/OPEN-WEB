"use client";

import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import { CUENTAS_ACTIVAS, supabase } from "./supabase";

// "Inicia sesión" o "Mi cuenta", según si el cliente ya entró.
export default function EnlaceCuenta() {
  const [dentro, setDentro] = useState(false);

  useEffect(() => {
    if (!CUENTAS_ACTIVAS) return;
    supabase()
      .then((s) => s.auth.getSession())
      .then(({ data }) => setDentro(Boolean(data.session)))
      .catch(() => {});
  }, []);

  if (!CUENTAS_ACTIVAS) return null;

  return (
    <a className="cuenta-enlace" href={dentro ? "/cuenta" : "/ingresar"}>
      <UserRound size={19} aria-hidden="true" />
      {dentro ? "Mi cuenta" : "Inicia sesión"}
    </a>
  );
}
