"use client";

import { useState } from "react";
import CampoClave from "../cuentas/CampoClave";
import { CUENTAS_ACTIVAS, mensajeError, supabase } from "../cuentas/supabase";
import { hayCarritoApartado, llamar } from "../cuentas/pedidos";

const TEXTOS = {
  entrar: { titulo: "Inicia sesión en Open Web", boton: "Ingresar" },
  crear: { titulo: "Crea tu cuenta Open Web", boton: "Crear cuenta" },
  recuperar: { titulo: "Recupera tu contraseña", boton: "Enviar enlace" },
};

// Tras entrar: el carrito que dejó pendiente, el panel (administradora) o su cuenta.
async function continuar() {
  if (hayCarritoApartado()) return window.location.assign("/#carrito");
  const admin = await llamar("es_admin").catch(() => false);
  window.location.assign(admin ? "/panel" : "/cuenta");
}

export default function Acceso() {
  const [modo, setModo] = useState("entrar");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const cambiar = (nuevo) => {
    setModo(nuevo);
    setError("");
    setAviso("");
  };

  const enviar = async (e) => {
    e.preventDefault();
    // Mientras no estén las claves de Supabase, no se envía ni se guarda nada.
    if (!CUENTAS_ACTIVAS) {
      setError("Las cuentas de Open Web todavía no están activas. Escríbenos por WhatsApp al 902 549 823 y te atendemos.");
      return;
    }
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const email = d.correo.trim();
    const destino = `${window.location.origin}/cuenta`;
    setEnviando(true);
    setError("");
    setAviso("");
    try {
      const { auth } = await supabase();
      if (modo === "entrar") {
        const { error } = await auth.signInWithPassword({ email, password: d.clave });
        if (error) throw error;
        await continuar();
        return;
      }
      if (modo === "crear") {
        const { data, error } = await auth.signUp({
          email,
          password: d.clave,
          options: { data: { nombre: d.nombre.trim() }, emailRedirectTo: destino },
        });
        if (error) throw error;
        if (data.session) {
          await continuar();
          return;
        }
        setAviso("Te enviamos un correo. Abre el enlace para confirmar tu cuenta. Si ya tenías una, inicia sesión.");
      } else {
        const { error } = await auth.resetPasswordForEmail(email, { redirectTo: destino });
        if (error) throw error;
        setAviso("Si ese correo tiene una cuenta, te llegará un enlace para cambiar tu contraseña.");
      }
    } catch (err) {
      setError(mensajeError(err));
    }
    setEnviando(false);
  };

  return (
    <form className="form acceso-form" onSubmit={enviar}>
      <h1>{TEXTOS[modo].titulo}</h1>

      {modo === "crear" && (
        <label className="campo">
          <span>Nombre y apellido</span>
          <input name="nombre" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
        </label>
      )}
      <label className="campo">
        <span>Correo electrónico</span>
        <input name="correo" type="email" autoComplete="email" required maxLength={100} />
      </label>
      {modo !== "recuperar" && <CampoClave key={modo} etiqueta="Contraseña" nueva={modo === "crear"} />}

      {modo === "entrar" && (
        <button type="button" className="acceso-enlace" onClick={() => cambiar("recuperar")}>
          ¿Olvidaste tu contraseña?
        </button>
      )}
      {modo === "crear" && (
        <label className="acceso-acepto">
          <input type="checkbox" required />
          <span>
            Acepto la <a href="/privacidad" target="_blank">política de privacidad</a> y los{" "}
            <a href="/terminos" target="_blank">términos y condiciones</a>.
          </span>
        </label>
      )}

      <button type="submit" className="btn acceso-btn" disabled={enviando}>
        {enviando ? "Un momento…" : TEXTOS[modo].boton}
      </button>
      <p className="acceso-error" role="alert">{error}</p>
      <p className="acceso-aviso" role="status">{aviso}</p>

      <p className="acceso-cambio">
        {modo === "entrar" ? "¿Aún no tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
        <button type="button" className="acceso-enlace" onClick={() => cambiar(modo === "entrar" ? "crear" : "entrar")}>
          {modo === "entrar" ? "Regístrate" : "Inicia sesión"}
        </button>
      </p>
    </form>
  );
}
