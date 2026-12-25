import { ESTADOS, METODOS, fecha, nombresRubros, numero, soles } from "./pedidos";

export const Estado = ({ valor }) => <span className={`estado estado-${valor}`}>{ESTADOS[valor] ?? valor}</span>;

// Un pedido que se despliega al tocarlo. "children" son las acciones (cancelar o actualizar).
export default function Pedido({ pedido, cliente, children }) {
  const historial = [...pedido.historial].sort((a, b) => b.id - a.id);
  return (
    <details className="pedido">
      <summary>
        <span>
          <b>{numero(pedido.id)}</b>
          <small>{fecha(pedido.creado)}</small>
          {cliente && <span className="pedido-cliente">{pedido.nombre || pedido.correo}</span>}
        </span>
        <span className="pedido-der">
          <Estado valor={pedido.estado} />
          <b>{soles(pedido.total)}</b>
        </span>
      </summary>
      <div className="pedido-in">
        <dl>
          <dt>Página web para</dt>
          <dd>{nombresRubros(pedido.rubros)}</dd>
          <dt>Forma de pago elegida</dt>
          <dd>{METODOS[pedido.metodo] ?? pedido.metodo}</dd>
          {pedido.ubicacion && (
            <>
              <dt>Ubicación</dt>
              <dd>{pedido.ubicacion}</dd>
            </>
          )}
        </dl>
        <ol className="pedido-pasos" aria-label="Avance del pedido">
          {historial.map((h) => (
            <li key={h.id}>
              <b>{ESTADOS[h.estado] ?? h.estado}</b>
              <small>{fecha(h.creado)}</small>
              {h.mensaje && <p>{h.mensaje}</p>}
            </li>
          ))}
        </ol>
        {children}
      </div>
    </details>
  );
}
