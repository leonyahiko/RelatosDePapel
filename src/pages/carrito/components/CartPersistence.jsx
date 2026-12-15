import { useEffect, useRef } from "react"
import { useCart } from "../../checkout/context/CartContext"
import { findBookById } from "../../checkout/utils/bookLookup"
import { CART_STORAGE_KEY, readSavedCart } from "../utils/cartStorage"

// Adaptador del proveedor del equipo: no crea otro estado ni altera checkout.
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
      // El carrito sigue funcionando en memoria si el navegador bloquea storage.
      pending.current = null
    }
  }, [addItem])

  useEffect(() => {
    const serialized = JSON.stringify(items)
    // Evita sobrescribir con [] antes de que React aplique la restauración.
    if (pending.current !== null && pending.current !== serialized) return
    pending.current = null
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, serialized)
    } catch {
      // No bloqueamos compras por un fallo de almacenamiento local.
    }
  }, [items])
  return null
}
