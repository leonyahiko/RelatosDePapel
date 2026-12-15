import "./BookCard.css"
import { StarRating } from "../../../../components/ui/Stars/Stars"
import { Link } from "react-router-dom"

const BookCard = ({ book }) => {
  return (
    <article className="book-card">

      <div className="book-card__cover">
        <img
          src={book.image}  alt={book.title}
            loading="lazy"
        />
      </div>

      <div className="book-card__content">

        <span className="book-card__genre">
            {book.genre}
        </span>

        <h3 className="book-card__title">
            {book.title}
        </h3>

        <p className="book-card__author">
          {book.author}
        </p>

        <div className="book-card__rating">
            <StarRating value={book.rating} />
            <span>{book.rating}</span>
        </div>

        <p className="book-card__price">
            {book.price.toFixed(2)} €
        </p>

        <p className={book.stock > 0 ? "book-card__available" : "book-card__unavailable" }>
          {book.stock > 0 ? "Disponible" : "Agotado"}
        </p>

        <Link to={`/libro/${book.id}`} className="book-card__button"> 
            Ver ficha
        </Link>

      </div>
    </article>
  )
}

export default BookCard