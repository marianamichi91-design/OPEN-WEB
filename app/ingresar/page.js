import { notFound } from "next/navigation";
import Marco from "../cuentas/Marco";
import { CUENTAS_ACTIVAS } from "../cuentas/supabase";
import Acceso from "./Acceso";

export const metadata = {
  title: "Inicia sesión | OPEN WEB",
  description: "Entra a tu cuenta de OPEN WEB.",
  alternates: { canonical: "/ingresar" },
  robots: { index: false },
};

export default function Ingresar() {
  if (!CUENTAS_ACTIVAS) notFound();
  return (
    <Marco>
      <Acceso />
    </Marco>
  );
}
