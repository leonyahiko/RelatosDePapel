import coupons from "../../../data/cupones.json"
import { normalizeCouponEntry } from "./couponNormalize"

export const couponCatalog = coupons
  .map(normalizeCouponEntry)
  .filter((coupon) => coupon !== null)