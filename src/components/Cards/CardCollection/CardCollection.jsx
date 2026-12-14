import "./Cardcollection.css"
import { Link } from "react-router-dom"
import {ArrowUpRight} from "lucide-react"
const CardCollection = ({image, link, text}) => {
  return (
    <div className="card-collection">
        <div className="card-collection__container-image">
            <img src={image} alt="Caratula" className="image" />
        </div>
        <div  className="card-collection__container-link">
            <Link to={link}>{text} <ArrowUpRight size={16} color="#FFFFFF" strokeWidth={3} /></Link>
        </div>
    </div>
  )
}

export default CardCollection