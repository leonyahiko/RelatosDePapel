import {Route,Routes } from "react-router-dom"
import Home from "../pages/home/Home"

const AppRouter = () => {
  return (
      <Routes className="prueba">
        <Route path="/" element={<Home />} />
        
      </Routes>
  )
}

export default AppRouter