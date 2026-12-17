import { Link } from "react-router-dom";
import { FileText, ShieldCheck, ArrowLeft, Scale } from "lucide-react";
import "./TermsAndConditions.css";

export function TermsAndConditions() {
  const sections = [
    {
      id: "aceptacion",
      title: "1. Aceptación de los Términos",
      content:
        "Al acceder, navegar y utilizar la plataforma web Relatos de Papel, aceptas cumplir con los presentes Términos y Condiciones. Si no estás de acuerdo con alguna de estas disposiciones, te recomendamos abstenerte de utilizar nuestros servicios.",
    },
    {
      id: "cuenta",
      title: "2. Registro y Cuenta de Usuario",
      content:
        "Para realizar compras de libros físicos o acceder a ediciones digitales, es indispensable contar con una cuenta activa en la plataforma. Eres responsable de mantener la confidencialidad de tus credenciales de acceso y de todas las actividades que ocurran bajo tu perfil.",
    },
    {
      id: "productos",
      title: "3. Catálogo, Precios y Disponibilidad",
      content:
        "Todos los libros publicados en Relatos de Papel muestran su formato disponible (físico o digital), descripción y precio correspondiente. Nos reservamos el derecho de actualizar precios, promociones y existencias sin previo aviso, respetando siempre las condiciones vigentes al momento de confirmar tu pedido.",
    },
    {
      id: "pagos",
      title: "4. Proceso de Compra y Pagos",
      content:
        "Las compras se gestionan únicamente desde la ficha detallada de cada obra y se finalizan a través de nuestra pasarela de pago segura. Una vez confirmado el pago, recibirás el resumen de tu orden en el historial de tu perfil.",
    },
    {
      id: "envios",
      title: "5. Envíos y Entrega de Libros Digitales",
      content:
        "Los libros en formato físico se despachan a la dirección registrada en tu cuenta dentro de los plazos informados al finalizar la compra. Los libros digitales (e-books) quedan habilitados de manera inmediata tras la confirmación de la transacción.",
    },
    {
      id: "propiedad",
      title: "6. Propiedad Intelectual",
      content:
        "Todo el contenido de la plataforma —incluyendo logotipos, diseño gráfico, textos curatoriales, reseñas y obras literarias— está protegido por las leyes de derechos de autor y propiedad intelectual. Queda prohibida su reproducción o distribución no autorizada.",
    },
  ];

  return (
    <section className="terms-page" aria-labelledby="terms-title">
      <div className="terms-container">
        {/* Navegación superior */}
        <div className="terms-topbar">
          <Link to="/" className="terms-back-link">
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
        </div>

        {/* Tarjeta principal del documento */}
        <article className="terms-card">
          <header className="terms-header">
            <div className="terms-header__icon">
              <Scale size={26} strokeWidth={1.85} />
            </div>
            <span className="terms-header__eyebrow">Información Legal</span>
            <h1 id="terms-title" className="terms-header__title">
              Términos y Condiciones de Uso
            </h1>
            <p className="terms-header__meta">
              Última actualización: Diciembre de 2026 • <strong>Relatos de Papel</strong>
            </p>
          </header>

          {/* Índice rápido */}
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

          {/* Cláusulas */}
          <div className="terms-content">
            {sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="terms-section">
                <h2>{sec.title}</h2>
                <p>{sec.content}</p>
              </section>
            ))}
          </div>

          {/* Nota de cierre */}
          <footer className="terms-footer">
            <div className="terms-footer__badge">
              <ShieldCheck size={18} />
              <span>
                ¿Tienes inquietudes sobre estas condiciones? Escríbenos a{" "}
                <strong>soporte@relatosdepapel.com</strong>
              </span>
            </div>
            <Link to="/nosotros" className="terms-footer__btn">
              Ir a Atención al Lector
            </Link>
          </footer>
        </article>
      </div>
    </section>
  );
}

export default TermsAndConditions;