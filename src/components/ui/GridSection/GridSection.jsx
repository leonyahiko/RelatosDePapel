/*
    Section que divide el contenido en:
    - 12 grillas para computadores de escritorio
    - 8 grillas para tabletas
    - 4 grillas telefonos moviles
*/
import "./GridSection.css"

export const GridSection = ({children}) => {
  return (
    <section className="ui-container">
        {children}
    </section>
  )
}
