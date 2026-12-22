import Marco from "../cuentas/Marco";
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
      <div className="acceso">
        <Acceso />
      </div>
    </Marco>
  );
}
