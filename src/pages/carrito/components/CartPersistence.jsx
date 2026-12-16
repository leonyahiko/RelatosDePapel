import { useEffect, useRef } from "react"
import { useCart } from "../../checkout/context/CartContext"
import { findBookById } from "../../checkout/utils/bookLookup"
import { CART_STORAGE_KEY, readSavedCart } from "../utils/cartStorage"

export default function CartPersistence() {
  const { items, addItem } = useCart()
  const restored = useRef(false)
  const pending = useRef(null)

  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const saved = readSavedCart(window.localStorage, findBookById)
      pending.current = JSON.stringify(saved)
      saved.forEach(({ bookId, quantity }) => addItem(bookId, quantity))
    } catch {
      pending.current = null
    }
  }, [addItem])

  useEffect(() => {
    const serialized = JSON.stringify(items)
    if (pending.current !== null && pending.current !== serialized) return
    pending.current = null
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, serialized)
    } catch {
      return
    }
  }, [items])
  return null
}
