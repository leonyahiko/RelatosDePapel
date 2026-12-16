import { AuthProvider } from "../context/AuthContext"
import { CartProvider } from "../../checkout/context/CartContext"
import CouponProvider from "../../carrito/context/CouponProvider"

/**
 * Proveedores de sesión y carrito requeridos por Perfil y Checkout.
 * Montar una sola vez en App (envuelve toda la SPA).
 * @param {{ children: React.ReactNode }} props
 */
export function PerfilCheckoutProviders({ children }) {
  return (
    <AuthProvider>
      <CartProvider><CouponProvider>{children}</CouponProvider></CartProvider>
    </AuthProvider>
  )
}
