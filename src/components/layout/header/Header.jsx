import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../../ui/Logo/Logo';
import { itemsMenu } from '../../../utils/itemsMenu';
import { Search, ShoppingCart, User } from 'lucide-react';
import { useAuth } from '../../../pages/perfil/context/AuthContext';
import './Header.css';

const Header = ({ cartCount = 0 }) => {
  const [lang, setLang] = useState('es');
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // Leemos la sesión real desde el contexto de tu compañero
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Función para manejar la búsqueda rápida hacia la vista principal
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/principal?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  // Función para alternar el idioma entre español e inglés
  const toggleLanguage = () => {
    setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  return (
    <header className="header">
      <div className="header__container">
        {/* 1. Logo */}
        <Logo />

        {/* 2. Navegación principal */}
        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__menu">
            {itemsMenu[lang].map((item) => (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className="header__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3. Buscador rápido */}
        <form className="header__search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder={lang === 'es' ? 'Buscar título del libro...' : 'Search book title...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="header__search-input"
            aria-label="Buscar libros"
          />
          <button type="submit" className="header__search-btn" aria-label="Buscar">
            <Search size={16} className="header__colors" strokeWidth={2.5} />
          </button>
        </form>

        {/* 4. Utilidades: Idioma, Cuenta y Carrito */}
        <div className="header__actions">
          {/* Selector de idioma */}
          <button
            onClick={toggleLanguage}
            className="header__lang-btn"
            title="Cambiar idioma"
          >
            {lang.toUpperCase()}
          </button>

          {/* Acceso de usuario conectado a AuthContext */}
          <Link
            to={isAuthenticated ? '/perfil' : '/login'}
            className="header__action-link"
            title={isAuthenticated ? 'Mi Perfil' : 'Iniciar Sesión'}
          >
            <User size={16} className="header__colors" strokeWidth={2.5} />
            <span className="header__action-text">
              {isAuthenticated ? user.firstName : (lang === 'es' ? 'Ingresar' : 'Login')}
            </span>
          </Link>

          {/* Carrito con contador en todo momento */}
          <Link to="/checkout" className="header__cart" aria-label="Ver carrito">
            <ShoppingCart size={18} className="header__colors" strokeWidth={2.5} />
            <span className="header__cart-badge">{cartCount}</span>
          </Link>

          {/* Botón hamburguesa móvil */}
          <button
            className="header__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;