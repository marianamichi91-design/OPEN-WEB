const WHATSAPP = "https://wa.me/51902549823";

// Franja fija arriba de cada ejemplo: deja claro que es una muestra y lleva de vuelta a OPEN WEB.
export default function BarraEjemplo() {
  return (
    <div className="ej-barra">
      <a href="/#portafolio" className="ej-barra-volver">
        ← Volver a OPEN<b>WEB</b>
      </a>
      <span className="ej-barra-aviso">Proyecto demostrativo · negocio ficticio</span>
      <a href={WHATSAPP} className="ej-barra-cta">
        Quiero una así
      </a>
    </div>
  );
}
