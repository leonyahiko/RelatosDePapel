import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../perfil/context/AuthContext"
import { useCart } from "./context/CartContext"
import { useCheckoutSummary } from "./hooks/useCheckoutSummary"
import { formatMoney } from "./utils/money"
import "../../components/ui/Button/Button.css"
import "./Checkout.css"
import { saveOrder } from "../perfil/utils/orderRepository"
import useCoupon from "../carrito/hooks/useCoupon"
import CouponEntry from "../carrito/components/CouponEntry"
import useLanguage from "../../hooks/useLanguage"

/** @typedef {'card' | 'paypal' | 'pse'} PaymentMethod */

const paymentLabels = {
  card: "Datos de la tarjeta",
  paypal: "Pago con PayPal",
  pse: "Transferencia PSE",
}

function Checkout() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, clearCart } = useCart()
  const { lines, totalUnits, subtotal, currency } = useCheckoutSummary(items)
  const coupon = useCoupon()
  const { t } = useLanguage()
  const [orderError, setOrderError] = useState("")
  const submitting = useRef(false)
  const [paymentMethod, setPaymentMethod] = useState(/** @type {PaymentMethod} */ ("card"))

  const handlePay = () => {
    if (items.length === 0 || submitting.current) {
      return
    }
    setOrderError("")
    if (!user?.id) {
      setOrderError("orderSaveError")
      return
    }
    const currentCoupon = coupon.quote()
    if (currentCoupon.code && currentCoupon.status !== "valid") {
      setOrderError("couponRecheck")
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
    coupon.clearCoupon()
    clearCart()
    navigate("/catalogo")
  }

  if (items.length === 0) {
    return (
      <main className="checkout">
        <div className="checkout__container">
          <p className="checkout__description">Tu carrito está vacío.</p>
          <Link className="checkout__back" to="/catalogo">
            Ir al catálogo
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="checkout">
      <div className="checkout__container">
        <nav className="checkout__steps" aria-label="Progreso de compra">
          <div className="checkout__step checkout__step--completed">
            <span className="checkout__step-number">1</span>
            <span>Carrito</span>
          </div>
          <span className="checkout__step-line checkout__step-line--completed" />
          <div className="checkout__step checkout__step--active" aria-current="step">
            <span className="checkout__step-number">2</span>
            <span>Pago</span>
          </div>
          <span className="checkout__step-line" />
          <div className="checkout__step">
            <span className="checkout__step-number">3</span>
            <span>Confirmación</span>
          </div>
        </nav>

        <Link className="checkout__back" to="/carrito">
          <span aria-hidden="true">←</span> Volver al carrito
        </Link>

        <div className="checkout__layout">
          <section className="checkout__form-column" aria-label="Información de pago">
            <section className="checkout__section">
              <div className="checkout__section-heading">
                <div>
                  <p className="checkout__eyebrow">PASO 2 DE 3</p>
                  <h1 className="checkout__title">Selecciona tu método de pago</h1>
                  <p className="checkout__description">
                    Elige cómo quieres realizar el pago de tu pedido.
                  </p>
                </div>
              </div>

              <div className="checkout__payment-options" role="radiogroup" aria-label="Método de pago">
                <button
                  type="button"
                  className={`checkout__payment-option${paymentMethod === "card" ? " checkout__payment-option--selected" : ""}`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">Tarjeta</span>
                  <span className="checkout__payment-detail">Crédito / Débito</span>
                  <span className="checkout__payment-symbol" aria-hidden="true">▰</span>
                </button>
                <button
                  type="button"
                  className={`checkout__payment-option${paymentMethod === "paypal" ? " checkout__payment-option--selected" : ""}`}
                  onClick={() => setPaymentMethod("paypal")}
                >
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">PayPal</span>
                  <span className="checkout__payment-detail">Cuenta PayPal</span>
                  <span className="checkout__payment-symbol checkout__payment-symbol--paypal" aria-hidden="true">P</span>
                </button>
                <button
                  type="button"
                  className={`checkout__payment-option${paymentMethod === "pse" ? " checkout__payment-option--selected" : ""}`}
                  onClick={() => setPaymentMethod("pse")}
                >
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">PSE</span>
                  <span className="checkout__payment-detail">Transferencia</span>
                  <span className="checkout__payment-symbol" aria-hidden="true">↗</span>
                </button>
              </div>

              <div className="checkout__panel checkout__panel--payment">
                <div className="checkout__panel-heading">
                  <div>
                    <h2 className="checkout__panel-title">{paymentLabels[paymentMethod]}</h2>
                    <p className="checkout__panel-subtitle">
                      {paymentMethod === "card" &&
                        "Ingresa la información tal como aparece en tu tarjeta."}
                      {paymentMethod === "paypal" &&
                        "Serás redirigido a PayPal para autorizar el pago."}
                      {paymentMethod === "pse" &&
                        "Completarás la transferencia en la plataforma PSE."}
                    </p>
                  </div>
                  <span className="checkout__secure-mini" aria-label="Pago protegido">▣</span>
                </div>

                {paymentMethod === "card" && (
                  <div className="checkout__fields">
                    <label className="checkout__field checkout__field--full">
                      <span>Nombre en la tarjeta</span>
                      <input type="text" placeholder="Ej. John Doe" />
                    </label>
                    <label className="checkout__field checkout__field--full">
                      <span>Número de tarjeta</span>
                      <input type="text" placeholder="0000  0000  0000  0000" inputMode="numeric" />
                    </label>
                    <label className="checkout__field">
                      <span>Fecha de vencimiento</span>
                      <input type="text" placeholder="MM / AA" />
                    </label>
                    <label className="checkout__field">
                      <span>CVC / CVV</span>
                      <input type="text" placeholder="3 dígitos" inputMode="numeric" />
                    </label>
                    <label className="checkout__field">
                      <span>Cuotas</span>
                      <select defaultValue="1 cuota">
                        <option>1 cuota</option>
                      </select>
                    </label>
                  </div>
                )}
              </div>
            </section>

            <section className="checkout__panel checkout__panel--billing">
              <div className="checkout__panel-heading">
                <div>
                  <h2 className="checkout__panel-title">Datos de facturación</h2>
                  <p className="checkout__panel-subtitle">Necesitamos estos datos para procesar tu compra.</p>
                </div>
              </div>

              <div className="checkout__fields">
                <label className="checkout__field checkout__field--wide">
                  <span>Correo electrónico</span>
                  <input type="email" defaultValue={user?.email ?? ""} placeholder="nombre@correo.com" />
                </label>
                <label className="checkout__field checkout__field--wide">
                  <span>Ciudad</span>
                  <input type="text" defaultValue={user?.city ?? ""} placeholder="Tu ciudad" />
                </label>
              </div>
            </section>
          </section>

          <aside className="checkout__summary-column">
            <section className="checkout__resumen">
              <div className="checkout__resumen-heading">
                <div>
                  <p className="checkout__eyebrow">TU COMPRA</p>
                  <h2 className="checkout__resumen-title">Resumen del pedido</h2>
                </div>
                <span className="checkout__items-count">
                  {totalUnits} {totalUnits === 1 ? "libro" : "libros"}
                </span>
              </div>

              <div className="checkout__resumen-table">
                <div className="checkout__resumen-row checkout__resumen-row--head">
                  <span>Cant.</span>
                  <span>Producto</span>
                  <span>Importe</span>
                </div>
                {lines.map((line) => (
                  <div key={line.bookId} className="checkout__resumen-row">
                    <span>{line.quantity}</span>
                    <span className="checkout__book-name">{line.title}</span>
                    <span>{formatMoney(line.lineTotal, line.currency)}</span>
                  </div>
                ))}
              </div>

              <CouponEntry />
              <div className="checkout__totals">
                <div className="checkout__total-line">
                  <span>Subtotal</span>
                  <span>{formatMoney(subtotal, currency)}</span>
                </div>
                {coupon.discountCents > 0 && <div className="checkout__total-line"><span>{t("discount")} ({coupon.code})</span><span>−{formatMoney(coupon.discountCents / 100, currency)}</span></div>}
                <div className="checkout__total-line checkout__total-line--grand">
                  <strong>Total a pagar</strong>
                  <strong>{formatMoney(coupon.totalCents / 100, currency)}</strong>
                </div>
              </div>

              {orderError && <p role="alert">{t(orderError)}</p>}
              <button
                className="button btnPpal checkout__pay-button"
                type="button"
                onClick={handlePay}
              >
                Pagar ahora <span aria-hidden="true">→</span>
              </button>
              <p className="checkout__security"><span aria-hidden="true">▣</span> Pago 100% seguro</p>
              <p className="checkout__security-note">Tus datos están protegidos durante toda la transacción.</p>
              <Link className="checkout__cancel" to="/carrito">Cancelar compra</Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default Checkout
