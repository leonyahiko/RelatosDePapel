import { AuthProvider } from "../context/AuthProvider"
import { CartProvider } from "../../checkout/context/CartProvider"
import CouponProvider from "../../carrito/context/CouponProvider"

export function PerfilCheckoutProviders({ children }) {
  return (
    <AuthProvider>
      <CartProvider><CouponProvider>{children}</CouponProvider></CartProvider>
    </AuthProvider>
  )
}
