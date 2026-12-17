import { Link } from 'react-router-dom';
import { Star, Flame, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../../../hooks/useScrollReveal';
import libros from '../../../../data/books.json';
import './PopularBooks.css';

export const PopularBooks = ({ book }) => {
  const book96 = libros.find((item) => item.id === 'book-096') || {};
  const book100 = libros.find((item) => item.id === 'book-100') || {};
  const book85 = libros.find((item) => item.id === 'book-085') || {};

  const { elementRef, isVisible } = useScrollReveal();

  const popularList = book || [
    {
      id: book96.id,
      title: book96.title,
      author: book96.author,
      category: book96.genre,
      format: book96.format || 'Físico & E-book',
      rating: book96.rating,
      reviewsCount: book96.reviewsCount || 128,
      price: book96.price,
      currency: book96.currency || 'EUR',
      badge: book96.badge || '#1 Más vendido',
      coverColor: '#1E2E5C',
      coverUrl: book96.image, // <-- Propiedad real en books.json
    },
    {
      id: book100.id,
      title: book100.title,
      author: book100.author,
      category: book100.genre,
      format: book100.format || 'Físico & E-book',
      rating: book100.rating,
      reviewsCount: book100.reviewsCount || 215,
      price: book100.price,
      currency: book100.currency || 'EUR',
      badge: book100.badge || 'Favorito del público',
      coverColor: '#C87D65',
      coverUrl: book100.image, // <-- Propiedad real en books.json
    },
    {
      id: book85.id,
      title: book85.title,
      author: book85.author,
      category: book85.genre,
      format: book85.format || 'Físico',
      rating: book85.rating,
      reviewsCount: book85.reviewsCount || 94,
      price: book85.price,
      currency: book85.currency || 'EUR',
      badge: book85.badge || 'Imprescindible',
      coverColor: '#24423A',
      coverUrl: book85.image, // <-- Propiedad real en books.json
    },
  ];

  const formatPrice = (value, currency = 'EUR') =>
    new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency,
    }).format(value);

  return (
    <section
      ref={elementRef}
      className={`popular reveal ${isVisible ? 'reveal--visible' : ''}`}
      aria-labelledby="popular-title"
    >
      <div className="popular__container">
        <div className="popular__header">
          <div>
            <span className="popular__eyebrow">
              <Flame size={15} /> Tendencia en Relatos de Papel
            </span>
            <h2 id="popular-title" className="popular__title">
              Libros Populares
            </h2>
          </div>

          <Link to="/principal" className="popular__view-all">
            Ver catálogo completo <ArrowRight size={16} />
          </Link>
        </div>

        <div className="popular__grid">
          {popularList.map((item) => (
            <article key={item.id} className="popular-card">
              <span className="popular-card__badge">{item.badge}</span>

              <Link to={`/libro/${item.id}`} className="popular-card__media">
                <div
                  className="popular-card__cover-placeholder"
                  style={{ backgroundColor: item.coverColor }}
                >
                  <img
                    src={item.coverUrl}
                    alt={`Portada de ${item.title}`}
                    className="popular-card__cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <span className="popular-card__fallback-title">{item.title}</span>
                </div>
              </Link>

              <div className="popular-card__body">
                <div className="popular-card__meta">
                  <span className="popular-card__format">{item.format}</span>
                  <span className="popular-card__category">{item.category}</span>
                </div>

                <h3 className="popular-card__title">
                  <Link to={`/libro/${item.id}`}>{item.title}</Link>
                </h3>
                <p className="popular-card__author">{item.author}</p>

                <div className="popular-card__rating">
                  <Star size={15} fill="#E58E26" color="#E58E26" />
                  <span className="popular-card__score">{item.rating}</span>
                  <span className="popular-card__reviews">({item.reviewsCount} reseñas)</span>
                </div>

                <div className="popular-card__footer">
                  <span className="popular-card__price">
                    {formatPrice(item.price, item.currency)}
                  </span>
                  <Link to={`/libro/${item.id}`} className="popular-card__btn">
                    Ver detalles
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularBooks;