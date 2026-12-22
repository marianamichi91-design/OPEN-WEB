import { Icono, whatsapp } from "../components/iconos";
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
  return (
    <Marco>
      {CUENTAS_ACTIVAS ? (
        <Acceso />
      ) : (
        <div className="form acceso-form">
          <h1>Muy pronto podrás iniciar sesión en Open Web</h1>
          <p>Estamos preparando las cuentas de clientes. Mientras tanto, te atendemos por WhatsApp.</p>
          <a className="btn btn-wsp acceso-btn acceso-wsp" href="https://wa.me/51902549823">
            <Icono d={whatsapp} size={20} />
            Escríbenos por WhatsApp
          </a>
        </div>
      )}
    </Marco>
  );
}
