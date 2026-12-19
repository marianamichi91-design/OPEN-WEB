const WHATSAPP = "https://wa.me/51902549823";

const servicios = [
  {
    emoji: "💻",
    titulo: "Páginas Web",
    texto: "Diseños modernos y profesionales que presentan tu empresa en Internet.",
  },
  {
    emoji: "🛒",
    titulo: "Tiendas Virtuales",
    texto: "Vende tus productos por Internet con una tienda atractiva y fácil de usar.",
  },
  {
    emoji: "📱",
    titulo: "Diseño Adaptable",
    texto: "Tu página se verá bien en celulares, tablets y computadoras.",
  },
];

export default function Home() {
  return (
    <>
      <header>
        <div className="logo">
          OPEN<span>WEB</span>
        </div>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <div className="hero" id="inicio">
          <div className="tag">DISEÑO WEB PROFESIONAL</div>
          <h1>
            Tu negocio merece una <span>presencia digital</span>
          </h1>
          <p>
            Creamos páginas web modernas y tiendas virtuales para que tu empresa
            crezca, conecte con más clientes y llegue más lejos.
          </p>
          <a className="btn" href={WHATSAPP}>
            COTIZA POR WHATSAPP
          </a>
        </div>

        <section id="servicios">
          <h2>Nuestros servicios</h2>
          <p className="sub">Soluciones digitales para impulsar tu negocio.</p>
          <div className="services">
            {servicios.map((s) => (
              <div className="service" key={s.titulo}>
                <div className="emoji">{s.emoji}</div>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about" id="nosotros">
          <h2>Conoce OPEN WEB</h2>
          <p className="sub">
            Trabajamos para que tu negocio tenga una imagen digital profesional.
          </p>
          <p>Tu crecimiento comienza con una buena presencia en Internet.</p>
        </section>

        <section className="contact" id="contacto">
          <h2>¿Listo para llevar tu negocio más lejos?</h2>
          <p>Hablemos de tu próximo proyecto web.</p>
          <a className="btn" href={WHATSAPP}>
            ESCRÍBENOS AL 902 549 823
          </a>
        </section>
      </main>

      <footer>© 2026 OPEN WEB. Todos los derechos reservados.</footer>
    </>
  );
}
