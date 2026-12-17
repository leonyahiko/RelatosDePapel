import { Route, Routes, Navigate } from "react-router-dom"
import Catalogo from "../pages/catalogo/Catalogo"
import Login from "../pages/auth/Login/Login.jsx"
import Checkout from "../pages/checkout/Checkout"
import Registro from "../pages/auth/Registro/Registro"
import Libro from "../pages/libro/Libro"
import Carrito from "../pages/carrito/Carrito"
import Landing from "../pages/landing/Landing"
import Perfil from "../pages/perfil/Perfil.jsx";
import Home from "../pages/home/Home.jsx" 
import { PrivateRoute } from "../pages/perfil/components/PrivateRoute"
import Novedades from "../pages/novedades/Novedades.jsx"
import AboutContact from "../pages/about/AboutContact";
import TermsAndConditions from "../pages/legal/TermsAndConditions";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import ShippingPolicy from "../pages/legal/ShippingPolicy";


const AppRouter = () => {
  return (
      <Routes>
        <Route path="/" element={<Landing />} /> {/* Vista de acceso a Landing */}
        <Route path="/catalogo" element={<Catalogo />} /> {/* Vista de acceso a catologo */}
        <Route path="/libro/:id" element={<Libro />} />  {/* Vista de acceso a detalle del libro */}
        <Route path="/login" element={<Login />} /> {/* Vista de inicio de Sesión */}
        <Route path="/perfil" element={<PrivateRoute><Perfil /></PrivateRoute>}/>{/* Vista protegida de Perfil */}
        <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} /> {/* Vista principal */}
        <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/novedades" element={<Novedades />} />
        <Route path="/nosotros" element={<AboutContact />} />
        <Route path="/terminos" element={<TermsAndConditions />} />
        <Route path="/privacidad" element={<PrivacyPolicy />} />
        <Route path="/envios" element={<ShippingPolicy />} />

        
      <Route path="*" element={<Navigate to="/" replace />} />{/* Redirección por defecto */}
      </Routes>
  )}
export default AppRouter
