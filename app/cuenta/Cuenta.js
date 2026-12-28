"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpen, CircleQuestionMark, House, KeyRound, LayoutDashboard, LogOut, Package, Store, UserRound } from "lucide-react";
import CampoClave from "../cuentas/CampoClave";
import Pedido from "../cuentas/Pedido";
import Reclamo from "../cuentas/Reclamo";
import { mensajeError, supabase } from "../cuentas/supabase";
import { llamar, numero } from "../cuentas/pedidos";
import { COLUMNAS } from "../libro-de-reclamaciones/reclamos";
import { CATEGORIAS, WHATSAPP_NUMERO } from "../cotizador/precios";

const SECCIONES = [
  { id: "inicio", texto: "Inicio", Ico: House },
  { id: "pedidos", texto: "Mis pedidos", Ico: Package },
  { id: "reclamos", texto: "Mis reclamos", Ico: BookOpen },
  { id: "datos", texto: "Datos personales", Ico: UserRound },
  { id: "negocio", texto: "Mi negocio", Ico: Store },
  { id: "clave", texto: "Contraseña", Ico: KeyRound },
];

// Formulario que muestra "guardado" o el error, para no repetirlo en cada sección.
function Formulario({ titulo, boton, guardar, listo, children }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setEnviando(true);
    setError("");
    setAviso("");
    try {
      await guardar(Object.fromEntries(new FormData(form)), form);
      setAviso(listo);
    } catch (err) {
      setError(mensajeError(err));
    }
    setEnviando(false);
  };

  return (
    <form className="form acceso-form" onSubmit={enviar}>
      <h1>{titulo}</h1>
      {children}
      <button type="submit" className="btn acceso-btn" disabled={enviando}>{enviando ? "Guardando…" : boton}</button>
      <p className="acceso-error" role="alert">{error}</p>
      <p className="acceso-aviso" role="status">{aviso}</p>
    </form>
  );
}

