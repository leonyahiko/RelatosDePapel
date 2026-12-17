import { useCallback, useMemo, useState } from "react"
import { findBookById } from "../utils/bookLookup"
import { useCheckoutSummary } from "../hooks/useCheckoutSummary"
import { CartContext } from "./CartContext"

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const addItem = useCallback((bookId, quantity = 1) => {
    const book = findBookById(bookId)
    if (!book || book.stock <= 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
      return
    }
    setItems((previous) => {
      const existing = previous.find((line) => line.bookId === bookId)
      const currentQty = existing?.quantity ?? 0
      const nextQty = Math.min(book.stock, currentQty + quantity)
      if (nextQty <= currentQty) {
        return previous
      }
      if (existing) {
        return previous.map((line) =>
          line.bookId === bookId ? { ...line, quantity: nextQty } : line
        )
      }
      return [...previous, { bookId, quantity: nextQty }]
    })
  }, [])
  const removeItem = useCallback((bookId) => {
    setItems((previous) => previous.filter((line) => line.bookId !== bookId))
  }, [])
  const updateQuantity = useCallback((bookId, quantity) => {
    const book = findBookById(bookId)
    if (!book || !Number.isSafeInteger(quantity)) {
      return
    }
    if (quantity <= 0 || book.stock <= 0) {
      removeItem(bookId)
      return
    }
    const safeQty = Math.min(book.stock, quantity)
    setItems((previous) =>
      previous.map((line) =>
        line.bookId === bookId ? { ...line, quantity: safeQty } : line
      )
    )
  }, [removeItem])
  const clearCart = useCallback(() => {
    setItems([])
  }, [])
  const summary = useCheckoutSummary(items)
  const value = useMemo(
    () => ({ items, ...summary, addItem, removeItem, updateQuantity, clearCart }),
    [items, summary, addItem, removeItem, updateQuantity, clearCart]
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
