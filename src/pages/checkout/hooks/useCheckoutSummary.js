import { useMemo } from "react"
import { findBookById } from "../utils/bookLookup"
import { centsToUnits, lineTotalCents } from "../utils/money"

export function useCheckoutSummary(items) {
  return useMemo(() => {
    const lines = []
    let subtotalCents = 0
    let totalUnits = 0
    for (const { bookId, quantity } of items) {
      const book = findBookById(bookId)
      if (!book) continue
      const lineCents = lineTotalCents(book.price, quantity)
      lines.push({ bookId, book, quantity, lineTotal: centsToUnits(lineCents) })
      subtotalCents += lineCents
      totalUnits += quantity
    }
    return { lines, totalUnits, subtotalCents, subtotal: centsToUnits(subtotalCents) }
  }, [items])
}
