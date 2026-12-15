import { useContext } from "react"
import { LanguageContext } from "../context/LanguageContext"
import { cartMessages, genreNames } from "../pages/carrito/utils/cartMessages"

export default function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage requiere LanguageProvider")
  const { language } = context
  function t(key, values = {}) {
    const template = cartMessages[language][key] ?? cartMessages.es[key] ?? key
    return template.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""))
  }
  return {
    ...context,
    t,
    countLabel: (count, key) => `${count} ${t(count === 1 ? key : `${key}s`)}`,
    formatPrice: (amount) => new Intl.NumberFormat(language === "en" ? "en-IE" : "es-ES", { style: "currency", currency: "EUR" }).format(amount),
    genreLabel: (genre) => language === "en" ? (genreNames[genre] ?? genre) : genre,
  }
}
