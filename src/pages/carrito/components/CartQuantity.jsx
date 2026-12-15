import { useId, useState } from "react"
import useLanguage from "../../../hooks/useLanguage"

export default function CartQuantity({ title, quantity, stock, onChange }) {
  const { t } = useLanguage()
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState(false)
  const id = useId()

  function commit() {
    if (draft === null) return
    const next = Number(draft)
    if (draft.trim() === "" || !Number.isSafeInteger(next) || next < 1 || next > stock) {
      setError(true)
    } else {
      onChange(next)
      setError(false)
    }
    setDraft(null)
  }

  function step(next) {
    setError(false)
    setDraft(null)
    onChange(next)
  }

  return (
    <div className="cart-quantity-field">
      <label htmlFor={id}>{t("quantity")}</label>
      <div className="cart-quantity">
        <button type="button" aria-label={t("reduce", { title })} disabled={quantity <= 1} onClick={() => step(quantity - 1)}>−</button>
        <input id={id} type="number" inputMode="numeric" min="1" max={stock} step="1"
          aria-label={t("quantityOf", { title })} aria-describedby={`${id}-hint`} aria-invalid={Boolean(error)}
          value={draft ?? quantity}
          onChange={(event) => { setDraft(event.target.value); setError(false) }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") { event.preventDefault(); event.currentTarget.blur() }
            if (event.key === "Escape") { setDraft(null); setError(false) }
          }} />
        <button type="button" aria-label={t("increase", { title })} disabled={quantity >= stock} onClick={() => step(quantity + 1)}>+</button>
      </div>
      <p id={`${id}-hint`} className={error ? "cart-field-error" : "cart-field-hint"} aria-live="polite">
        {error ? t("quantityError", { stock, quantity }) : t(quantity === stock ? "stockReached" : "stockAvailable", { stock })}
      </p>
    </div>
  )
}
