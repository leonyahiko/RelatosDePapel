import { useContext } from "react"
import { CouponContext } from "../context/CouponContext"

export default function useCoupon() {
  const value = useContext(CouponContext)
  if (!value) throw new Error("useCoupon requiere CouponProvider")
  return value
}
