import { useMemo } from "react"
import { findBookById } from "../utils/bookLookup"
import { centsToUnits, lineTotalCents } from "../utils/money"

/**
 * Líneas del resumen y totales para la vista de checkout.
 * @param {Array<{ bookId: string, quantity: number }>} items
 */
export function useCheckoutSummary(items) {
  return useMemo(() => {
    const lines = items
      .map((line) => {
        const book = findBookById(line.bookId)
        if (!book) {
          return null
        }
        return {
          bookId: line.bookId,
          quantity: line.quantity,
          title: book.title,
          currency: book.currency,
          lineTotal: centsToUnits(lineTotalCents(book.price, line.quantity)),
        }
      })
      .filter((line) => line !== null)
    const subtotalCents = lines.reduce((acc, line) => {
      const book = findBookById(line.bookId)
      if (!book) {
        return acc
      }
      return acc + lineTotalCents(book.price, line.quantity)
    }, 0)
    const totalUnits = lines.reduce((acc, line) => acc + line.quantity, 0)
    const currency = lines[0]?.currency ?? "EUR"
    return {
      lines,
      totalUnits,
      subtotalCents,
      subtotal: centsToUnits(subtotalCents),
      currency,
    }
  }, [items])
}