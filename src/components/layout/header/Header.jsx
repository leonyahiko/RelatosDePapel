import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../../ui/Logo/Logo';
import { itemsMenu } from '../../../utils/itemsMenu';
import { Search, ShoppingCartPlus, User } from 'lucide-react';
import { useAuth } from '../../../pages/perfil/context/AuthContext';
import './Header.css';

 const Header = ({ cartCount = 0, language, onLanguageChange }) => {
  const [localLanguage, setLocalLanguage] = useState('es');
  const lang = language ?? localLanguage;
  const [searchTerm, setSearchTerm] = useState('');                   // Estado para el término de búsqueda
  const [menuOpen, setMenuOpen] = useState(false);                    // Estado para el menú hamburguesa en móvil
  const navigate = useNavigate();                                    // Hook de React Router para navegar programáticamente
  const { user, isAuthenticated} = useAuth();

  // Función para manejar la búsqueda rápida hacia la vista catalogo Cambio hecho por Fabian
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/catalogo?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  // Función para alternar el idioma entre español e inglés
  const toggleLanguage = () => {
    const next = lang === 'es' ? 'en' : 'es';
    setLocalLanguage(next);
    onLanguageChange?.(next);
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
            aria-label={lang === 'es' ? 'Buscar libros' : 'Search books'}
          />
          <button type="submit" className="header__search-btn" aria-label={lang === 'es' ? 'Buscar' : 'Search'}>
            <Search size={16} className="header__colors" strokeWidth={3} />
          </button>
        </form>

        {/* 4. Utilidades: Idioma, Cuenta y Carrito */}
        <div className="header__actions">
          {/* Selector de idioma */}
          <button
            onClick={toggleLanguage}
            className="header__lang-btn"
            title={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
          >
            {lang.toUpperCase()}
          </button>

          {/* Acceso de usuario conectado a AuthContext */}
          <Link
            to={isAuthenticated ? '/perfil' : '/login'}
            className="header__action-link"
            title={isAuthenticated ? (lang === 'es' ? 'Mi Cuenta' : 'My account') : (lang === 'es' ? 'Iniciar Sesión' : 'Sign in')}
          >
            <User size={16} className="header__colors" strokeWidth={3} /> <span className="header__action-text">{isAuthenticated && user?.firstName ? user.firstName : (lang === 'es' ? 'Ingresar' : 'Sign in')}</span>
          </Link>

          {/* Carrito con contador en todo momento */}
          <Link to="/carrito" className="header__cart" aria-label={lang === 'es' ? 'Ver carrito' : 'View cart'}>
            <ShoppingCartPlus size={16} className="header__colors" strokeWidth={3} />
            <span className="header__cart-badge">{cartCount}</span>
          </Link>

          {/* Botón hamburguesa móvil */}
          <button
            className="header__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={lang === 'es' ? 'Abrir menú' : 'Open menu'}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
