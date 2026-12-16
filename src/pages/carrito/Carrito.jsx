import { Link } from "react-router-dom"
import { ArrowLeft, BookOpen, Check } from "lucide-react"
import { useCart } from "../checkout/context/CartContext"
import useLanguage from "../../hooks/useLanguage"
import CartContents from "./components/CartContents"
import "./Carrito.css"
import useCoupon from "./hooks/useCoupon"

export default function Carrito() {
  const { totalUnits } = useCart()
  const { totalCents } = useCoupon()
  const { language, t, countLabel, formatPrice } = useLanguage()
  return (
    <section className="cart cart-page" lang={language} aria-labelledby="cart-title">
      <div className="cart-topline">
        <Link className="cart-back" to="/catalogo"><ArrowLeft size={16} aria-hidden="true" /> {t("back")}</Link>
        <ol className="cart-steps" aria-label={t("steps")}>
          <li aria-current="step"><span>01</span> {t("cart")}</li>
          <li><span>02</span> {t("checkout")}</li>
        </ol>
      </div>
      <header className="cart-heading">
        <div>
          <p className="cart-eyebrow">{t("eyebrow")}</p>
          <h1 id="cart-title">{t("heading")}<span className="cart-heading__count">{totalUnits}</span></h1>
          <p className="cart-intro">{t(totalUnits > 0 ? "introFilled" : "introEmpty")}</p>
        </div>
        <BookOpen className="cart-heading__icon" size={64} strokeWidth={1} aria-hidden="true" />
      </header>
      <CartContents />
      <div className="cart-footer-note"><Check size={16} aria-hidden="true" /><span>{t("reviewNote")}</span></div>
      {totalUnits > 0 && (
        <div className="cart-mobile-bar" aria-label={t("continuePurchase")}>
          <div><span>{countLabel(totalUnits, "unit")} · {t("totalEUR")}</span><strong>{formatPrice(totalCents / 100)}</strong></div>
          <Link className="cart-cta" to="/checkout">{t("continue")} <span aria-hidden="true">→</span></Link>
        </div>
      )}
    </section>
  )
}
