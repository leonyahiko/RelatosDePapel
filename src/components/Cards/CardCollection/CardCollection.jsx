/*Detalle: Tarjeta que tomará la imagen y un enlace para dirigir a una nueva sección (como comprar, etc) */
import "./CardCollection.css"
import { Link } from "react-router-dom"
export const CardCollection = ({img, title,url}) => {
  return (
    <div className="card-collection">
      <div className="card-collection__image-container">
        <img src={img} alt={title} className="image" />
      </div>
      <Link to={`/${url}`} className="card-collection__link">
        {title}
      </Link>
    </div>
  )
}
