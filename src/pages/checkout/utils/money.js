/**
 * @param {number} amount
 * @param {string} currency
 * @returns {string}
 */
export function formatMoney(amount, currency = "EUR") {
  return amount.toLocaleString("es-ES", { style: "currency", currency })
}

/**
 * @param {number} unitPrice
 * @param {number} quantity
 * @returns {number}
 */
export function lineTotalCents(unitPrice, quantity) {
  return Math.round(unitPrice * 100) * quantity
}

/**
 * @param {number} cents
 * @returns {number}
 */
export function centsToUnits(cents) {
  return cents / 100
}