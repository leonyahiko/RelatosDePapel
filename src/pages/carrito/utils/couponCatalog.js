import { normalizeCouponEntry } from "./couponNormalize"

const sources = import.meta.glob("/src/data/cupones.json", { eager: true, import: "default" })
const source = sources["/src/data/cupones.json"]
const rawList = Array.isArray(source) ? source : []

export const couponCatalog = rawList
  .map(normalizeCouponEntry)
  .filter((coupon) => coupon !== null)