export function evaluateCoupon(coupons, input, subtotalCents, now = Date.now()) {
  const code = typeof input === "string" ? input.trim().toUpperCase() : ""
  const result = { code, discountCents: 0, totalCents: subtotalCents, status: "none" }
  if (!code) return result
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents <= 0) return { ...result, status: "empty" }
  const matches = Array.isArray(coupons) ? coupons.filter((coupon) => typeof coupon?.code === "string" && coupon.code.trim().toUpperCase() === code) : []
  if (matches.length !== 1) return { ...result, status: "invalid" }
  const coupon = matches[0]
  if (coupon.active !== true) return { ...result, status: "inactive" }
  if (!["percentage", "fixed"].includes(coupon.type) || !Number.isFinite(coupon.value) || coupon.value <= 0 || (coupon.type === "percentage" && coupon.value > 100)) return { ...result, status: "invalid" }
  if (coupon.expiresAt != null) {
    if (typeof coupon.expiresAt !== "string") return { ...result, status: "invalid" }
    const expiry = Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(coupon.expiresAt) ? `${coupon.expiresAt}T23:59:59.999Z` : coupon.expiresAt)
    if (!Number.isFinite(expiry)) return { ...result, status: "invalid" }
    if (now > expiry) return { ...result, status: "expired" }
  }
  const minimum = coupon.minSubtotal ?? 0
  if (!Number.isFinite(minimum) || minimum < 0) return { ...result, status: "invalid" }
  if (subtotalCents < Math.round(minimum * 100)) return { ...result, status: "minimum", minimum }
  const discountCents = Math.min(subtotalCents, Math.round(coupon.type === "percentage" ? subtotalCents * coupon.value / 100 : coupon.value * 100))
  return { ...result, discountCents, totalCents: subtotalCents - discountCents, status: "valid" }
}
