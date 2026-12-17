import { Link } from "react-router-dom";
import { FileText, ShieldCheck, ArrowLeft, Lock } from "lucide-react";
import "./TermsAndConditions.css";

export function PrivacyPolicy() {
  const sections = [
    {
      id: "responsable",
      title: "1. Responsable del Tratamiento de Datos",
      content:
        "Relatos de Papel garantiza la protección y confidencialidad de los datos personales suministrados por nuestros lectores al registrarse, suscribirse al club de lectura o realizar pedidos en la plataforma.",
    },
    {
      id: "datos-recopilados",
      title: "2. Datos que Recopilamos",
      content:
        "Recopilamos únicamente la información necesaria para brindarte un servicio personalizado: nombre completo, correo electrónico, ciudad o dirección de entrega, preferencias literarias e historial de compras.",
    },
    {
      id: "finalidad",
      title: "3. Finalidad del Uso de la Información",
      content:
        "Tus datos se utilizan exclusivamente para procesar tus órdenes, gestionar el envío de libros físicos, habilitar el acceso a tus ediciones digitales, brindarte soporte y enviarte novedades si te suscribes voluntariamente.",
    },
    {
      id: "seguridad",
      title: "4. Seguridad y Pagos Protegidos",
      content:
        "Implementamos medidas técnicas de cifrado y validación para proteger tu cuenta. Relatos de Papel no almacena directamente los datos sensibles de tus tarjetas bancarias; estos se procesan mediante pasarelas certificadas.",
    },
    {
      id: "derechos",
      title: "5. Derechos del Usuario (ARCO)",
      content:
        "Como titular de tus datos, tienes derecho a conocer, actualizar, rectificar o solicitar la eliminación de tu información personal en cualquier momento enviando una solicitud a nuestro canal de soporte.",
    },
  ];

  return (
    <section className="terms-page" aria-labelledby="privacy-title">
      <div className="terms-container">
        <div className="terms-topbar">
          <Link to="/" className="terms-back-link">
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
        </div>

        <article className="terms-card">
          <header className="terms-header">
            <div className="terms-header__icon">
              <Lock size={26} strokeWidth={1.85} />
            </div>
            <span className="terms-header__eyebrow">Protección de Datos</span>
            <h1 id="privacy-title" className="terms-header__title">
              Política de Privacidad
            </h1>
            <p className="terms-header__meta">
              Última actualización: Diciembre de 2026 • <strong>Relatos de Papel</strong>
            </p>
          </header>

          <nav className="terms-index" aria-label="Índice de secciones">
            <span className="terms-index__label">
              <FileText size={15} /> Contenido del documento:
            </span>
            <ul className="terms-index__list">
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="terms-content">
            {sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="terms-section">
                <h2>{sec.title}</h2>
                <p>{sec.content}</p>
              </section>
            ))}
          </div>

          <footer className="terms-footer">
            <div className="terms-footer__badge">
              <ShieldCheck size={18} />
              <span>
                Para ejercer tus derechos sobre tus datos, contáctanos en{" "}
                <strong>privacidad@relatosdepapel.com</strong>
              </span>
            </div>
            <Link to="/nosotros" className="terms-footer__btn">
              Contactar Soporte
            </Link>
          </footer>
        </article>
      </div>
    </section>
  );
}

export default PrivacyPolicy;