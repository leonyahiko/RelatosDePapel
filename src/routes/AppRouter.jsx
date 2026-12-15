import {Route,Routes } from "react-router-dom"
import Landing from "../pages/landing/Landing"
import Catalogo from "../pages/catalogo/Catalogo"
import Login from "../pages/auth/Login/Login"
import Checkout from "../pages/checkout/Checkout"
import Registro from "../pages/auth/Registro/Registro"
import Carrito from "../pages/carrito/Carrito"
//import Checkout from "../pages/checkout/Checkout"


const AppRouter = () => {
  return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/carrito" element={<Carrito />} />

          {/* Rutas Protegidas (Exigen cuenta de usuario) 
        <Route
        path="/checkout"
        element={
          <PrivateRoute isAuthenticated={isAuthenticated}>
            <Checkout />
          </PrivateRoute>
        }
      />*/}
      </Routes>
    )
  }
    
export default AppRouter