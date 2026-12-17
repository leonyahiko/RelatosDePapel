import { useId, useState } from "react"
import useCoupon from "../hooks/useCoupon"
import useLanguage from "../../../hooks/useLanguage"
import "./CouponEntry.css"

export default function CouponEntry() {
  const coupon = useCoupon()
  const { t, formatPrice, language } = useLanguage()
  const [input, setInput] = useState("")
  const [error, setError] = useState(null)
  const id = useId()
  const feedback = error ?? (coupon.code ? coupon : null)
  function submit(event) {
    event.preventDefault()
    const result = coupon.applyCoupon(input)
    if (result.status === "valid") { setError(null); setInput("") }
    else setError({ ...result, status: result.status === "none" ? "invalid" : result.status })
  }
  return (
    <div className="cart-coupon" lang={language}>
      <form onSubmit={submit}>
        <label htmlFor={id}>{t("couponLabel")}</label>
        <div className="cart-coupon__control">
          <input id={id} value={input} onChange={(event) => { setInput(event.target.value); setError(null) }} autoComplete="off" maxLength={64} aria-describedby={`${id}-feedback`} />
          <button type="submit">{t("couponApply")}</button>
        </div>
      </form>
      {coupon.code && <div className="cart-coupon__selected"><span>{coupon.code}</span><button type="button" onClick={() => { coupon.clearCoupon(); setError(null) }}>{t("couponRemove")}</button></div>}
      <p id={`${id}-feedback`} role="status" className="cart-coupon__feedback">
        {feedback ? t(`coupon_${feedback.status}`, { code: feedback.code, minimum: formatPrice(feedback.minimum ?? 0) }) : ""}
      </p>
    </div>
  )
}
