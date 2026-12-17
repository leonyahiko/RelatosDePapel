import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Tag, Star, ArrowRight, BookOpen } from "lucide-react";
import books from "../../data/books.json";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./Novedades.css";

export function Novedades() {
  const { elementRef, isVisible } = useScrollReveal();
  
  // 1. Los 3 libros más recientes (los últimos 3 elementos del JSON, ordenados del último hacia atrás)
  const latestBooks = useMemo(() => {
    return books.slice(-3).reverse();
  }, []);

  // 2. Los 3 libros más económicos de todo el catálogo
  const cheapestBooks = useMemo(() => {
    return [...books]
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);
  }, []);

   // Los 3 libros que casi se agotan (con stock > 0, ordenados de menor a mayor stock)
  const almostGoneBooks = useMemo(() => {
    return [...books]
      .filter((book) => book.stock > 0)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 3);
  }, []);

  // Formateador dinámico usando la moneda del JSON (EUR)
  const formatPrice = (price, currency = "EUR") =>
    new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency,
    }).format(price);

  return (
    <section ref={elementRef} className={`novedades-page reveal ${isVisible ? 'reveal--visible' : ''} `} aria-labelledby="novedades-title">
      <div className="novedades-container">
        {/* Banner superior */}
        <div className="novedades-hero">
          <span className="novedades-hero__pill">
            <Sparkles size={14} /> Novedades Literarias 2026
          </span>
          <h1 id="novedades-title" className="novedades-hero__title">
            Últimas novedades y lanzamientos
          </h1>
          <p className="novedades-hero__subtitle">
            Descubre las historias recién llegadas a nuestras estanterías y aprovecha las ediciones más accesibles del catálogo.
          </p>
          <Link to="/catalogo" className="novedades-hero__cta">
            Explorar catálogo completo <ArrowRight size={16} />
          </Link>
        </div>

        {/* Contenido principal: 3 Novedades (Izquierda) + 3 Más Económicos (Derecha) */}
        <div className="novedades-layout">
          {/* Sección Izquierda: Los 3 libros más recientes */}
          <div className="novedades-main">
            <div className="novedades-section-header">
              <h2>Recién llegados</h2>
              <span>Últimas {latestBooks.length} incorporaciones</span>
            </div>

            <div className="novedades-grid">
              {latestBooks.map((book) => (
                <article key={book.id} className="novedad-card">
                  <span className="novedad-card__badge">Novedad</span>

                  {/* Portada */}
                  <Link to={`/libro/${book.id}`} className="novedad-card__media">
                    <div className="novedad-card__cover-wrapper">
                      <img
                        src={book.image}
                        alt={`Portada de ${book.title}`}
                        className="novedad-card__cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <span className="novedad-card__fallback">{book.title}</span>
                    </div>
                  </Link>

                  {/* Información */}
                  <div className="novedad-card__body">
                    <div className="novedad-card__meta">
                      <span className="novedad-card__genre">{book.genre}</span>
                      <span className="novedad-card__stock">
                        {book.stock > 0 ? `${book.stock} disp.` : "Agotado"}
                      </span>
                    </div>

                    <h3 className="novedad-card__title">
                      <Link to={`/libro/${book.id}`}>{book.title}</Link>
                    </h3>
                    <p className="novedad-card__author">{book.author}</p>

                    <p className="novedad-card__desc">{book.description}</p>

                    {/* Calificación */}
                    <div className="novedad-card__rating">
                      <Star size={14} fill="#E58E26" color="#E58E26" />
                      <span>{book.rating.toFixed(1)}</span>
                    </div>

                    {/* Pie de tarjeta */}
                    <div className="novedad-card__footer">
                      <span className="novedad-card__price">
                        {formatPrice(book.price, book.currency)}
                      </span>
                      <Link to={`/libro/${book.id}`} className="novedad-card__btn">
                        Ver libro <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sección Derecha: Los 3 libros más económicos */}
          <aside className="novedades-sidebar" aria-labelledby="cheapest-title">
            <div className="novedades-sidebar__header">
              <div className="novedades-sidebar__title-group">
                <Tag size={18} className="novedades-sidebar__icon" />
                <h2 id="cheapest-title">Más económicos</h2>
              </div>
              <span className="novedades-sidebar__tag">Top 3 precios</span>
            </div>

            <p className="novedades-sidebar__intro">
              Lecturas destacadas al mejor precio de nuestra librería.
            </p>

            <ul className="cheapest-list">
              {cheapestBooks.map((book, index) => (
                <li key={book.id} className="cheapest-item">
                  <Link to={`/libro/${book.id}`} className="cheapest-item__link">
                    <div className="cheapest-item__thumb">
                      <img
                        src={book.image}
                        alt={book.title}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                      <BookOpen size={18} className="cheapest-item__thumb-icon" />
                    </div>

                    <div className="cheapest-item__info">
                      <span className="cheapest-item__rank">#{index + 1} Mejor precio</span>
                      <h3 className="cheapest-item__title">{book.title}</h3>
                      <span className="cheapest-item__author">{book.author}</span>
                      <span className="cheapest-item__price">
                        {formatPrice(book.price, book.currency)}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="novedades-sidebar__footer">
              <Link to="/catalogo" className="novedades-sidebar__all-btn">
                Ver todos los precios
              </Link>
            </div>
          </aside>
        </div>

        <div className="novedades-block novedades-block--urgent">
              <div className="novedades-section-header">
                <div className="novedades-urgent-title">

                  <h2>¡Casi agotados! Últimas unidades</h2>
                </div>
                <span>¡Asegura tu ejemplar antes de que vuelen!</span>
              </div>

              <div className="novedades-grid">
                {almostGoneBooks.map((book) => (
                  <article
                    key={`low-${book.id}`}
                    className="novedad-card novedad-card--urgent"
                  >
                    <span className="novedad-card__badge novedad-card__badge--urgent">
                      {book.stock === 1
                        ? "¡Último disponible!"
                        : `¡Solo quedan ${book.stock}!`}
                    </span>

                    <Link to={`/libro/${book.id}`} className="novedad-card__media novedad-card__media--urgent">
                      <div className="novedad-card__cover-wrapper">
                        <img
                          src={book.image}
                          alt={`Portada de ${book.title}`}
                          className="novedad-card__cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                        <span className="novedad-card__fallback">{book.title}</span>
                      </div>
                    </Link>

                    <div className="novedad-card__body">
                      <div className="novedad-card__meta">
                        <span className="novedad-card__genre">{book.genre}</span>
                        <span className="novedad-card__stock novedad-card__stock--low">
                          Stock bajo ({book.stock})
                        </span>
                      </div>

                      <h3 className="novedad-card__title">
                        <Link to={`/libro/${book.id}`}>{book.title}</Link>
                      </h3>
                      <p className="novedad-card__author">{book.author}</p>
                      <p className="novedad-card__desc">{book.description}</p>

                      <div className="novedad-card__rating">
                        <Star size={14} fill="#E58E26" color="#E58E26" />
                        <span>{book.rating.toFixed(1)}</span>
                      </div>

                      <div className="novedad-card__footer">
                        <span className="novedad-card__price">
                          {formatPrice(book.price, book.currency)}
                        </span>
                        <Link
                          to={`/libro/${book.id}`}
                          className="novedad-card__btn novedad-card__btn--urgent"
                        >
                          ¡Lo quiero! <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
      </div>
    </section>
  );
}

export default Novedades;