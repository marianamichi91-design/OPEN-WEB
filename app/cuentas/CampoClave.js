"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function CampoClave({ etiqueta, nueva = false }) {
  const [visible, setVisible] = useState(false);
  const Ico = visible ? EyeOff : Eye;

  return (
    <label className="campo">
      <span>
        {etiqueta} {nueva && <small>(mínimo 8 caracteres)</small>}
      </span>
      <span className="campo-clave">
        <input
          name="clave"
          type={visible ? "text" : "password"}
          autoComplete={nueva ? "new-password" : "current-password"}
          minLength={nueva ? 8 : undefined}
          maxLength={72}
          required
        />
        <button
          type="button"
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          onClick={() => setVisible((v) => !v)}
        >
          <Ico size={20} aria-hidden="true" />
        </button>
      </span>
    </label>
  );
}
