/**
 * Maps team JSON (discountPercentage) and rule JSON (type/value) into couponRules input.
 * @param {unknown} raw
 * @returns {{ code: string, type: "percentage" | "fixed", value: number, active: boolean, expiresAt?: string, minSubtotal?: number } | null}
 */
export function normalizeCouponEntry(raw) {
  if (!raw || typeof raw !== "object") {
    return null
  }
  const entry = /** @type {Record<string, unknown>} */ (raw)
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
  /** @type {{ code: string, type: "percentage" | "fixed", value: number, active: boolean, expiresAt?: string, minSubtotal?: number }} */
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