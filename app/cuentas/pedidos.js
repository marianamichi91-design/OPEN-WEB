// Pedidos de clientes: lo que comparten la cuenta, el carrito y el panel.
import { CATEGORIAS } from "../cotizador/precios";
import { CUENTAS_ACTIVAS, supabase } from "./supabase";

export const ESTADOS = {
  nuevo: "Nuevo",
  confirmado: "Confirmado",
  en_diseno: "En diseño",
  en_revision: "En revisión",
  entregado: "Entregado",
  cancelado: "Cancelado",
};
export const METODOS = { yape: "Yape", plin: "Plin", tarjeta: "Tarjeta", por_definir: "Por definir" };

const SECTORES = new Map(CATEGORIAS.flatMap((c) => c.sectores).map((s) => [s.n, s]));

export const numero = (id) => `OW-${String(id).padStart(5, "0")}`;
export const soles = (n) => `S/ ${n.toLocaleString("en-US")}`;
export const fecha = (iso) =>
  new Date(iso).toLocaleString("es-PE", { timeZone: "America/Lima", dateStyle: "medium", timeStyle: "short" });
export const nombresRubros = (rubros) => rubros.map((n) => SECTORES.get(n)?.nombre ?? `Rubro ${n}`).join(", ");
// El total llega desde el navegador del cliente: el panel lo compara con el tarifario.
export const totalTarifario = (rubros) => rubros.reduce((t, n) => t + (SECTORES.get(n)?.precio ?? 0), 0);

// Llama una función de la base de datos (supabase/esquema.sql).
export async function llamar(funcion, datos) {
  const s = await supabase();
  const { data, error } = await s.rpc(funcion, datos);
  if (error) throw error;
  return data;
}

// Guarda el pedido si el cliente inició sesión. Devuelve el número, o null si no hay sesión.
export async function registrarPedido({ rubros, total, metodo, ubicacion }) {
  if (!CUENTAS_ACTIVAS) return null;
  const s = await supabase();
  const { data } = await s.auth.getSession();
  if (!data.session) return null;
  return llamar("crear_pedido", { p_rubros: rubros, p_total: total, p_metodo: metodo, p_ubicacion: ubicacion || "" });
}

// Guarda el carrito solo mientras el cliente va a iniciar sesión.
const CLAVE_CARRITO = "openweb-carrito";
export function apartarCarrito(rubros) {
  try {
    sessionStorage.setItem(CLAVE_CARRITO, JSON.stringify(rubros));
  } catch {
    /* sin almacenamiento, el cliente vuelve a elegir su rubro */
  }
}
export const hayCarritoApartado = () => {
  try {
    return Boolean(sessionStorage.getItem(CLAVE_CARRITO));
  } catch {
    return false;
  }
};
export function recuperarCarrito() {
  try {
    const guardado = JSON.parse(sessionStorage.getItem(CLAVE_CARRITO));
    sessionStorage.removeItem(CLAVE_CARRITO);
    return Array.isArray(guardado) ? [...new Set(guardado)].filter((n) => SECTORES.has(n)) : [];
  } catch {
    return [];
  }
}
