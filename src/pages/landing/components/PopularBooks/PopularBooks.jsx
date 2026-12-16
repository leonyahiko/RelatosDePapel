import { Link } from 'react-router-dom';
import { Star, Flame, ArrowRight } from 'lucide-react';
import odisea from "../../../../assets/images/genero/lo.jpg"
import noches from "../../../../assets/images/genero/mun.jpg"
import soledad from "../../../../assets/images/genero/cas.jpg"
import { useScrollReveal } from '../../../../hooks/useScrollReveal';
import './PopularBooks.css';

export const PopularBooks = ({ books }) => {
  const { elementRef, isVisible } = useScrollReveal();
  const popularList = books || [
    {
      id: 101,
      title: 'Cien años de soledad',
      author: 'Gabriel García Márquez',
      category: 'Realismo Mágico',
      format: 'Físico & E-book',
      rating: 4.9,
      reviewsCount: 540,
      price: 55000,
      badge: '#1 Más vendido',
      coverColor: '#1E2E5C', // Color de respaldo si no hay imagen aún
      coverUrl: soledad,
    },
    {
      id: 102,
      title: 'Las mil y una noches',
      author: 'Anónimo (Compilación Clásica)',
      category: 'Cuentos Clásicos',
      format: 'Físico',
      rating: 4.8,
      reviewsCount: 312,
      price: 49000,
      badge: 'Edición Ilustrada',
      coverColor: '#C87D65',
      coverUrl: noches,
    },
    {
      id: 103,
      title: 'La Odisea',
      author: 'Homero',
      category: 'Épica Clásica',
      format: 'Físico & E-book',
      rating: 4.9,
      reviewsCount: 428,
      price: 42000,
      badge: 'Imprescindible',
      coverColor: '#24423A',
      coverUrl: odisea,
    },
  ];

  const formatPrice = (value) =>
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section ref={elementRef} className={`popular reveal ${isVisible ? 'reveal--visible' : ''}`} aria-labelledby="popular-title">
      <div className="popular__container">
        {/* Encabezado de la sección */}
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

        {/* Grilla de 3 libros */}
        <div className="popular__grid">
          {popularList.map((book) => (
            <article key={book.id} className="popular-card">
              {/* Etiqueta superior */}
              <span className="popular-card__badge">{book.badge}</span>

              {/* Contenedor de portada */}
              <Link to={`/libro/${book.id}`} className="popular-card__media">
                <div
                  className="popular-card__cover-placeholder"
                  style={{ backgroundColor: book.coverColor }}
                >
                  <img
                    src={book.coverUrl}
                    alt={`Portada de ${book.title}`}
                    className="popular-card__cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <span className="popular-card__fallback-title">{book.title}</span>
                </div>
              </Link>

              {/* Información del libro */}
              <div className="popular-card__body">
                <div className="popular-card__meta">
                  <span className="popular-card__format">{book.format}</span>
                  <span className="popular-card__category">{book.category}</span>
                </div>

                <h3 className="popular-card__title">
                  <Link to={`/libro/${book.id}`}>{book.title}</Link>
                </h3>
                <p className="popular-card__author">{book.author}</p>

                {/* Valoración */}
                <div className="popular-card__rating">
                  <Star size={15} fill="#E58E26" color="#E58E26" />
                  <span className="popular-card__score">{book.rating}</span>
                  <span className="popular-card__reviews">({book.reviewsCount} reseñas)</span>
                </div>

                {/* Pie de tarjeta: Precio y enlace al detalle */}
                <div className="popular-card__footer">
                  <span className="popular-card__price">{formatPrice(book.price)}</span>
                  <Link to={`/libro/${book.id}`} className="popular-card__btn">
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