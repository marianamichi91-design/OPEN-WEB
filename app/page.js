import Pie from "./components/Pie";
import BotonWhatsapp from "./components/BotonWhatsapp";
import { siWhatsapp } from "simple-icons";

const WHATSAPP = "https://wa.me/51902549823";

const servicios = [
  {
    titulo: "Páginas web",
    texto:
      "Una página clara y moderna que presenta tu empresa, muestra lo que haces y facilita que te contacten.",
  },
  {
    titulo: "Tiendas virtuales",
    texto:
      "Vende tus productos por Internet con una tienda atractiva y fácil de usar, para ti y para tus clientes.",
  },
  {
    titulo: "Diseño adaptable",
    texto:
      "Tu página se verá bien en celulares, tablets y computadoras, sin que tus clientes tengan que hacer zoom.",
  },
];

const pasos = [
  {
    titulo: "Nos cuentas de tu negocio",
    texto: "Escríbenos por WhatsApp y cuéntanos qué vendes y qué necesitas.",
  },
  {
    titulo: "Diseñamos tu página",
    texto: "Armamos una propuesta con la imagen de tu marca y la revisamos contigo.",
  },
  {
    titulo: "La publicamos",
    texto: "Tu página queda en línea y lista para recibir clientes.",
  },
];

function Maqueta() {
  return (
    <div className="maqueta" aria-hidden="true">
      <div className="navegador">
        <div className="navegador-barra">
          <i />
          <i />
          <i />
          <span>tu-negocio.pe</span>
        </div>
        <div className="sitio">
          <div className="sitio-menu">
            <b>Tu tienda</b>
            <span />
            <span />
            <span />
          </div>
          <div className="sitio-portada">
            <div className="linea l1" />
            <div className="linea l2" />
            <div className="boton-falso" />
          </div>
          <div className="sitio-productos">
            <div className="producto p1" />
            <div className="producto p2" />
            <div className="producto p3" />
          </div>
        </div>
      </div>

      <div className="celular">
        <div className="celular-notch" />
        <div className="celular-portada" />
        <div className="celular-fila">
          <div className="producto p2" />
          <div className="producto p1" />
        </div>
        <div className="celular-carrito">Ver pedido</div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-in">
          <a className="logo" href="#inicio" aria-label="OPEN WEB, ir al inicio">
            OPEN<span>WEB</span>
          </a>
          <nav className="menu" aria-label="Principal">
            <a href="#servicios">Servicios</a>
            <a href="#proceso">Cómo trabajamos</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="btn btn-chico btn-wsp" href={WHATSAPP}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d={siWhatsapp.path} />
            </svg>
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="portada" id="inicio">
          <div className="contenedor portada-in">
            <div className="portada-texto">
              <p className="bajada">Diseño web profesional</p>
              <h1>Tu negocio merece una presencia digital</h1>
              <p className="lead">
                Creamos páginas web modernas y tiendas virtuales para que tu
                empresa crezca, conecte con más clientes y llegue más lejos.
              </p>
              <div className="acciones">
                <a className="btn" href={WHATSAPP}>
                  Cotiza por WhatsApp
                </a>
                <a className="enlace" href="#servicios">
                  Ver servicios
                </a>
              </div>
            </div>
            <Maqueta />
          </div>
        </section>

        <section className="claro" id="servicios">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2>Nuestros servicios</h2>
              <p>Soluciones digitales para impulsar tu negocio.</p>
            </div>
            <ul className="servicios">
              {servicios.map((s) => (
                <li className="servicio" key={s.titulo}>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="oscuro" id="proceso">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2>Conoce OPEN WEB</h2>
              <p>
                Trabajamos para que tu negocio tenga una imagen digital
                profesional. Así es como lo hacemos.
              </p>
            </div>
            <ol className="pasos">
              {pasos.map((p, i) => (
                <li className="paso" key={p.titulo}>
                  <span className="paso-num">{i + 1}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cierre" id="contacto">
          <div className="contenedor cierre-in">
            <div>
              <h2>¿Listo para llevar tu negocio más lejos?</h2>
              <p>
                Tu crecimiento comienza con una buena presencia en Internet.
                Hablemos de tu próximo proyecto web.
              </p>
            </div>
            <div className="cierre-accion">
              <a className="btn btn-grande" href={WHATSAPP}>
                Escríbenos al 902 549 823
              </a>
              <p>Te respondemos por WhatsApp.</p>
            </div>
          </div>
        </section>
      </main>

      <Pie />
      <BotonWhatsapp />
    </>
  );
}
