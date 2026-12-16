import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, Check } from "lucide-react"
import { useCart } from "../../../checkout/context/CartContext"
import useLanguage from "../../../../hooks/useLanguage"
import "./CartSummary.css"
import useCoupon from "../../hooks/useCoupon"
import CouponEntry from "../CouponEntry"

export default function CartSummary() {
  const { items, totalUnits, subtotal } = useCart()
  const { t, countLabel, formatPrice } = useLanguage()
  const coupon = useCoupon()
  return (
    <section className="cart-summary" aria-label={t("summary")}>
      <p className="cart-eyebrow">{t("ready")}</p>
      <h2>{t("orderSummary")}</h2>
      <dl className="cart-summary__breakdown">
        <div><dt>{countLabel(totalUnits, "unit")} · {countLabel(items.length, "title")}</dt><dd>{formatPrice(subtotal)}</dd></div>
        {coupon.discountCents > 0 && <div><dt>{t("discount")} ({coupon.code})</dt><dd>−{formatPrice(coupon.discountCents / 100)}</dd></div>}
      </dl>
      <CouponEntry />
      <p className="cart-summary__total" aria-live="polite" aria-atomic="true">
        <span>{t("total")} <small>EUR</small></span><strong>{formatPrice(coupon.totalCents / 100)}</strong>
      </p>
      {totalUnits > 0 ? (
        <Link className="cart-cta" to="/checkout">{t("toCheckout")} <span aria-hidden="true">→</span></Link>
      ) : (
        <button className="cart-cta" type="button" disabled>{t("toCheckout")} <span aria-hidden="true">→</span></button>
      )}
      <p className="cart-summary__note">{t("paymentNote")}</p>
      <div className="cart-summary__benefits">
        <p><Check size={17} aria-hidden="true" /><span>{t("stockBenefit")}</span></p>
        <p><BookOpen size={17} aria-hidden="true" /><span>{t("bookBenefit")}</span></p>
      </div>
      <Link className="cart-summary__continue" to="/catalogo">{t("back")} <ArrowRight size={15} aria-hidden="true" /></Link>
    </section>
  )
}
