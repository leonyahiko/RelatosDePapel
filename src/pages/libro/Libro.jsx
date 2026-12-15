import "./Libro.css"
import "../../components/ui/Button/Button.css" // NUEVO
import { useState } from "react" // NUEVO
import { useParams } from "react-router-dom"
import books from "../../data/books.json"
import { StarRating } from "../../components/ui/Stars/Stars"
import BookReviews from "./components/BookReviews/BookReviews"

const Libro = () => {
  const { id } = useParams()
  const libro = books.find((b) => b.id === id)
  const [cantidad, setCantidad] = useState(1) // NUEVO

  if (!libro) {
    return <p className="libro-no-encontrado">Libro no encontrado</p>
  }

  const precio = libro.price.toLocaleString("es-ES", {
    style: "currency",
    currency: libro.currency,
  })

  // NUEVO: reglas de la cantidad
  const agotado = libro.stock === 0
  const restar = () => setCantidad(Math.max(1, cantidad - 1))
  const sumar = () => setCantidad(Math.min(libro.stock, cantidad + 1))
  const anadir = () => alert(`Añadiste ${cantidad} de "${libro.title}" (pendiente conectar con el carrito)`)

  return (
      <>
      <section className="libro">
        <img src={libro.image} alt={`Portada de ${libro.title}`} className="libro-portada" />
        <div className="libro-info">
          <span className="libro-genero">{libro.genre}</span>
          <h1 className="libro-titulo">{libro.title}</h1>
          <p className="libro-autor">{libro.author}</p>

          <div className="libro-rating">
            <StarRating value={libro.rating} />
            <span>{libro.rating}</span>
          </div>

          <p className="libro-precio">{precio}</p>

          {/* NUEVO: disponibilidad */}
          <p className={agotado ? "libro-stock agotado" : "libro-stock"}>
            {agotado ? "Agotado" : `Disponible: ${libro.stock} unidades`}
          </p>

          {/* NUEVO: cantidad y botón */}
          {!agotado && (
              <div className="libro-cantidad">
                <button type="button" onClick={restar} disabled={cantidad === 1} aria-label="Quitar uno">−</button>
                <span>{cantidad}</span>
                <button type="button" onClick={sumar} disabled={cantidad === libro.stock} aria-label="Agregar uno">+</button>
              </div>
          )}

          <button type="button" className="button btnPpal" onClick={anadir} disabled={agotado}>
            {agotado ? "No disponible" : "Añadir al carrito"}
          </button>

          <h2 className="libro-subtitulo">Sinopsis</h2>
          <p className="libro-descripcion">{libro.description}</p>
        </div>
      </section>
        <BookReviews bookId={libro.id} />
      </>
  )
}

export default Libro