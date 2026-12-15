import { useState } from "react"
import { useCart } from "../../checkout/context/CartContext"
import "../Carrito.css"
import useLanguage from "../../../hooks/useLanguage"

// Solo se monta en la vista de detalle. El proveedor sigue siendo el del grupo.
export default function AddToCart({ book }) {
  const { items, addItem } = useCart()
  const { language, t } = useLanguage()
  const [selected, setSelected] = useState(1)
  const inCart = items.find((item) => item.bookId === book.id)?.quantity ?? 0
  const available = Math.max(0, book.stock - inCart)
  const quantity = Math.min(selected, available)

  function handleAdd() {
    if (quantity < 1) return
    // No usamos el retorno de addItem: la confirmación procede del estado React.
    addItem(book.id, quantity)
    setSelected(1)
  }

  return (
    <div className="cart-add" lang={language}>
      {available > 0 && (
        <div className="libro-cantidad" role="group" aria-label={t("quantityToAdd")}>
          <button type="button" onClick={() => setSelected(quantity - 1)} disabled={quantity <= 1} aria-label={t("minusOne")}>−</button>
          <span aria-live="polite">{quantity}</span>
          <button type="button" onClick={() => setSelected(quantity + 1)} disabled={quantity >= available} aria-label={t("plusOne")}>+</button>
        </div>
      )}
      <button className="button btnPpal" type="button" onClick={handleAdd} disabled={available === 0}>
        {t(book.stock === 0 ? "unavailable" : available === 0 ? "maxInCart" : "add")}
      </button>
      <p className="cart-add__status" role="status">
        {inCart > 0 ? t("addedStatus", { count: inCart, available }) : ""}
      </p>
    </div>
  )
}
