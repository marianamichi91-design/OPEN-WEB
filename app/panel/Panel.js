"use client";

import { useCallback, useEffect, useState } from "react";
import Pedido from "../cuentas/Pedido";
import Reclamo from "../cuentas/Reclamo";
import { COLUMNAS } from "../libro-de-reclamaciones/reclamos";
import { supabase } from "../cuentas/supabase";
import { ESTADOS, fecha, llamar, numero, soles, totalTarifario } from "../cuentas/pedidos";

// Deja el celular como lo pide wa.me: con el 51 de Perú si solo tiene 9 dígitos.
const enlaceWhatsapp = (celular, texto) => {
  const n = celular.replace(/\D/g, "");
  return `https://wa.me/${n.length === 9 ? `51${n}` : n}?text=${encodeURIComponent(texto)}`;
};
const normal = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Actualizar({ pedido, alGuardar }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    if (d.estado === pedido.estado && !d.mensaje.trim()) {
      setError("Cambia el estado o escribe un mensaje.");
      return;
    }
    setEnviando(true);
    setError("");
    try {
      await llamar("actualizar_pedido", { p_id: pedido.id, p_estado: d.estado, p_mensaje: d.mensaje });
      form.elements.mensaje.value = "";
      await alGuardar();
    } catch {
      setError("No se guardó el cambio. Vuelve a intentar.");
    }
    setEnviando(false);
  };

  return (
    <form className="panel-actualizar" onSubmit={enviar}>
      <label className="campo">
        <span>Estado</span>
        <select key={pedido.estado} name="estado" defaultValue={pedido.estado}>
          {Object.entries(ESTADOS).map(([id, t]) => <option key={id} value={id}>{t}</option>)}
        </select>
      </label>
      <label className="campo">
        <span>Mensaje para el cliente <small>(opcional)</small></span>
        <textarea name="mensaje" rows={2} maxLength={500} />
      </label>
      <button type="submit" className="btn acceso-btn" disabled={enviando}>{enviando ? "Guardando…" : "Guardar"}</button>
      <p className="acceso-error" role="alert">{error}</p>
    </form>
  );
}

