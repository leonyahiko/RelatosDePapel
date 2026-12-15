import Header from "../../../components/layout/header/Header"
import { useCart } from "../../checkout/context/CartContext"
import CartPersistence from "./CartPersistence"
import useLanguage from "../../../hooks/useLanguage"

export default function CartHeader() {
  const { totalUnits } = useCart()
  const { language, setLanguage } = useLanguage()
  return <><CartPersistence /><Header cartCount={totalUnits} language={language} onLanguageChange={setLanguage} /></>
}
