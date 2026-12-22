"use client";

import { useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import EnlaceCuenta from "../cuentas/EnlaceCuenta";
import { guardarUbicacion, useUbicacion } from "./ubicacion";

function Lista({ nombre, vacio, opciones, valor, elegir }) {
  return (
    <label>
      {nombre}
      <select required disabled={!opciones} value={valor} onChange={(e) => elegir(e.target.value)}>
        <option value="">{vacio}</option>
        {opciones?.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

// Barra debajo de la cabecera: el cliente indica dónde está su negocio y viaja en su pedido de WhatsApp.
export default function BarraUbicacion() {
  const ubicacion = useUbicacion();
  const [peru, setPeru] = useState(null); // { departamento: { provincia: [distritos] } }
  const [error, setError] = useState(false);
  const [departamento, setDepartamento] = useState("");
  const [provincia, setProvincia] = useState("");
  const [distrito, setDistrito] = useState("");
  const ventana = useRef(null);
  const cerrar = () => ventana.current.close();

  // La lista de distritos se descarga recién al abrir la ventana, para no hacer más lenta la página.
  const abrir = () => {
    ventana.current.showModal();
    if (peru) return;
    setError(false);
    import("./ubigeo.json").then((m) => setPeru(m.default)).catch(() => setError(true));
  };

  const guardar = (e) => {
    e.preventDefault();
    guardarUbicacion([...new Set([distrito, provincia, departamento])].join(", "));
    cerrar();
  };

  const quitar = () => {
    setDepartamento("");
    setProvincia("");
    setDistrito("");
    guardarUbicacion("");
    cerrar();
  };

  return (
    <div className="ubi-barra">
      <div className="contenedor">
        <button type="button" className="ubi-btn" aria-haspopup="dialog" onClick={abrir}>
          <MapPin size={20} aria-hidden="true" />
          <span>{ubicacion || "Ingresa tu ubicación"}</span>
          {ubicacion && <small>Cambiar</small>}
        </button>
        <EnlaceCuenta />
      </div>

      <dialog
        ref={ventana}
        className="ubi-ventana"
        aria-labelledby="ubi-tit"
        onClick={(e) => e.target === ventana.current && cerrar()}
      >
        <form onSubmit={guardar}>
          <div className="ubi-cab">
            <MapPin size={24} aria-hidden="true" />
            <h2 id="ubi-tit">¿Dónde está tu negocio?</h2>
            <button type="button" aria-label="Cerrar" onClick={cerrar}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <Lista
            nombre="Departamento"
            vacio="Selecciona un departamento"
            opciones={peru && Object.keys(peru)}
            valor={departamento}
            elegir={(v) => {
              setDepartamento(v);
              setProvincia("");
              setDistrito("");
            }}
          />
          <Lista
            nombre="Provincia"
            vacio="Selecciona una provincia"
            opciones={peru?.[departamento] && Object.keys(peru[departamento])}
            valor={provincia}
            elegir={(v) => {
              setProvincia(v);
              setDistrito("");
            }}
          />
          <Lista
            nombre="Distrito"
            vacio="Selecciona un distrito"
            opciones={peru?.[departamento]?.[provincia]}
            valor={distrito}
            elegir={setDistrito}
          />
          {error && <p role="alert">No pudimos cargar la lista. Cierra esta ventana y vuelve a abrirla.</p>}
          <p>La incluiremos en tu pedido por WhatsApp. No la guardamos en el sitio.</p>
          <button type="submit" className="btn" disabled={!distrito}>Guardar</button>
          {ubicacion && (
            <button type="button" className="ubi-quitar" onClick={quitar}>Quitar ubicación</button>
          )}
        </form>
      </dialog>
    </div>
  );
}
