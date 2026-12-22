import { useSyncExternalStore } from "react";

// Ubicación elegida por el cliente. Vive solo mientras la página está abierta: no se guarda en el navegador.
let actual = "";
const oyentes = new Set();

const suscribir = (f) => {
  oyentes.add(f);
  return () => oyentes.delete(f);
};

export function guardarUbicacion(texto) {
  actual = texto;
  oyentes.forEach((f) => f());
}

export const useUbicacion = () => useSyncExternalStore(suscribir, () => actual, () => "");
