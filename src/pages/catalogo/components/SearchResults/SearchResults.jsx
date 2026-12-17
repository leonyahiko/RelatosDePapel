import { Link } from "react-router-dom"
import "./SearchResults.css"

const SearchResults = ({ search, total }) => {

  if (!search.trim()) return null

  return (
    <section className="search-results">

      <div>
        <h2>Resultados de búsqueda</h2>

        <p>
          Se encontraron {total} libros para "{search}"
        </p>
      </div>

      <Link to="/catalogo">
        Limpiar búsqueda
      </Link>

    </section>
  )
}

export default SearchResults