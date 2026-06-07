import "./App.css";

export default function App() {
  const whatsapp = "https://wa.me/523330000000";

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Clínica Vital</h2>
        <div>
          <a href="#servicios">Servicios</a>
          <a href="#doctor">Especialista</a>
          <a href="#ubicacion">Ubicación</a>
          <a href={whatsapp} target="_blank">Agendar</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <span>Atención profesional y humana</span>
          <h1>Cuida tu salud con especialistas de confianza</h1>
          <p>Consultas médicas, seguimiento personalizado y atención clara para ti y tu familia.</p>
          <div className="hero-buttons">
            <a href={whatsapp} target="_blank">Agendar cita</a>
            <a href="#servicios" className="secondary">Ver servicios</a>
          </div>
        </div>
      </header>

      <section className="info">
        <div className="card">
          <h3>📍 Ubicación</h3>
          <p>Agrega aquí la dirección del consultorio</p>
        </div>
        <div className="card">
          <h3>🕒 Horario</h3>
          <p>Lunes a viernes · 9:00 AM - 7:00 PM</p>
        </div>
        <div className="card">
          <h3>📞 Contacto</h3>
          <p>333 000 0000</p>
        </div>
      </section>

      <section className="services" id="servicios">
        <p className="section-label">Servicios</p>
        <h2>Atención para cada etapa de tu salud</h2>

        <div className="service-grid">
          <Service title="Consulta general" text="Valoración médica inicial y orientación profesional." />
          <Service title="Control y seguimiento" text="Monitoreo de síntomas, evolución y tratamiento." />
          <Service title="Certificados médicos" text="Documentos médicos para escuela, trabajo o deporte." />
          <Service title="Atención familiar" text="Servicio cercano para niños, jóvenes y adultos." />
        </div>
      </section>

      <section className="doctor" id="doctor">
        <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop" />
        <div>
          <p className="section-label">Especialista</p>
          <h2>Dra. Mariana López</h2>
          <p>
            Atención médica con enfoque humano, explicación clara y seguimiento responsable.
            Cambia este texto por la especialidad, experiencia y cédula profesional.
          </p>
          <a href={whatsapp} target="_blank">Solicitar consulta</a>
        </div>
      </section>

      <section className="reviews">
        <p className="section-label">Opiniones</p>
        <h2>Pacientes satisfechos</h2>

        <div className="review-grid">
          <Review text="Excelente atención, explicó todo con mucha claridad." name="Paciente verificado" />
          <Review text="Muy profesional y puntual. Me sentí en confianza." name="Paciente verificado" />
          <Review text="El consultorio está limpio y la atención fue excelente." name="Paciente verificado" />
        </div>
      </section>

      <section className="location" id="ubicacion">
        <div>
          <p className="section-label">Ubicación</p>
          <h2>Visítanos</h2>
          <p>Agenda tu cita y acude al consultorio en el horario disponible.</p>
          <a href="https://maps.google.com" target="_blank">Abrir en Google Maps</a>
        </div>

        <iframe
          title="Mapa"
          src="https://www.google.com/maps?q=Guadalajara,Jalisco&output=embed"
          loading="lazy"
        ></iframe>
      </section>

      <section className="cta">
        <h2>Agenda tu consulta hoy</h2>
        <p>Escríbenos por WhatsApp para confirmar disponibilidad.</p>
        <a href={whatsapp} target="_blank">Agendar por WhatsApp</a>
      </section>

      <footer>
        <h3>Clínica Vital</h3>
        <p>Atención médica profesional y cercana.</p>
        <p>© 2026 Clínica Vital. Todos los derechos reservados.</p>
      </footer>

      <a className="whatsapp" href={whatsapp} target="_blank">💬</a>
    </div>
  );
}

function Service({ title, text }) {
  return (
    <div className="service-card">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Review({ text, name }) {
  return (
    <div className="review">
      <div>⭐⭐⭐⭐⭐</div>
      <p>“{text}”</p>
      <strong>- {name}</strong>
    </div>
  );
}