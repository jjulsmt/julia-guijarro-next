import Image from "next/image";
import InstagramCarousel from "@/components/InstagramCarousel";

const services = [
  {
    title: "Ansiedad y estrés",
    text: "Aprende a identificar lo que sientes, reducir la sobrecarga mental y recuperar sensación de control en tu día a día.",
  },
  {
    title: "Autoestima",
    text: "Trabajaremos tu autoconcepto, tus límites y la relación contigo misma para construir una base más sana y estable.",
  },
  {
    title: "Gestión emocional",
    text: "Comprende mejor tus emociones y desarrolla herramientas prácticas para manejarlas con más calma.",
  },
  {
    title: "Crecimiento personal",
    text: "Un proceso para conocerte mejor, revisar patrones y avanzar hacia una vida más coherente contigo.",
  },
];

const benefits = [
  {
    number: "01",
    title: "Espacio seguro",
    text: "Un espacio donde puedas sentirte cómoda, comprendida y acompañada.",
  },
  {
    number: "02",
    title: "Proceso adaptado a ti",
    text: "Cada proceso se adapta a tus necesidades y al momento vital en el que estás.",
  },
  {
    number: "03",
    title: "Herramientas prácticas",
    text: "No solo hablaremos de lo que te pasa, también trabajaremos recursos útiles para tu día a día.",
  },
];

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <a href="#inicio" className="logo">
              <Image
                src="/JG.jpg"
                alt="Logo de Julia Guijarro"
                width={48}
                height={48}
                className="logo-img"
              />
              <span className="logo-text">Julia Guijarro</span>
            </a>

            <div className="nav-links">
              <a href="#sobre-mi">Sobre mí</a>
              <a href="#servicios">Servicios</a>
              <a href="#contacto">Contacto</a>
            </div>

            <a href="#contacto" className="btn btn-small">
              Pedir cita
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="seccion1">
          <div className="container seccion1-grid">
            <div>
              <span className="section-tag">Psicología sanitaria</span>
              <h1>Ansiedad y estrés</h1>

              <p className="seccion1-description">
                Aprende a identificar lo que sientes, reducir la sobrecarga
                mental y recuperar sensación de control en tu día a día.
              </p>

              <p className="seccion1-description">
                Acompaño a jóvenes y adultos en procesos de ansiedad,
                autoestima, gestión emocional y crecimiento personal, con
                sesiones presenciales.
              </p>

              <div className="seccion1-buttons">
                <a href="#contacto" className="btn">
                  Solicitar cita
                </a>
                <a href="#sobre-mi" className="btn btn-secondary">
                  Conocer más
                </a>
              </div>
            </div>

            <div className="seccion1-card">
              <div className="circulo" />
              <div className="card-content">
                <h2>Terapia individual</h2>
                <p>
                  Adaptada a tus necesidades, con un enfoque humano, respetuoso
                  y confidencial.
                </p>
                <ul>
                  <li>Espacio cercano y seguro.</li>
                  <li>Atención personalizada.</li>
                  <li>Recursos útiles para tu día a día.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre-mi" className="about section">
          <div className="container">
            <div className="about-grid">
              <div>
                <Image
                  src="/Julia.jpg"
                  alt="Julia Guijarro, psicóloga"
                  width={700}
                  height={900}
                  className="about-img"
                />
              </div>

              <div>
                <span className="section-tag">Sobre mí</span>
                <h2>Un espacio para comprender lo que te ocurre</h2>

                <p className="about-description">
                  Soy Julia Guijarro, psicóloga especializada en psicología
                  sanitaria. Mi objetivo es ofrecerte un espacio donde puedas
                  expresarte con libertad, comprender lo que te ocurre y
                  desarrollar herramientas para sentirte mejor.
                </p>

                <p className="about-description">
                  Trabajo desde una mirada cercana e individualizada, adaptando
                  cada proceso terapéutico a la historia y necesidades de cada
                  persona.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="services section">
          <div className="container">
            <div className="section-heading">
              <span className="section-tag">Áreas de trabajo</span>
              <h2>Acompañamiento psicológico adaptado a tus necesidades</h2>
              <p>
                Trabajo contigo desde un enfoque humano, respetuoso y
                personalizado para ayudarte a avanzar con más calma y claridad.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <article key={service.title} className="service-card">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="benefits-box">
              <div className="section-heading left">
                <span className="section-tag">Cómo trabajo</span>
                <h2>Un proceso cercano, individualizado y práctico</h2>
              </div>

              <div className="benefits-grid">
                {benefits.map((benefit) => (
                  <article key={benefit.number} className="benefit-item">
                    <span className="benefit-number">{benefit.number}</span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="banner-decorativo">
          <div className="container">
            <Image
              src="/banner.jpg"
              alt="Banner decorativo"
              width={1600}
              height={200}
              className="banner-img"
            />
          </div>
        </section>

        <InstagramCarousel />

        <section id="contacto" className="contact section">
  <div className="container contact-grid">
    <div>
      <span className="section-tag">Contacto</span>
      <h2>Puedes escribirme para resolver dudas o pedir una cita</h2>
      <p>
        Te responderé lo antes posible para ayudarte a encontrar el
        acompañamiento que mejor encaje contigo.
      </p>

      <div className="contact-info">
  <p>
    <strong>Correo:</strong>{" "}
    <a href="mailto:psicojgv@gmail.com">psicojgv@gmail.com</a>
  </p>

  <p>
    <strong>Teléfono:</strong>{" "}
    <a href="tel:+34643874898">643 87 48 98</a>
  </p>

  <p>
    <strong>Instagram:</strong>{" "}
    <a
      href="https://www.instagram.com/juliagvpsico/"
      target="_blank"
      rel="noopener noreferrer"
    >
      @juliagvpsico
    </a>
  </p>
</div>
    </div>

    <form className="contact-form">
      <label htmlFor="name">Nombre</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Tu nombre"
      />

      <label htmlFor="email">Correo electrónico</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="tuemail@ejemplo.com"
      />

      <label htmlFor="message">Mensaje</label>
      <textarea
        id="message"
        name="message"
        rows={5}
        placeholder="Cuéntame en qué puedo ayudarte"
      />

      <button type="submit" className="btn">
        Enviar mensaje
      </button>
    </form>
  </div>
</section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© 2026 Julia Guijarro. Todos los derechos reservados.</p>
          <p>Psicología sanitaria · Atención cercana y confidencial.</p>
        </div>
      </footer>
    </>
  );
}