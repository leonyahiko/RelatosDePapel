import { Route, Routes } from "react-router-dom"
import Home from "../pages/home/Home"
import Catalogo from "../pages/catalogo/Catalogo"
import Login from "../pages/auth/Login/Login"
import Checkout from "../pages/checkout/Checkout"
import Registro from "../pages/auth/Registro/Registro"
import Carrito from "../pages/carrito/Carrito"
import Libro from "../pages/libro/Libro"
import Perfil from "../pages/perfil/Perfil"
import { PrivateRoute } from "../pages/perfil/components/PrivateRoute"

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/libro/:id" element={<Libro />} />
      <Route
        path="/checkout"
        element={(
          <PrivateRoute>
            <Checkout />
          </PrivateRoute>
        )}
      />
      <Route
        path="/perfil"
        element={(
          <PrivateRoute>
            <Perfil />
          </PrivateRoute>
        )}
      />
    </Routes>
  )
}

export default AppRouter