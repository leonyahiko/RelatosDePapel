import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { findBookById } from "../utils/bookLookup"
import { centsToUnits, lineTotalCents } from "../utils/money"

/** @typedef {{ bookId: string, quantity: number }} CartLine */

/** @type {React.Context<{
 *  items: CartLine[],
 *  totalUnits: number,
 *  subtotalCents: number,
 *  subtotal: number,
 *  addItem: (bookId: string, quantity?: number) => boolean,
 *  removeItem: (bookId: string) => void,
 *  updateQuantity: (bookId: string, quantity: number) => void,
 *  clearCart: () => void,
 *  getLineDetail: (bookId: string) => { book: ReturnType<typeof findBookById>, quantity: number, lineCents: number } | null,
 * } | null>} */
const CartContext = createContext(null)

/**
 * @param {{ children: React.ReactNode }} props
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(/** @type {CartLine[]} */ ([]))
  const addItem = useCallback((bookId, quantity = 1) => {
    const book = findBookById(bookId)
    if (!book || book.stock === 0 || quantity < 1) {
      return false
    }
    let accepted = false
    setItems((previous) => {
      const existing = previous.find((line) => line.bookId === bookId)
      const currentQty = existing?.quantity ?? 0
      const nextQty = Math.min(book.stock, currentQty + quantity)
      if (nextQty <= currentQty) {
        return previous
      }
      accepted = true
      if (existing) {
        return previous.map((line) =>
          line.bookId === bookId ? { ...line, quantity: nextQty } : line
        )
      }
      return [...previous, { bookId, quantity: nextQty }]
    })
    return accepted
  }, [])
  const removeItem = useCallback((bookId) => {
    setItems((previous) => previous.filter((line) => line.bookId !== bookId))
  }, [])
  const updateQuantity = useCallback((bookId, quantity) => {
    const book = findBookById(bookId)
    if (!book) {
      return
    }
    if (quantity <= 0) {
      setItems((previous) => previous.filter((line) => line.bookId !== bookId))
      return
    }
    const safeQty = Math.min(book.stock, quantity)
    setItems((previous) =>
      previous.map((line) =>
        line.bookId === bookId ? { ...line, quantity: safeQty } : line
      )
    )
  }, [])
  const clearCart = useCallback(() => {
    setItems([])
  }, [])
  const getLineDetail = useCallback(
    (bookId) => {
      const line = items.find((entry) => entry.bookId === bookId)
      const book = findBookById(bookId)
      if (!line || !book) {
        return null
      }
      return {
        book,
        quantity: line.quantity,
        lineCents: lineTotalCents(book.price, line.quantity),
      }
    },
    [items]
  )
  const subtotalCents = useMemo(
    () =>
      items.reduce((acc, line) => {
        const book = findBookById(line.bookId)
        if (!book) {
          return acc
        }
        return acc + lineTotalCents(book.price, line.quantity)
      }, 0),
    [items]
  )
  const totalUnits = useMemo(
    () => items.reduce((acc, line) => acc + line.quantity, 0),
    [items]
  )
  const value = useMemo(
    () => ({
      items,
      totalUnits,
      subtotalCents,
      subtotal: centsToUnits(subtotalCents),
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getLineDetail,
    }),
    [
      items,
      totalUnits,
      subtotalCents,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getLineDetail,
    ]
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider")
  }
  return context
}