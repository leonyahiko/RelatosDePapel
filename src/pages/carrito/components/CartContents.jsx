import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, BookOpen, Check, Trash2, X } from "lucide-react"
import { useCart } from "../../checkout/context/CartContext"
import { centsToUnits } from "../../checkout/utils/money"
import CartQuantity from "./CartQuantity"
import useLanguage from "../../../hooks/useLanguage"
import CartSummary from "./CartSummary/CartSummary"

export default function CartContents({ compact = false }) {
  const { items, totalUnits, getLineDetail, updateQuantity, removeItem, clearCart } = useCart()
  const { t, countLabel, formatPrice, genreLabel } = useLanguage()
  const [confirmClear, setConfirmClear] = useState(false)
  const [notice, setNotice] = useState(null)
  const heading = useRef(null)

  function remove(book) {
    removeItem(book.id)
    setConfirmClear(false)
    setNotice({ key: "removed", values: { title: book.title } })
    heading.current?.focus()
  }

  function emptyCart() {
    clearCart()
    setConfirmClear(false)
    setNotice({ key: "cleared" })
    heading.current?.focus()
  }

  return (
    <div className={`cart-layout${compact ? " cart-layout--compact" : ""}`}>
      <div className="cart-products">
        <div className="cart-products__heading">
          <h2 tabIndex={-1} ref={heading}>{countLabel(items.length, "book")}<span> / {countLabel(totalUnits, "unit")}</span></h2>
          {items.length > 0 && !confirmClear && <button className="cart-text-button" type="button" onClick={() => setConfirmClear(true)}><Trash2 size={14} aria-hidden="true" />{t("clear")}</button>}
        </div>
        <p className="cart-notice" role="status">{notice ? t(notice.key, notice.values) : ""}</p>
        {confirmClear && items.length > 0 && (
          <div className="cart-confirm" role="group" aria-label={t("confirmClear")}>
            <p>{t("clearQuestion")}</p>
            <div>
              <button className="cart-text-button" type="button" onClick={() => { setConfirmClear(false); heading.current?.focus() }}>{t("cancel")}</button>
              <button className="cart-cta cart-cta--small" type="button" onClick={emptyCart}>{t("yesClear")}</button>
            </div>
          </div>
        )}
        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty__art"><BookOpen size={68} strokeWidth={1} aria-hidden="true" /></div>
            <p className="cart-eyebrow">{t("emptyEyebrow")}</p>
            <h2>{t("emptyHeading")}</h2>
            <p>{t("emptyText")}</p>
            <Link className="cart-cta" to="/catalogo">{t("explore")} <span aria-hidden="true">→</span></Link>
          </div>
        ) : (
          <ul className="cart-list" aria-label={t("cartBooks")}>
            {items.map(({ bookId }) => {
              const detail = getLineDetail(bookId)
              if (!detail) return null
              const { book, quantity, lineCents } = detail
              return (
                <li className="cart-line" key={bookId}>
                  <Link className="cart-line__visual" to={`/libro/${book.id}`} aria-label={t("viewDetail", { title: book.title })}>
                    <img className="cart-line__cover" src={book.image} alt={t("cover", { title: book.title })} loading="lazy" />
                  </Link>
                  <div className="cart-line__info">
                    <p className="cart-eyebrow">{genreLabel(book.genre)}</p>
                    <h3><Link to={`/libro/${book.id}`}>{book.title}</Link></h3>
                    <p className="cart-line__author">{book.author}</p>
                    <p className="cart-line__unit">{formatPrice(book.price)} {t("perUnit")}</p>
                    <p className="cart-line__availability"><Check size={13} aria-hidden="true" /> {t(quantity === book.stock ? "lastUnits" : "available")}</p>
                    <CartQuantity title={book.title} quantity={quantity} stock={book.stock} onChange={(next) => updateQuantity(bookId, next)} />
                    <Link className="cart-line__detail" to={`/libro/${book.id}`}>{t("viewBook")} <ArrowUpRight size={14} aria-hidden="true" /></Link>
                  </div>
                  <div className="cart-line__actions">
                    <button className="cart-remove" type="button" aria-label={t("remove", { title: book.title })} onClick={() => remove(book)}><X size={20} aria-hidden="true" /></button>
                    <div><span>{t("lineTotal")}</span><strong>{formatPrice(centsToUnits(lineCents))}</strong></div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <CartSummary />
    </div>
  )
}
