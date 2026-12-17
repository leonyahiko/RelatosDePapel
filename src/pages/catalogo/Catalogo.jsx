import "./Catalogo.css"
import books from "../../data/books.json"
import BookCard from "./components/BookCard/BookCard"
import SearchResults from "./components/SearchResults/SearchResults"
import useLibraryFilters from "../../hooks/useLibraryFilters"
import { useScrollReveal } from "../../hooks/useScrollReveal"
//Clase principal el codigo fué reorganizado por Chatgpt para separar el componente boookcard de Catalogo y me ayudó a terminar el estilo 
const Catalogo = () => {
 const { search, filteredBooks } = useLibraryFilters(books);
 const { elementRef, isVisible } = useScrollReveal();
  return (
    <section ref={elementRef} className={`catalogo reveal ${isVisible ? 'reveal--visible' : ''}`}>

      <div className="catalogo-header">
        <h1>Catálogo de libros</h1>

        <p>Encuentra tu próxima lectura</p>
      </div>
      <SearchResults
        search={search}
        total={filteredBooks.length}
      />

      <div className="catalogo-results">
        <p>{filteredBooks.length} libros encontrados</p>
      </div>

      <div className="catalogo-grid">
        {filteredBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

    </section>
  )
}

export default Catalogo