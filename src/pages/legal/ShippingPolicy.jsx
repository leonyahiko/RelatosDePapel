import { Link } from "react-router-dom";
import { FileText, ShieldCheck, ArrowLeft, Truck } from "lucide-react";
import "./TermsAndConditions.css";

export function ShippingPolicy() {
  const sections = [
    {
      id: "cobertura",
      title: "1. Cobertura y Tiempos de Entrega",
      content:
        "Realizamos envíos de libros físicos a todo el territorio nacional desde nuestra sede principal. Los tiempos estimados de entrega oscilan entre 2 y 5 días hábiles en ciudades principales, y entre 5 y 8 días hábiles en destinos especiales.",
    },
    {
      id: "costos",
      title: "2. Costos de Envío",
      content:
        "El costo de despacho se calcula automáticamente antes de confirmar tu compra. Todos los pedidos superiores al monto promocional vigente (o señalados con envío gratuito) cuentan con despacho sin costo adicional.",
    },
    {
      id: "ebooks",
      title: "3. Entrega Inmediata de Libros Digitales",
      content:
        "Los libros adquiridos en formato digital (E-book) no tienen costo de envío y quedan disponibles de forma instantánea en tu cuenta de usuario una vez aprobada la transacción.",
    },
    {
      id: "seguimiento",
      title: "4. Seguimiento de tu Pedido",
      content:
        "Puedes consultar el estado actualizado de tus compras recientes (Procesando, En camino o Entregado) directamente desde la sección Mi Perfil dentro de tu cuenta.",
    },
    {
      id: "devoluciones",
      title: "5. Cambios, Garantías y Devoluciones",
      content:
        "Si recibes un ejemplar físico con defectos de impresión o daños ocasionados durante el transporte, cuentas con un plazo de 15 días calendario para solicitar el cambio sin costo adicional a través de nuestro canal de atención al lector.",
    },
  ];

  return (
    <section className="terms-page" aria-labelledby="shipping-title">
      <div className="terms-container">
        <div className="terms-topbar">
          <Link to="/" className="terms-back-link">
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
        </div>

        <article className="terms-card">
          <header className="terms-header">
            <div className="terms-header__icon">
              <Truck size={26} strokeWidth={1.85} />
            </div>
            <span className="terms-header__eyebrow">Logística y Garantía</span>
            <h1 id="shipping-title" className="terms-header__title">
              Política de Envíos y Devoluciones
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
                ¿Necesitas ayuda con un envío o cambio? Escríbenos a{" "}
                <strong>envios@relatosdepapel.com</strong>
              </span>
            </div>
            <Link to="/perfil" className="terms-footer__btn">
              Ver mis pedidos
            </Link>
          </footer>
        </article>
      </div>
    </section>
  );
}

export default ShippingPolicy;