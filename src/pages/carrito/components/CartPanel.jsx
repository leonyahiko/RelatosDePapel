import { Link, useMatch } from "react-router-dom"
import { ChevronDown, ShoppingBag } from "lucide-react"
import { useCart } from "../../checkout/context/CartContext"
import useLanguage from "../../../hooks/useLanguage"
import CartContents from "./CartContents"
import "../Carrito.css"
import useCoupon from "../hooks/useCoupon"

export default function CartPanel() {
  const catalog = useMatch("/catalogo")
  const detail = useMatch("/libro/:id")
  const { totalUnits } = useCart()
  const { totalCents } = useCoupon()
  const { language, t, formatPrice } = useLanguage()
  if (!catalog && !detail) return null

  return (
    <aside className="cart cart-panel" lang={language} aria-label={t("shoppingCart")}>
      <details>
        <summary>
          <span className="cart-panel__label"><ShoppingBag size={19} aria-hidden="true" />{t("viewCart")} <span className="cart-panel__count">{totalUnits}</span></span>
          <span className="cart-panel__amount"><strong>{formatPrice(totalCents / 100)}</strong><ChevronDown className="cart-panel__chevron" size={18} aria-hidden="true" /></span>
        </summary>
        <div className="cart-panel__body">
          <CartContents compact />
          <Link className="cart-back" to="/carrito">{t("fullCart")} →</Link>
        </div>
      </details>
    </aside>
  )
}
