"use client";

import { useEffect, useState } from "react";
import CampoClave from "../cuentas/CampoClave";
import { mensajeError, supabase } from "../cuentas/supabase";
import { WHATSAPP_NUMERO } from "../cotizador/precios";

// Llegan aquí quienes inician sesión y quienes abren el enlace del correo (confirmar o recuperar).
export default function Cuenta() {
  const [usuario, setUsuario] = useState(undefined); // undefined: cargando; null: sin sesión
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    supabase()
      .then((s) => s.auth.getUser())
      .then(({ data }) => setUsuario(data.user ?? null))
      .catch(() => setUsuario(null));
  }, []);

  if (usuario === undefined) return <p role="status">Cargando tu cuenta…</p>;

  if (!usuario) {
    return (
      <div className="form acceso-form">
        <h1>Inicia sesión</h1>
        <p>Entra para ver tu cuenta. Si abriste un enlace de tu correo, puede que haya vencido: pide uno nuevo.</p>
        <a className="btn acceso-btn" href="/ingresar">Ir a iniciar sesión</a>
      </div>
    );
  }

  const cambiarClave = async (e) => {
    e.preventDefault();
    const formulario = e.currentTarget;
    const password = new FormData(formulario).get("clave");
    setError("");
    setAviso("");
    try {
      const { auth } = await supabase();
      const { error } = await auth.updateUser({ password });
      if (error) throw error;
      formulario.reset();
      setAviso("Tu contraseña se cambió.");
    } catch (err) {
      setError(mensajeError(err));
    }
  };

  const salir = async () => {
    const { auth } = await supabase();
    await auth.signOut({ scope: "local" });
    window.location.assign("/");
  };

  const nombre = usuario.user_metadata?.nombre;
  const texto = `Hola OPEN WEB, quiero saber cómo va mi página. Mi cuenta es ${usuario.email}`;

  return (
    <div className="form acceso-form">
      <h1>{nombre ? `Hola, ${nombre}` : "Mi cuenta"}</h1>
      <p>{usuario.email}</p>
      <a
        className="btn acceso-btn"
        href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Consultar mi proyecto por WhatsApp
      </a>

      <form className="acceso-clave" onSubmit={cambiarClave}>
        <h2>Cambiar contraseña</h2>
        <CampoClave etiqueta="Contraseña nueva" nueva />
        <button type="submit" className="btn acceso-btn">Guardar contraseña</button>
        <p className="acceso-error" role="alert">{error}</p>
        <p className="acceso-aviso" role="status">{aviso}</p>
      </form>

      <button type="button" className="acceso-enlace" onClick={salir}>Cerrar sesión</button>
    </div>
  );
}
