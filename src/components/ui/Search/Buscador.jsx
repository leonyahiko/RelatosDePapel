import { Search } from "lucide-react"
import "./Buscador.css"
const Buscador = () => {
  return (
    <div className="buscador">
        <Search color="#E2E8F0" className="logo_search" />
        <input type="search" className="buscador-input" />
    </div>
  )
}

export default Buscador