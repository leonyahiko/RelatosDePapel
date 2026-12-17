import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../../../hooks/useScrollReveal';
import './BookOfTheMonth.css';
import books from "../../../../data/books.json"

export const BookOfTheMonth = ({ book }) => {
  // Datos por defecto basados en tu diseño (puedes pasarlos por props desde tu mock data)

  const { elementRef, isVisible } = useScrollReveal();

  const book4 = books.find((item) => item.id === "book-004");
  
  const featuredBook = book || {
  id: book4.id,
  title: book4.title,
  author: book4.author,
  rating: book4.rating,
  reviewsCount: 240, // No está en el JSON, se mantiene fijo o dinámico
  synopsis: book4.description,
  tags: [book4.genre, 'Destacado'], // Aprovechas el campo 'genre' del JSON
  price: book4.price,
  formatLabel: 'Formato: Físico & Digital',
  coverUrl: book4.image
};

const formattedPrice = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
}).format(featuredBook.price);

  return (
    <section ref={elementRef} className={`botm reveal ${isVisible ? 'reveal--visible' : ''}`} aria-labelledby="botm-title">
      <div className="botm__card">
        {/* Etiqueta superior en móvil */}
        <span className="botm__badge botm__badge--mobile">
          <Star size={14} fill="#E58E26" color="#E58E26" /> Libro del Mes
        </span>

        {/* Columna Izquierda: Portada y formato */}
        <div className="botm__media">
          <div className="botm__cover-wrapper">
            <img
              src={featuredBook.coverUrl}
              alt={`Portada de ${featuredBook.title}`}
              className="botm__cover"
            />
          </div>
          <span className="botm__format-pill">{featuredBook.formatLabel}</span>
        </div>

        {/* Columna Derecha: Información del libro */}
        <div className="botm__content">
          <span className="botm__badge botm__badge--desktop">
            <Star size={14} fill="#E58E26" color="#E58E26" /> Libro del Mes
          </span>

          <h2 id="botm-title" className="botm__title">
            {featuredBook.title}
          </h2>
          <p className="botm__author">Por {featuredBook.author}</p>

          {/* Calificación */}
          <div className="botm__rating">
            <div className="botm__stars" aria-label={`Calificación de ${featuredBook.rating} sobre 5`}>
              {[...Array(5)].map((_, index) => (
                <Star key={index} size={16} fill="#E58E26" color="#E58E26" />
              ))}
            </div>
            <span className="botm__rating-score">{featuredBook.rating}</span>
            <span className="botm__rating-count">({featuredBook.reviewsCount} reseñas)</span>
          </div>

          {/* Sinopsis */}
          <p className="botm__synopsis">{featuredBook.synopsis}</p>

          {/* Etiquetas */}
          <div className="botm__tags">
            {featuredBook.tags.map((tag, index) => (
              <span key={index} className="botm__tag">
                {tag}
              </span>
            ))}
          </div>

          {/* Precio */}
          <div className="botm__price-block">
            <span className="botm__price">{formattedPrice} COP</span>
            <span className="botm__shipping">Envío gratis incluido</span>
          </div>

          {/* Botones de acción (Redirige a la vista de detalle del libro) */}
          <div className="botm__actions">
            <Link to={`/libro/${featuredBook.id}`} className="botm__btn botm__btn--primary">
              Comprar
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookOfTheMonth;