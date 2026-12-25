import { notFound } from "next/navigation";
import Marco from "../cuentas/Marco";
import { CUENTAS_ACTIVAS } from "../cuentas/supabase";
import Panel from "./Panel";

export const metadata = {
  title: "Panel de pedidos | OPEN WEB",
  alternates: { canonical: "/panel" },
  robots: { index: false },
};

// La página no contiene datos: los pedidos los entrega Supabase solo a la administradora.
export default function PaginaPanel() {
  if (!CUENTAS_ACTIVAS) notFound();
  return (
    <Marco>
      <Panel />
    </Marco>
  );
}
