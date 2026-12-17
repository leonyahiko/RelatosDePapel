import { useState } from "react"
import { useAuth } from "../../perfil/context/AuthContext"
import { useCart } from "../../checkout/context/CartContext"
import { couponCatalog } from "../utils/couponCatalog"
import { evaluateCoupon } from "../utils/couponRules"
import { CouponContext } from "./CouponContext"

export default function CouponProvider({ children, coupons = couponCatalog }) {
  const { user } = useAuth()
  const { subtotalCents } = useCart()
  const [selection, setSelection] = useState(null)
  if (selection && (!subtotalCents || selection.userId !== user?.id)) {
    setSelection(null)
  }
  const code = selection?.code ?? ""
  const quote = () => evaluateCoupon(coupons, code, subtotalCents)
  function revalidate() {
    const current = quote()
    if (current.code && current.status !== "valid") setSelection({ ...selection })
    return current
  }
  function applyCoupon(input) {
    const next = evaluateCoupon(coupons, input, subtotalCents)
    if (next.status === "valid") setSelection({ code: next.code, userId: user?.id })
    return next
  }
  return (
    <CouponContext.Provider value={{ ...quote(), applyCoupon, clearCoupon: () => setSelection(null), revalidate }}>
      {children}
    </CouponContext.Provider>
  )
}
