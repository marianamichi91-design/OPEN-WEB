import Logo from "./components/Logo";
import BuscadorCabecera from "./components/BuscadorCabecera";
import Pie from "./components/Pie";
import Menu, { MenuMovil } from "./components/Menu";
import BotonWhatsapp from "./components/BotonWhatsapp";
import Image from "next/image";
import { Icono, whatsapp } from "./components/iconos";
import { EJEMPLOS } from "./ejemplos/datos";
import Cotizador from "./cotizador/Cotizador";
import Portafolio from "./portafolio/Portafolio";

const WHATSAPP = "https://wa.me/51902549823";

const servicios = [
  {
    id: "paginas-web",
    titulo: "Páginas web",
    texto:
      "Una página clara y moderna que presenta tu empresa, muestra lo que haces y facilita que te contacten.",
  },
  {
    id: "tiendas-virtuales",
    titulo: "Tiendas virtuales",
    texto:
      "Vende tus productos por Internet con una tienda atractiva y fácil de usar, para ti y para tus clientes.",
  },
  {
    id: "diseno-adaptable",
    titulo: "Diseño adaptable",
    texto:
      "Tu página se verá bien en celulares, tablets y computadoras, sin que tus clientes tengan que hacer zoom.",
  },
];

const razones = [
  {
    titulo: "Ves el diseño antes de publicar",
    texto: "Te mostramos la propuesta y la ajustamos contigo hasta que te guste.",
  },
  {
    titulo: "Atención directa por WhatsApp",
    texto: "Nos escribes y conversamos sin formularios ni vueltas.",
  },
  {
    titulo: "Pensada para celulares",
    texto: "La mayoría de tus clientes te buscará desde el celular, y ahí se verá impecable.",
  },
  {
    titulo: "Reglas claras",
    texto: "Términos, privacidad y tratamiento de datos personales publicados y a la vista.",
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

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="cabecera">
        <div className="contenedor cabecera-in">
          <Logo href="#inicio" />
          <BuscadorCabecera />
          <Menu />
          <a className="btn btn-chico btn-wsp" href={WHATSAPP}>
            <Icono d={whatsapp} size={18} />
            <span className="wsp-txt">WhatsApp</span>
          </a>
          <MenuMovil />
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
                <a className="btn btn-con-icono" href={WHATSAPP}>
                  <Icono d={whatsapp} size={20} />
                  Cotiza por WhatsApp
                </a>
                <a className="enlace" href="#servicios">
                  Ver servicios
                </a>
              </div>
            </div>
            <div className="visual">
              <div className="visual-foto">
                <Image
                  src="/asesora-open-web.webp"
                  alt="Asesora de OPEN WEB sonriendo en su escritorio, junto a una laptop con el logo de OPEN WEB"
                  width={960}
                  height={960}
                  priority
                  sizes="(max-width: 900px) 90vw, 480px"
                />
              </div>
              <div className="burbuja">
                <span className="burbuja-icono">
                  <Icono d={whatsapp} size={20} />
                </span>
                <div>
                  <b>OPEN WEB</b>
                  <p>¡Hola! Cuéntame de tu negocio y te ayudo a tenerlo en Internet.</p>
                </div>
              </div>
              <div className="sello sello-1">
                <Check /> Diseño revisado contigo
              </div>
              <div className="sello sello-2">
                <Check /> Perfecta en celular
              </div>
            </div>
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
                <li className="servicio" key={s.titulo} id={s.id}>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Portafolio />

        <section className="oscuro ejemplos" id="ejemplos">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2>Diseños de muestra</h2>
              <p>
                Ejemplos que creamos para mostrar lo que podemos hacer en distintos
                rubros. Son negocios ficticios: entra y pruébalos como lo haría tu cliente.
              </p>
            </div>
            <ul className="galeria">
              {EJEMPLOS.map((e) => (
                <li key={e.slug}>
                  <a className="ejemplo" href={`/ejemplos/${e.slug}`}>
                    <div className="ejemplo-img">
                      <span className="etiqueta-muestra">Diseño de muestra</span>
                      <Image
                        src={`/ejemplos/${e.slug}.webp`}
                        alt={`Vista de la página de ejemplo ${e.nombre}`}
                        width={640}
                        height={400}
                        sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px"
                      />
                    </div>
                    <div className="ejemplo-info">
                      <span className="ejemplo-tipo">{e.tipo} · {e.rubro}</span>
                      <h3>{e.nombre}</h3>
                      <p>{e.texto}</p>
                      <span className="ejemplo-ver">Ver ejemplo →</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            <p className="ejemplos-nota">
              Estos no son clientes reales. Tu página se hace a medida, con tu marca,
              tus productos y tus colores.
            </p>
          </div>
        </section>

        <section className="claro precios" id="precios">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2>Precios por rubro</h2>
              <p>
                Elige la categoría de tu negocio (o búscala arriba), agrega tu rubro
                al carrito y mira el precio de tu página web al instante.
              </p>
            </div>
            <Cotizador />
          </div>
        </section>

        <section className="oscuro" id="proceso">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2>Cómo trabajamos</h2>
              <p>Tres pasos simples para tener tu página en línea.</p>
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

        <section className="confianza" id="confianza">
          <div className="contenedor">
            <div className="cabeza-seccion">
              <h2>Por qué elegir OPEN WEB</h2>
              <p>
                Trabajamos para que tu negocio tenga una imagen digital
                profesional, sin complicarte.
              </p>
            </div>
            <ul className="razones">
              {razones.map((r) => (
                <li className="razon" key={r.titulo}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <h3>{r.titulo}</h3>
                    <p>{r.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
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
              <a className="btn btn-grande btn-con-icono" href={WHATSAPP}>
                <Icono d={whatsapp} size={22} />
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
