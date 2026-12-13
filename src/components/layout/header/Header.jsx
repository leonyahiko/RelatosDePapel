import "./Header.css"
import { Logo } from "../../ui/Logo/Logo"
const Header = ({children}) => {
  return (
    <header>
        <Logo />
        {children}
    </header>
  )
}

export default Header