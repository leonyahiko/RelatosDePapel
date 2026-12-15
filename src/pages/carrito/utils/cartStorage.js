export const CART_STORAGE_KEY = "relatos-de-papel:cart:v1"

// Solo se guardan identificadores y cantidades; precio y stock vienen del catálogo.
export function readSavedCart(storage, findBook) {
  try {
    const saved = JSON.parse(storage.getItem(CART_STORAGE_KEY) ?? "[]")
    if (!Array.isArray(saved)) return []
    const quantities = new Map()
    for (const line of saved) {
      if (!line || typeof line.bookId !== "string" || !Number.isSafeInteger(line.quantity) || line.quantity < 1) continue
      const book = findBook(line.bookId)
      if (!book || !Number.isSafeInteger(book.stock) || book.stock < 1 || book.currency !== "EUR") continue
      quantities.set(book.id, Math.min(book.stock, (quantities.get(book.id) ?? 0) + line.quantity))
    }
    return [...quantities].map(([bookId, quantity]) => ({ bookId, quantity }))
  } catch {
    return []
  }
}
