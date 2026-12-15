import { useEffect, useState } from "react"
import { LanguageContext } from "./LanguageContext"

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try { return window.localStorage.getItem("relatos-de-papel:language") === "en" ? "en" : "es" }
    catch { return "es" }
  })

  useEffect(() => {
    try { window.localStorage.setItem("relatos-de-papel:language", language) }
    catch { /* El idioma sigue funcionando si storage no está disponible. */ }
  }, [language])

  function changeLanguage(next) {
    if (next === "es" || next === "en") setLanguage(next)
  }

  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage }}>{children}</LanguageContext.Provider>
}
