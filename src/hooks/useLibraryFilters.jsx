import { useSearchParams } from "react-router-dom"

const useLibraryFilters = (books) => {                  //Calogolo completo

  const [searchParams] = useSearchParams()              //obtiene los parametros de la URL

  const search = searchParams.get("q") || ""            //coge el texto de la busqueda  o cadena vacía 

  const filteredBooks = books.filter(book =>            // si encuentra los trae 
    book.title.toLowerCase().includes(search.toLowerCase().trim())
  )

  return {                                               // lo que usamos para reenderizar en la vista catalogo
    search,
    filteredBooks
  }
}

export default useLibraryFilters