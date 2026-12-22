import { notFound } from "next/navigation";
import Marco from "../cuentas/Marco";
import { CUENTAS_ACTIVAS } from "../cuentas/supabase";
import Cuenta from "./Cuenta";

export const metadata = {
  title: "Mi cuenta | OPEN WEB",
  alternates: { canonical: "/cuenta" },
  robots: { index: false },
};

export default function PaginaCuenta() {
  if (!CUENTAS_ACTIVAS) notFound();
  return (
    <Marco>
      <div className="acceso">
        <Cuenta />
      </div>
    </Marco>
  );
}