// Guarda la respuesta y se la envía al cliente por correo.
function Responder({ reclamo: r, alGuardar }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { respuesta, acciones } = Object.fromEntries(new FormData(form));
    if (!window.confirm(`¿Enviar esta respuesta a ${r.correo}?`)) return;
    setEnviando(true);
    setError("");
    setAviso("");
    try {
      const { auth } = await supabase();
      const { data } = await auth.getSession();
      const res = await fetch("/api/reclamos/responder", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token ?? ""}` },
        body: JSON.stringify({ id: r.id, respuesta, acciones }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      if ((await res.json()).enviado) setAviso(`La respuesta se guardó y se envió a ${r.correo}. Te llegó una copia.`);
      else setError(`La respuesta se guardó, pero el correo no salió. Escríbele tú a ${r.correo}.`);
      await alGuardar().catch(() => {});
    } catch {
      setError("No pudimos confirmar el envío. Actualiza la página para ver si la respuesta se guardó.");
    }
    setEnviando(false);
  };

  return (
    <form className="panel-actualizar" onSubmit={enviar}>
      {!r.aviso_titular && <p className="acceso-error">El aviso de esta hoja no llegó a tu correo.</p>}
      {!r.copia_cliente && <p className="acceso-error">La copia no se envió al cliente. Reenvíasela a {r.correo}.</p>}
      <label className="campo">
        <span>{r.fecha_respuesta ? "Enviar otra respuesta" : "Tu respuesta"}</span>
        <textarea name="respuesta" rows={5} required maxLength={2800} />
      </label>
      <label className="campo">
        <span>Acciones u observaciones <small>(opcional, el cliente las verá)</small></span>
        <textarea name="acciones" rows={3} maxLength={2000} />
      </label>
      <button type="submit" className="btn acceso-btn" disabled={enviando}>{enviando ? "Enviando…" : "Guardar y enviar al cliente"}</button>
      <p className="acceso-error" role="alert">{error}</p>
      <p role="status">{aviso}</p>
    </form>
  );
}

export default function Panel() {
  const [acceso, setAcceso] = useState("cargando"); // cargando, sin-sesion, sin-permiso, error, listo
  const [vista, setVista] = useState("pedidos");
  const [pedidos, setPedidos] = useState([]);
  const [reclamos, setReclamos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const cargar = useCallback(async () => {
    const s = await supabase();
    // Supabase entrega hasta 1000 filas por consulta: se piden por partes.
    const traer = async (tabla, columnas) => {
      const todos = [];
      for (let i = 0; ; i += 500) {
        const { data, error } = await s.from(tabla).select(columnas).order("id", { ascending: false }).range(i, i + 499);
        if (error) throw error;
        todos.push(...data);
        if (data.length < 500) return todos;
      }
    };
    setPedidos(await traer("pedidos", "*, historial(*)"));
    setReclamos(await traer("reclamaciones", COLUMNAS));
    setClientes(await llamar("listar_clientes"));
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const s = await supabase();
        const { data } = await s.auth.getSession();
        if (!data.session) return setAcceso("sin-sesion");
        if (!(await llamar("es_admin"))) return setAcceso("sin-permiso");
        await cargar();
        setAcceso("listo");
      } catch {
        setAcceso("error");
      }
    })();
  }, [cargar]);

  if (acceso === "cargando") return <p className="acceso" role="status">Cargando el panel…</p>;
  if (acceso !== "listo") {
    const [titulo, texto, enlace, boton] = {
      "sin-sesion": ["Inicia sesión", "Entra con tu cuenta de administradora para ver el panel.", "/ingresar", "Ir a iniciar sesión"],
      "sin-permiso": ["No tienes acceso", "Esta cuenta no es de administradora.", "/cuenta", "Ir a mi cuenta"],
      error: ["No pudimos abrir el panel", "Falta preparar la base de datos (supabase/esquema.sql y supabase/reclamaciones.sql) o no hay conexión.", "/panel", "Volver a intentar"],
    }[acceso];
    return (
      <div className="acceso">
        <div className="form acceso-form">
          <h1>{titulo}</h1>
          <p>{texto}</p>
          <a className="btn acceso-btn" href={enlace}>{boton}</a>
        </div>
      </div>
    );
  }

  const q = normal(busqueda.trim());
  const coincide = (...t) => !q || t.some((x) => normal(x ?? "").includes(q));
  const vistos = pedidos.filter(
    (p) => (!filtro || p.estado === filtro) && coincide(numero(p.id), p.nombre, p.correo, p.celular, p.negocio)
  );
  const hojas = reclamos.filter((r) => coincide(r.codigo, r.nombres, r.correo, r.telefono, r.numero_documento));
  const pendientes = reclamos.filter((r) => !r.fecha_respuesta).length;
  const gente = clientes.filter((c) => coincide(c.nombre, c.correo, c.celular, c.negocio));

  return (
    <div className="contenedor panel">
      <div className="panel-cab">
        <h1>Panel</h1>
        <a href="/cuenta">Mi cuenta</a>
      </div>
      <div className="panel-chips" role="group" aria-label="Qué ver">
        <button type="button" aria-pressed={vista === "pedidos"} onClick={() => setVista("pedidos")}>Pedidos <b>{pedidos.length}</b></button>
        <button type="button" aria-pressed={vista === "reclamos"} onClick={() => setVista("reclamos")}>Reclamos <b>{reclamos.length}</b>{pendientes > 0 && ` (${pendientes} sin responder)`}</button>
        <button type="button" aria-pressed={vista === "clientes"} onClick={() => setVista("clientes")}>Clientes <b>{clientes.length}</b></button>
      </div>
      <label className="campo">
        <span>Buscar</span>
        <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Nombre, correo, celular, número de pedido o código de reclamo" />
      </label>

      {vista === "pedidos" && (
        <>
          <div className="panel-chips" role="group" aria-label="Filtrar por estado">
            {[["", "Todos"], ...Object.entries(ESTADOS)].map(([id, t]) => (
              <button key={id} type="button" aria-pressed={filtro === id} onClick={() => setFiltro(id)}>
                {t} <b>{id ? pedidos.filter((p) => p.estado === id).length : pedidos.length}</b>
              </button>
            ))}
          </div>
          {!vistos.length && (
            <p className="form cuenta-vacio">{pedidos.length ? "Ningún pedido coincide." : "Aún no hay pedidos. Aparecerán aquí cuando un cliente con cuenta envíe su carrito."}</p>
          )}
          {vistos.map((p) => (
            <Pedido key={p.id} pedido={p} cliente>
              {totalTarifario(p.rubros) !== p.total && (
                <p className="acceso-error">
                  El total no coincide con tu tarifario actual ({soles(totalTarifario(p.rubros))}). Revísalo antes de cobrar.
                </p>
              )}
              <p>
                <b>{p.nombre}</b>{p.negocio && `, ${p.negocio}`}<br />
                <a href={`mailto:${p.correo}`}>{p.correo}</a>
                {p.celular && (
                  <>
                    <br />
                    <a href={enlaceWhatsapp(p.celular, `Hola ${p.nombre}, te escribimos de OPEN WEB por tu pedido ${numero(p.id)}.`)} target="_blank" rel="noopener noreferrer">
                      WhatsApp {p.celular}
                    </a>
                  </>
                )}
              </p>
              <Actualizar pedido={p} alGuardar={cargar} />
            </Pedido>
          ))}
        </>
      )}

      {vista === "reclamos" && (
        <>
          {!hojas.length && (
            <p className="form cuenta-vacio">{reclamos.length ? "Ningún reclamo coincide." : "Aún no hay reclamos ni quejas."}</p>
          )}
          {hojas.map((r) => (
            <Reclamo key={r.id} reclamo={r}>
              <Responder reclamo={r} alGuardar={cargar} />
            </Reclamo>
          ))}
        </>
      )}

      {vista === "clientes" && (
        <ul className="panel-clientes">
          {!gente.length && <li>{clientes.length ? "Ningún cliente coincide." : "Aún no hay clientes registrados."}</li>}
          {gente.map((c) => (
            <li key={c.id}>
              <b>{c.nombre || "Sin nombre"}</b>
              <span>{[c.correo, c.celular].filter(Boolean).join(" · ")}</span>
              <span>{[c.negocio, c.rubro, c.ubicacion].filter(Boolean).join(", ")}</span>
              <small>Se registró el {fecha(c.creado)} · {c.pedidos} {c.pedidos === 1 ? "pedido" : "pedidos"}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
