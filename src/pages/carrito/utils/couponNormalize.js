export function normalizeCouponEntry(entry) {
  if (!entry || typeof entry !== "object") {
    return null
  }
  if (typeof entry.code !== "string" || !entry.code.trim()) {
    return null
  }
  let type = entry.type
  let value = entry.value
  if (typeof entry.discountPercentage === "number") {
    type = "percentage"
    value = entry.discountPercentage
  }
  if (type !== "percentage" && type !== "fixed") {
    return null
  }
  if (!Number.isFinite(value) || value <= 0) {
    return null
  }
  const normalized = {
    code: entry.code.trim(),
    type,
    value,
    active: entry.active === true,
  }
  if (typeof entry.expiresAt === "string") {
    normalized.expiresAt = entry.expiresAt
  }
  if (Number.isFinite(entry.minSubtotal)) {
    normalized.minSubtotal = entry.minSubtotal
  }
  return normalized
}