import { useState } from 'react';
import { BookOpenCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { Novedad } from "../../../../components/ui/Info/Novedad"
import { useScrollReveal } from "../../../../hooks/useScrollReveal.js"
import './Comunidad.css';

export const Comunidad = () => {
  const { elementRef, isVisible } = useScrollReveal();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !email.includes('@')) {
      setError('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className={`club reveal ${isVisible ? 'reveal--visible' : ''}`} ref={elementRef} aria-labelledby="club-title">
      <div className="club__banner">
        {/* Columna Izquierda: Propuesta de valor */}
        <div className="club__info">
            <Novedad text={"Comunidad Relatos de Papel"} estilo='destacado' icon={<Sparkles size={14} />} />
          <h2 id="club-title" className="club__title">
            Únete a nuestro Club de Lectura
          </h2>

          <p className="club__description">
            Recibe cada mes recomendaciones, acceso anticipado a lanzamientos, 
            descuentos exclusivos y participa en debates con otros lectores.
          </p>

          <ul className="club__perks">
            <li>
              <BookOpenCheck size={16} className="club__perk-icon" />
              <span>15% de descuento en tu primera compra</span>
            </li>
            <li>
              <BookOpenCheck size={16} className="club__perk-icon" />
              <span>Encuentros virtuales con autores invitados</span>
            </li>
          </ul>
        </div>

        {/* Columna Derecha: Formulario de suscripción */}
        <div className="club__action-box">
          {subscribed ? (
            <div className="club__success" role="status">
              <CheckCircle2 size={32} className="club__success-icon" />
              <h3>¡Bienvenido al club!</h3>
              <p>Hemos enviado tu cupón de bienvenida a tu correo electrónico.</p>
              <button
                type="button"
                className="club__reset-btn"
                onClick={() => setSubscribed(false)}
              >
                Registrar otro correo
              </button>
            </div>
          ) : (
            <form className="club__form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="club-email" className="club__label">
                Tu correo electrónico
              </label>
              <div className="club__input-group">
                <input
                  id="club-email"
                  type="email"
                  placeholder="lector@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="club__input"
                  required
                />
                <button type="submit" className="club__submit">
                  Unirme ahora
                </button>
              </div>
              {error && <span className="club__error">{error}</span>}
              <p className="club__privacy">
                Sin spam. Puedes darte de baja en cualquier momento.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Comunidad;