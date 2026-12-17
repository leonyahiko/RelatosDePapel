import { useState } from "react";
import {
  BookOpen,
  Globe,
  HeartHandshake,
  Award,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./AboutContact.css";

export function AboutContact() {

  const { elementRef, isVisible } = useScrollReveal();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const pillars = [
    {
      id: 1,
      icon: BookOpen,
      title: "Curaduría Literaria",
      description:
        "Seleccionamos obras inolvidables cuidando cada edición, desde clásicos universales hasta voces contemporáneas.",
      variant: "blue",
    },
    {
      id: 2,
      icon: Globe,
      title: "Lectura Sin Fronteras",
      description:
        "Conectamos tu pasión por los libros con envíos seguros a todo el país y acceso inmediato en formato digital.",
      variant: "amber",
    },
    {
      id: 3,
      icon: HeartHandshake,
      title: "Cercanía Lectora",
      description:
        "Acompañamos cada recomendación y resolvemos tus inquietudes de forma rápida, humana y transparente.",
      variant: "blue",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.includes("@") ||
      !formData.message.trim()
    ) {
      setError("Por favor, completa tu nombre, un correo válido y tu mensaje.");
      return;
    }

    setError("");
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section ref={elementRef} className={`about-contact reveal ${isVisible ? 'reveal--visible' : ''}`} aria-labelledby="about-contact-title">
      <div className="about-contact__container">
        {/* =========================================
            SECCIÓN 1: QUIÉNES SOMOS
           ========================================= */}
        <div className="about-block">
          <div className="about-block__header">
            <span className="about-block__eyebrow">
              <Award size={15} /> Quiénes Somos
            </span>
            <h1 id="about-contact-title" className="about-block__title">
              Historias que trascienden el papel
            </h1>
            <p className="about-block__lead">
              En <strong>Relatos de Papel</strong> creemos que cada libro es una puerta hacia
              nuevas ideas y emociones. Combinamos la tradición de la librería independiente con la
              comodidad digital para acercar grandes lecturas a cada rincón.
            </p>
          </div>

          <div className="about-block__pillars">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.id} className="pillar-card">
                  <div
                    className={`pillar-card__icon ${
                      pillar.variant === "amber"
                        ? "pillar-card__icon--amber"
                        : "pillar-card__icon--blue"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.85} />
                  </div>
                  <h2 className="pillar-card__title">{pillar.title}</h2>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        {/* =========================================
            SECCIÓN 2: CONTÁCTANOS
           ========================================= */}
        <div className="contact-block" id="contacto">
          {/* Columna Izquierda: Datos de contacto */}
          <div className="contact-info">
            <span className="contact-info__eyebrow">Atención al Lector</span>
            <h2 className="contact-info__title">¿Tienes alguna duda? Contáctanos</h2>
            <p className="contact-info__subtitle">
              Escríbenos si buscas un título especial, necesitas ayuda con un pedido o quieres
              compartir tus sugerencias literarias.
            </p>

            <ul className="contact-info__list">
              <li>
                <div className="contact-info__icon-box">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-info__label">Correo electrónico</span>
                  <span className="contact-info__value">soporte@relatosdepapel.com</span>
                </div>
              </li>

              <li>
                <div className="contact-info__icon-box">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="contact-info__label">Teléfono y WhatsApp</span>
                  <span className="contact-info__value">+57 (604) 555-0192</span>
                </div>
              </li>

              <li>
                <div className="contact-info__icon-box">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-info__label">Ubicación principal</span>
                  <span className="contact-info__value">Bogotá, Colombia — Envíos a nivel nacional e internacional</span>
                </div>
              </li>

              <li>
                <div className="contact-info__icon-box">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="contact-info__label">Horario de atención</span>
                  <span className="contact-info__value">Lunes a sábado: 8:00 a. m. – 6:00 p. m.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Columna Derecha: Formulario de contacto */}
          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success" role="status">
                <CheckCircle2 size={40} className="contact-success__icon" />
                <h3>¡Mensaje enviado con éxito!</h3>
                <p>
                  Gracias por escribir a <strong>Relatos de Papel</strong>. Nuestro equipo te
                  responderá muy pronto a tu correo electrónico.
                </p>
                <button
                  type="button"
                  className="contact-success__btn"
                  onClick={() => setSubmitted(false)}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h3 className="contact-form__heading">Envíanos un mensaje</h3>

                {error && (
                  <div className="contact-form__error" role="alert">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label htmlFor="contact-name" className="contact-form__label">
                      Nombre completo *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Ej. Camila Restrepo"
                      value={formData.name}
                      onChange={handleChange}
                      className="contact-form__input"
                      required
                    />
                  </div>

                  <div className="contact-form__group">
                    <label htmlFor="contact-email" className="contact-form__label">
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="camila@ejemplo.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="contact-form__input"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form__group">
                  <label htmlFor="contact-subject" className="contact-form__label">
                    Asunto
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Consulta sobre disponibilidad o pedido"
                    value={formData.subject}
                    onChange={handleChange}
                    className="contact-form__input"
                  />
                </div>

                <div className="contact-form__group">
                  <label htmlFor="contact-message" className="contact-form__label">
                    Mensaje *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    value={formData.message}
                    onChange={handleChange}
                    className="contact-form__textarea"
                    required
                  />
                </div>

                <button type="submit" className="contact-form__submit">
                  Enviar mensaje <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutContact;