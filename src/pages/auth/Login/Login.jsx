import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { BookOpen, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../../perfil/context/AuthContext.jsx';
import loginBg from '../../../assets/images/login-bg.jpg';
import './Login.css';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Si venía de una ruta protegida (ej. /checkout), regresa allí; si no, va a /perfil
  const destination = location.state?.from || '/perfil';

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes('@') || password.length < 4) {
      setError('Ingresa un correo válido y una contraseña de al menos 4 caracteres.');
      return;
    }

    // Conectado al AuthContext de tu compañero (valida el email en users.json)
    const success = login(email);
    if (success) {
      setError('');
      navigate(destination, { replace: true });
    } else {
      setError('No encontramos ninguna cuenta registrada con ese correo electrónico.');
    }
  };

  return (
    <section className="login-page" style={{
    backgroundImage: `linear-gradient(rgba(244, 245, 247, 0.35), rgba(244, 245, 247, 0.45)), url(${loginBg})`,
  }}>
      <div className="login-card">
        {/* Cabecera */}
        <div className="login-card__header">
          <div className="login-card__logo">
            <BookOpen size={24} />
          </div>
          <h1 className="login-card__title">Bienvenido de nuevo</h1>
          <p className="login-card__subtitle">
            Ingresa a tu cuenta de <strong>Relatos de Papel</strong> para gestionar tus pedidos y realizar compras.
          </p>
        </div>

        {/* Alerta de error si aplica */}
        {error && (
          <div className="login-card__error" role="alert">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Formulario */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="login-form__group">
            <label htmlFor="email" className="login-form__label">
              Correo electrónico
            </label>
            <div className="login-form__input-wrapper">
              <Mail size={18} className="login-form__icon" />
              <input
                id="email"
                type="email"
                placeholder="camila.restrepo@relatosdepapel.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-form__input"
                required
              />
            </div>
          </div>

          <div className="login-form__group">
            <label htmlFor="password" className="login-form__label">
              Contraseña
            </label>
            <div className="login-form__input-wrapper">
              <Lock size={18} className="login-form__icon" />
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-form__input"
                required
              />
            </div>
          </div>

          <button type="submit" className="login-form__submit">
            Iniciar Sesión <ArrowRight size={18} />
          </button>
        </form>

        {/* Nota informativa para pruebas */}
        <div className="login-card__footer">
          <p className="login-card__hint">
            * Ingresa con un correo registrado en <strong>users.json</strong> (ej. camila.restrepo@relatosdepapel.com).
          </p>
          <Link to="/principal" className="login-card__back-link">
            Volver a explorar libros
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Login;