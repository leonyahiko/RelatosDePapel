import { Link } from 'react-router-dom';
import { BookOpen, Mail, MapPin, Phone, ShieldCheck, CreditCard } from 'lucide-react';
import './Footer.css';
import { useScrollReveal } from "../../../hooks/useScrollReveal"

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const { elementRef, isVisible } = useScrollReveal();

  return (
    <footer ref={elementRef} className={`footer reveal ${isVisible ? 'reveal--visible' : ''}`} >
      <div className="footer__container">
        {/* Bloque superior: 4 columnas en escritorio */}
        <div className="footer__grid">
          {/* Columna 1: Marca y descripción */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <div className="footer__logo-icon">
                <BookOpen size={20} />
              </div>
              <span className="footer__logo-text">Relatos de Papel</span>
            </Link>

            <p className="footer__tagline">
              Tu librería de confianza en formato físico y digital. Historias curadas para
              acompañarte en cualquier lugar.
            </p>

            {/* Métodos de pago seguros */}
            <div className="footer__payments">
              <span className="footer__payments-label">
                <ShieldCheck size={15} className="footer__shield-icon" /> Pagos 100% seguros:
              </span>
              <div className="footer__payment-badges">
                <span className="footer__pay-badge">
                  <CreditCard size={13} /> Visa / Mastercard
                </span>
                <span className="footer__pay-badge">PayPal</span>
                <span className="footer__pay-badge">Stripe</span>
              </div>
            </div>
          </div>

          {/* Columna 2: Explorar */}
          <div className="footer__col">
            <h3 className="footer__heading">Explorar</h3>
            <ul className="footer__list">
              <li><Link to="/">Inicio (Landing)</Link></li>
              <li><Link to="/catalogo">Catálogo Principal</Link></li>
              <li><Link to="/nosotros">Contáctanos </Link></li>
              <li><Link to="/novedades">Novedades</Link></li>
            </ul>
          </div>

          {/* Columna 3: Mi Cuenta */}
          <div className="footer__col">
            <h3 className="footer__heading">Mi Cuenta</h3>
            <ul className="footer__list">
              <li><Link to="/login">Iniciar Sesión</Link></li>
              <li><Link to="/perfil">Mi Perfil y Pedidos</Link></li>
              <li><Link to="/carrito">Carrito de Compras</Link></li>
            </ul>
          </div>

          {/* Columna 4: Atención al Lector */}
          <div className="footer__col">
            <h3 className="footer__heading">Atención al Lector</h3>
            <ul className="footer__contact-list">
              <li>
                <Mail size={15} className="footer__contact-icon" />
                <span>soporte@relatosdepapel.com</span>
              </li>
              <li>
                <Phone size={15} className="footer__contact-icon" />
                <span>+57 (601) 555-0192</span>
              </li>
              <li>
                <MapPin size={15} className="footer__contact-icon" />
                <span>Envíos nacionales e internacionales</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior: Copyright y enlaces legales */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} <strong>Relatos de Papel</strong>. Todos los derechos reservados.
          </p>
          <div className="footer__legal">
            <Link to="/privacidad">Política de Privacidad</Link>
            <Link to="/terminos">Términos y Condiciones</Link>
            <Link to="/envios">Política de Envíos y Devoluciones</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;