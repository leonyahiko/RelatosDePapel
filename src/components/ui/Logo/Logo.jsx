import "./Logo.css"
import {Link} from "react-router-dom"
export const Logo = () => {
  return (
    <Link to="/" className="logo">
        <img src="./logo.png" alt="Logo" className="logo-img" />
        <span className="logo-text">Relatos de Papel</span>
    </Link>
  )
}
