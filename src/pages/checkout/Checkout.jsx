import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../perfil/context/AuthContext"
import { useCart } from "./context/CartContext"
import "../../components/ui/Button/Button.css"
import "./Checkout.css"
import { saveOrder } from "../perfil/utils/orderRepository"
import useCoupon from "../carrito/hooks/useCoupon"
import CouponEntry from "../carrito/components/CouponEntry"
import useLanguage from "../../hooks/useLanguage"

const paymentLabels = {
  card: "cardDetails",
  paypal: "paypalDetails",
  pse: "pseDetails",
}

function Checkout() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, lines, clearCart, totalUnits, subtotal } = useCart()
  const coupon = useCoupon()
  const { t, formatPrice, countLabel } = useLanguage()
  const couponInvalid = Boolean(coupon.code && coupon.status !== "valid")
  const [orderError, setOrderError] = useState("")
  const submitting = useRef(false)
  const [paymentMethod, setPaymentMethod] = useState("card")

  const handlePay = () => {
    if (items.length === 0 || submitting.current) {
      return
    }
    setOrderError("")
    if (!user?.id) {
      setOrderError("orderSaveError")
      return
    }
    const currentCoupon = coupon.revalidate()
    if (currentCoupon.code && currentCoupon.status !== "valid") {
      return
    }
    submitting.current = true
    try {
      saveOrder(user.id, items, {
        discountCents: currentCoupon.discountCents,
        couponCode: currentCoupon.code || null,
      })
    } catch {
      submitting.current = false
      setOrderError("orderSaveError")
      return
    }
    window.alert(t("orderSuccess"))
    clearCart()
    navigate("/catalogo")
  }

  if (items.length === 0) {
    return (
      <main className="checkout">
        <div className="checkout__container">
          <p className="checkout__description">{t("emptyCheckout")}</p>
          <Link className="checkout__back" to="/catalogo">
            {t("goCatalog")}
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="checkout">
      <div className="checkout__container">
        <nav className="checkout__steps" aria-label={t("steps")}>
          <div className="checkout__step checkout__step--completed">
            <span className="checkout__step-number">1</span>
            <span>{t("cart")}</span>
          </div>
          <span className="checkout__step-line checkout__step-line--completed" />
          <div className="checkout__step checkout__step--active" aria-current="step">
            <span className="checkout__step-number">2</span>
            <span>{t("payment")}</span>
          </div>
          <span className="checkout__step-line" />
          <div className="checkout__step">
            <span className="checkout__step-number">3</span>
            <span>{t("confirmation")}</span>
          </div>
        </nav>

        <Link className="checkout__back" to="/carrito">
          <span aria-hidden="true">←</span> {t("backToCart")}
        </Link>

        <div className="checkout__layout">
          <section className="checkout__form-column" aria-label={t("paymentInfo")}>
            <section className="checkout__section">
              <div className="checkout__section-heading">
                <div>
                  <p className="checkout__eyebrow">{t("stepTwo")}</p>
                  <h1 className="checkout__title">{t("choosePayment")}</h1>
                  <p className="checkout__description">
                    {t("paymentIntro")}
                  </p>
                </div>
              </div>

              <div className="checkout__payment-options" role="radiogroup" aria-label={t("paymentMethod")}>
                <button
                  type="button"
                  className={`checkout__payment-option${paymentMethod === "card" ? " checkout__payment-option--selected" : ""}`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">{t("card")}</span>
                  <span className="checkout__payment-detail">{t("cardType")}</span>
                  <span className="checkout__payment-symbol" aria-hidden="true">▰</span>
                </button>
                <button
                  type="button"
                  className={`checkout__payment-option${paymentMethod === "paypal" ? " checkout__payment-option--selected" : ""}`}
                  onClick={() => setPaymentMethod("paypal")}
                >
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">PayPal</span>
                  <span className="checkout__payment-detail">{t("paypalAccount")}</span>
                  <span className="checkout__payment-symbol checkout__payment-symbol--paypal" aria-hidden="true">P</span>
                </button>
                <button
                  type="button"
                  className={`checkout__payment-option${paymentMethod === "pse" ? " checkout__payment-option--selected" : ""}`}
                  onClick={() => setPaymentMethod("pse")}
                >
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">PSE</span>
                  <span className="checkout__payment-detail">{t("transfer")}</span>
                  <span className="checkout__payment-symbol" aria-hidden="true">↗</span>
                </button>
              </div>

              <div className="checkout__panel checkout__panel--payment">
                <div className="checkout__panel-heading">
                  <div>
                    <h2 className="checkout__panel-title">{t(paymentLabels[paymentMethod])}</h2>
                    <p className="checkout__panel-subtitle">
                      {paymentMethod === "card" &&
                        t("cardHint")}
                      {paymentMethod === "paypal" &&
                        t("paypalHint")}
                      {paymentMethod === "pse" &&
                        t("pseHint")}
                    </p>
                  </div>
                  <span className="checkout__secure-mini" aria-label={t("securePayment")}>▣</span>
                </div>

                {paymentMethod === "card" && (
                  <div className="checkout__fields">
                    <label className="checkout__field checkout__field--full">
                      <span>{t("cardName")}</span>
                      <input type="text" placeholder={t("nameExample")} />
                    </label>
                    <label className="checkout__field checkout__field--full">
                      <span>{t("cardNumber")}</span>
                      <input type="text" placeholder="0000  0000  0000  0000" inputMode="numeric" />
                    </label>
                    <label className="checkout__field">
                      <span>{t("expiry")}</span>
                      <input type="text" placeholder={t("expiryHint")} />
                    </label>
                    <label className="checkout__field">
                      <span>CVC / CVV</span>
                      <input type="text" placeholder={t("digits")} inputMode="numeric" />
                    </label>
                    <label className="checkout__field">
                      <span>{t("instalments")}</span>
                      <select defaultValue="1">
                        <option value="1">{t("oneInstalment")}</option>
                      </select>
                    </label>
                  </div>
                )}
              </div>
            </section>

            <section className="checkout__panel checkout__panel--billing">
              <div className="checkout__panel-heading">
                <div>
                  <h2 className="checkout__panel-title">{t("billing")}</h2>
                  <p className="checkout__panel-subtitle">{t("billingHint")}</p>
                </div>
              </div>

              <div className="checkout__fields">
                <label className="checkout__field checkout__field--wide">
                  <span>{t("email")}</span>
                  <input type="email" defaultValue={user?.email ?? ""} placeholder={t("emailExample")} />
                </label>
                <label className="checkout__field checkout__field--wide">
                  <span>{t("city")}</span>
                  <input type="text" defaultValue={user?.city ?? ""} placeholder={t("cityHint")} />
                </label>
              </div>
            </section>
          </section>

          <aside className="checkout__summary-column">
            <section className="checkout__resumen">
              <div className="checkout__resumen-heading">
                <div>
                  <p className="checkout__eyebrow">{t("yourPurchase")}</p>
                  <h2 className="checkout__resumen-title">{t("orderSummary")}</h2>
                </div>
                <span className="checkout__items-count">
                  {countLabel(totalUnits, "book")}
                </span>
              </div>

              <div className="checkout__resumen-table">
                <div className="checkout__resumen-row checkout__resumen-row--head">
                  <span>{t("qtyShort")}</span>
                  <span>{t("product")}</span>
                  <span>{t("amount")}</span>
                </div>
                {lines.map((line) => (
                  <div key={line.bookId} className="checkout__resumen-row">
                    <span>{line.quantity}</span>
                    <span className="checkout__book-name">{line.book.title}</span>
                    <span>{formatPrice(line.lineTotal)}</span>
                  </div>
                ))}
              </div>

              <CouponEntry />
              <div className="checkout__totals">
                <div className="checkout__total-line">
                  <span>{t("subtotal")}</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {coupon.discountCents > 0 && <div className="checkout__total-line"><span>{t("discount")} ({coupon.code})</span><span>−{formatPrice(coupon.discountCents / 100)}</span></div>}
                <div className="checkout__total-line checkout__total-line--grand">
                  <strong>{t("totalDue")}</strong>
                  <strong>{formatPrice(coupon.totalCents / 100)}</strong>
                </div>
              </div>

              {couponInvalid && <p role="alert">{t("couponRecheck")}</p>}
              {orderError && <p role="alert">{t(orderError)}</p>}
              <button
                className="button btnPpal checkout__pay-button"
                type="button"
                disabled={couponInvalid}
                onClick={handlePay}
              >
                {t("payNow")} <span aria-hidden="true">→</span>
              </button>
              <p className="checkout__security"><span aria-hidden="true">▣</span> {t("secure")}</p>
              <p className="checkout__security-note">{t("securityNote")}</p>
              <Link className="checkout__cancel" to="/carrito">{t("cancelPurchase")}</Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default Checkout
