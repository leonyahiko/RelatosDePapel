import "./BookReviews.css"
import reviews from "../../../../data/reviews.json"
import users from "../../../../data/users.json"
import { StarRating } from "../../../../components/ui/Stars/Stars"

const BookReviews = ({ bookId }) => {
  const resenas = reviews.filter((r) => r.bookId === bookId)

  const nombreDe = (userId) => {
    const usuario = users.find((u) => u.id === userId)
    return usuario ? `${usuario.firstName} ${usuario.lastName}` : "Lector anónimo"
  }

  const formatearFecha = (fecha) =>
      new Date(`${fecha}T00:00:00`).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })

  return (
      <section className="resenas">
        <h2 className="resenas-titulo">Reseñas ({resenas.length})</h2>

        {resenas.length === 0 && <p>Este libro todavía no tiene reseñas.</p>}

        {resenas.map((r) => (
            <article key={r.id} className="resena">
              <div className="resena-cabecera">
                <strong>{nombreDe(r.userId)}</strong>
                <span className="resena-fecha">{formatearFecha(r.date)}</span>
              </div>
              <StarRating value={r.rating} />
              <p className="resena-comentario">{r.comment}</p>
            </article>
        ))}
      </section>
  )
}

export default BookReviews