// Llegan aquí quienes inician sesión y quienes abren el enlace del correo (confirmar o recuperar).
export default function Cuenta() {
  const [usuario, setUsuario] = useState(undefined); // undefined: cargando; null: sin sesión
  const [seccion, setSeccion] = useState("inicio");
  const [perfil, setPerfil] = useState({});
  const [pedidos, setPedidos] = useState(undefined); // undefined: cargando; null: error
  const [reclamos, setReclamos] = useState(undefined); // igual que pedidos
  const [admin, setAdmin] = useState(false);
  const [error, setError] = useState("");

  const cargarPedidos = useCallback(async (id) => {
    try {
      const s = await supabase();
      const { data, error } = await s.from("pedidos").select("*, historial(*)").eq("usuario_id", id).order("id", { ascending: false });
      if (error) throw error;
      setPedidos(data);
    } catch {
      setPedidos(null);
    }
  }, []);

  const cargarReclamos = useCallback(async (correo) => {
    try {
      const s = await supabase();
      const { data, error } = await s.from("reclamaciones").select(COLUMNAS).eq("correo", correo.toLowerCase()).order("id", { ascending: false });
      if (error) throw error;
      setReclamos(data);
    } catch {
      setReclamos(null);
    }
  }, []);

  useEffect(() => {
    // El enlace para recuperar la contraseña abre directo esa sección.
    const inicial = window.location.hash;
    const elegir = () => {
      const id = window.location.hash.slice(1);
      if (SECCIONES.some((x) => x.id === id)) setSeccion(id);
    };
    if (inicial.includes("type=recovery")) setSeccion("clave");
    else elegir();
    window.addEventListener("hashchange", elegir);

    (async () => {
      try {
        const s = await supabase();
        const { data } = await s.auth.getUser();
        const u = data.user ?? null;
        if (u) {
          const { data: p } = await s.from("perfiles").select("*").eq("id", u.id).maybeSingle();
          setPerfil(p ?? {});
        }
        setUsuario(u);
        if (!u) return;
        cargarPedidos(u.id);
        cargarReclamos(u.email);
        setAdmin(Boolean(await llamar("es_admin").catch(() => false)));
      } catch {
        setUsuario((u) => u ?? null);
      }
    })();
    return () => window.removeEventListener("hashchange", elegir);
  }, [cargarPedidos, cargarReclamos]);

  if (usuario === undefined) return <p className="acceso" role="status">Cargando tu cuenta…</p>;

  if (!usuario) {
    return (
      <div className="acceso">
        <div className="form acceso-form">
          <h1>Inicia sesión</h1>
          <p>Entra para ver tu cuenta. Si abriste un enlace de tu correo, puede que haya vencido: pide uno nuevo.</p>
          <a className="btn acceso-btn" href="/ingresar">Ir a iniciar sesión</a>
        </div>
      </div>
    );
  }

  const guardarPerfil = async (d) => {
    const cambios = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.trim()]));
    const s = await supabase();
    const { data, error } = await s
      .from("perfiles")
      .upsert({ id: usuario.id, ...(!perfil.id && { nombre }), ...cambios })
      .select()
      .single();
    if (error) throw error;
    setPerfil(data);
  };

  const cambiarClave = async (d, form) => {
    const { auth } = await supabase();
    const { error } = await auth.updateUser({ password: d.clave });
    if (error) throw error;
    form.reset();
  };

  const cancelar = async (id) => {
    if (!window.confirm(`¿Cancelar el pedido ${numero(id)}?`)) return;
    setError("");
    try {
      await llamar("cancelar_pedido", { p_id: id });
    } catch {
      setError("No pudimos cancelar el pedido. Actualiza la página o escríbenos por WhatsApp.");
    }
    cargarPedidos(usuario.id);
  };

  const salir = async () => {
    const { auth } = await supabase();
    await auth.signOut({ scope: "local" });
    window.location.assign("/");
  };

  const nombre = perfil.nombre || usuario.user_metadata?.nombre || "";
  const texto = `Hola OPEN WEB, quiero saber cómo va mi página. Mi cuenta es ${usuario.email}`;

  const lista = (max) => {
    if (pedidos === undefined) return <p role="status">Cargando tus pedidos…</p>;
    if (pedidos === null) return <p className="acceso-error" role="alert">No pudimos cargar tus pedidos. Vuelve a intentar en unos minutos.</p>;
    if (!pedidos.length)
      return (
        <div className="form cuenta-vacio">
          <p>Cuando hagas un pedido, aquí verás su avance.</p>
          <a className="btn" href="/#precios">Elegir mi página web</a>
        </div>
      );
    return pedidos.slice(0, max).map((p) => (
      <Pedido key={p.id} pedido={p}>
        {p.estado === "nuevo" && (
          <button type="button" className="acceso-enlace" onClick={() => cancelar(p.id)}>Cancelar pedido</button>
        )}
      </Pedido>
    ));
  };

  return (
    <div className="contenedor cuenta">
      <nav className="cuenta-menu" aria-label="Mi cuenta">
        {admin && (
          <a href="/panel"><LayoutDashboard size={22} aria-hidden="true" /> Panel de administración</a>
        )}
        {SECCIONES.map(({ id, texto, Ico }) => (
          <a key={id} href={`#${id}`} aria-current={seccion === id ? "page" : undefined}>
            <Ico size={22} aria-hidden="true" /> {texto}
          </a>
        ))}
        <a href="/ayuda"><CircleQuestionMark size={22} aria-hidden="true" /> Ayuda</a>
        <button type="button" onClick={salir}><LogOut size={22} aria-hidden="true" /> Cerrar sesión</button>
      </nav>

      <section className="cuenta-cuerpo">
        <p className="acceso-error" role="alert">{error}</p>
        {seccion === "inicio" && (
          <>
            <h1>{nombre ? `Hola, ${nombre.split(" ")[0]}` : "Hola"}</h1>
            <div className="cuenta-accesos">
              <a href="#pedidos"><Package size={28} aria-hidden="true" /> Mis pedidos</a>
              <a href="#datos"><UserRound size={28} aria-hidden="true" /> Mi perfil</a>
              <a href="/ayuda"><CircleQuestionMark size={28} aria-hidden="true" /> Ayuda</a>
            </div>
            <h2>Últimos pedidos{pedidos ? ` (${pedidos.length})` : ""}</h2>
            {lista(3)}
            <p>
              <a href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener noreferrer">
                Consultar mi proyecto por WhatsApp
              </a>
            </p>
          </>
        )}

        {seccion === "pedidos" && (
          <>
            <h1>Mis pedidos</h1>
            {lista()}
          </>
        )}

        {seccion === "reclamos" && (
          <>
            <h1>Mis reclamos</h1>
            <p>Aquí están las hojas que presentaste con el correo {usuario.email}, y nuestra respuesta.</p>
            {reclamos === undefined && <p role="status">Cargando tus reclamos…</p>}
            {reclamos === null && <p className="acceso-error" role="alert">No pudimos cargar tus reclamos. Vuelve a intentar en unos minutos.</p>}
            {reclamos?.length === 0 && <p className="form cuenta-vacio">No tienes reclamos ni quejas.</p>}
            {reclamos?.map((r) => <Reclamo key={r.id} reclamo={r} />)}
            <p><a href="/libro-de-reclamaciones">Presentar un reclamo o queja</a></p>
          </>
        )}

        {seccion === "datos" && (
          <Formulario key="datos" titulo="Datos personales" boton="Guardar cambios" listo="Tus datos se guardaron." guardar={guardarPerfil}>
            <label className="campo">
              <span>Nombre y apellido</span>
              <input name="nombre" autoComplete="name" required pattern=".*\S.*" maxLength={80} defaultValue={nombre} />
            </label>
            <label className="campo">
              <span>Celular</span>
              <input name="celular" type="tel" autoComplete="tel" pattern="[0-9+ ]{9,16}" title="Escribe tu número de celular, solo con dígitos" defaultValue={perfil.celular} />
            </label>
            <p><b>Correo:</b> {usuario.email}</p>
          </Formulario>
        )}

        {seccion === "negocio" && (
          <Formulario key="negocio" titulo="Mi negocio" boton="Guardar cambios" listo="Los datos de tu negocio se guardaron." guardar={guardarPerfil}>
            <label className="campo">
              <span>Nombre del negocio</span>
              <input name="negocio" autoComplete="organization" maxLength={80} defaultValue={perfil.negocio} />
            </label>
            <label className="campo">
              <span>Rubro</span>
              <select name="rubro" defaultValue={perfil.rubro ?? ""}>
                <option value="">Elige una opción</option>
                {CATEGORIAS.map((c) => (
                  <optgroup key={c.nombre} label={c.nombre}>
                    {c.sectores.map((s) => <option key={s.n}>{s.nombre}</option>)}
                  </optgroup>
                ))}
                <option>Otro</option>
              </select>
            </label>
            <label className="campo">
              <span>Ubicación</span>
              <input name="ubicacion" maxLength={150} placeholder="Distrito, provincia" defaultValue={perfil.ubicacion} />
            </label>
          </Formulario>
        )}

        {seccion === "clave" && (
          <Formulario key="clave" titulo="Cambiar contraseña" boton="Guardar contraseña" listo="Tu contraseña se cambió." guardar={cambiarClave}>
            <CampoClave etiqueta="Contraseña nueva" nueva />
          </Formulario>
        )}
      </section>
    </div>
  );
}
