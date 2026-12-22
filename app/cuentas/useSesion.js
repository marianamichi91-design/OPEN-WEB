import { useEffect, useState } from "react";
import { CUENTAS_ACTIVAS, supabase } from "./supabase";

// Dice si el cliente ya inició sesión.
export function useSesion() {
  const [dentro, setDentro] = useState(false);

  useEffect(() => {
    if (!CUENTAS_ACTIVAS) return;
    supabase()
      .then((s) => s.auth.getSession())
      .then(({ data }) => setDentro(Boolean(data.session)))
      .catch(() => {});
  }, []);

  return dentro;
}
