import users from "../../../data/users.json"
import books from "../../../data/books.json"

export const ORDERS_STORAGE_KEY = "relatos-de-papel:orders:v1"
const changedEvent = "relatos-de-papel:orders-changed"
const empty = []
let previousRaw
let snapshot = empty

export function getLocalOrders() {
  let raw
  try { raw = window.localStorage.getItem(ORDERS_STORAGE_KEY) }
  catch { return empty }
  if (raw === previousRaw) return snapshot
  previousRaw = raw
  try {
    const parsed = JSON.parse(raw ?? "[]")
    snapshot = Array.isArray(parsed) ? parsed.filter((order) =>
      order && typeof order.id === "string" && users.some((user) => user.id === order.userId) &&
      /^\d{4}-\d{2}-\d{2}$/.test(order.date) && Number.isFinite(order.total) && order.total >= 0 &&
      order.currency === "EUR" && Array.isArray(order.items) && order.items.length > 0 &&
      order.items.every((item) => item && typeof item.bookId === "string" && Number.isSafeInteger(item.quantity) && item.quantity > 0)
    ) : empty
  } catch { snapshot = empty }
  return snapshot
}

export function subscribeOrders(listener) {
  window.addEventListener(changedEvent, listener)
  window.addEventListener("storage", listener)
  return () => {
    window.removeEventListener(changedEvent, listener)
    window.removeEventListener("storage", listener)
  }
}

export function saveOrder(userId, cartItems, { discountCents = 0, couponCode = null } = {}) {
  if (!users.some((user) => user.id === userId) || !cartItems.length) throw new Error("invalid-order")
  const items = cartItems.map(({ bookId, quantity }) => {
    const book = books.find((entry) => entry.id === bookId)
    if (!book || book.currency !== "EUR" || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > book.stock) {
      throw new Error("invalid-order")
    }
    return { bookId, title: book.title, quantity, unitPrice: book.price, subtotal: Math.round(book.price * 100) * quantity / 100 }
  })
  const subtotalCents = items.reduce((sum, item) => sum + Math.round(item.subtotal * 100), 0)
  if (!Number.isSafeInteger(discountCents) || discountCents < 0 || discountCents > subtotalCents) throw new Error("invalid-discount")
  const createdAt = new Date().toISOString()
  const order = {
    id: `order-${crypto.randomUUID()}`, userId, date: createdAt.slice(0, 10), createdAt,
    status: "pending", currency: "EUR", items, subtotal: subtotalCents / 100,
    discount: discountCents / 100, couponCode: discountCents > 0 ? couponCode : null,
    total: (subtotalCents - discountCents) / 100,
  }
  const next = [order, ...getLocalOrders()]
  window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next))
  previousRaw = undefined
  window.dispatchEvent(new window.Event(changedEvent))
  return order
}
