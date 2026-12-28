import { fechaHoja, filas, limite } from "../libro-de-reclamaciones/reclamos";

// Una hoja de reclamación que se despliega al tocarla. "children" es la acción de la administradora.
export default function Reclamo({ reclamo: r, children }) {
  const respuestas = [...r.reclamo_respuestas].sort((a, b) => b.id - a.id);
  return (
    <details className="pedido">
      <summary>
        <span>
          <b>{r.codigo}</b>
          <small>{fechaHoja(r.creado)}</small>
          {children && <span className="pedido-cliente">{r.nombre}</span>}
        </span>
        <span className="pedido-der">
          <span className={`estado ${r.respondido ? "estado-entregado" : "estado-en_diseno"}`}>{r.respondido ? "Respondido" : "Pendiente"}</span>
          <b>{r.tipo}</b>
        </span>
      </summary>
      <div className="pedido-in">
        {r.respondido ? (
          respuestas.map((x) => (
            <div key={x.id}>
              <b>Respuesta de OPEN WEB</b>
              <small>{fechaHoja(x.creado)}</small>
              <p className="reclamo-texto">{x.texto}</p>
              {x.acciones && <p className="reclamo-texto"><b>Acciones u observaciones:</b> {x.acciones}</p>}
              {children && (
                <small>{x.enviado ? `Enviada a ${r.correo} el ${fechaHoja(x.enviado)} · Mensaje ${x.id_correo}` : "El correo no salió."}</small>
              )}
            </div>
          ))
        ) : (
          <p>{children ? `Responde a más tardar el ${limite(r.creado)}.` : "Te responderemos en un plazo máximo de 15 días hábiles desde que la presentaste."}</p>
        )}
        {filas(r).map(([t, f]) => (
          <div key={t}>
            <b>{t}</b>
            <dl className="hoja-datos">
              {f.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        ))}
        {children}
      </div>
    </details>
  );
}
