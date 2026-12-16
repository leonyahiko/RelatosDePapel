import { useState } from "react"
import { useCart } from "../../checkout/context/CartContext"
import { couponCatalog } from "../utils/couponCatalog"
import { evaluateCoupon } from "../utils/couponRules"
import { CouponContext } from "./CouponContext"

export default function CouponProvider({ children, coupons = couponCatalog }) {
  const [code, setCode] = useState("")
  const { subtotalCents } = useCart()
  const quote = () => evaluateCoupon(coupons, code, subtotalCents)
  function applyCoupon(input) {
    const next = evaluateCoupon(coupons, input, subtotalCents)
    if (next.status === "valid") setCode(next.code)
    return next
  }
  return (
    <CouponContext.Provider value={{ ...quote(), applyCoupon, clearCoupon: () => setCode(""), quote }}>
      {children}
    </CouponContext.Provider>
  )
}
