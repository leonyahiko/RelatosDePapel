import CartHeader from "./pages/carrito/components/CartHeader"
import CartPanel from "./pages/carrito/components/CartPanel"
import AppRouter from "./routes/AppRouter"
import Main from "./components/layout/main/Main"
import Footer from "./components/layout/footer/Footer"
import { PerfilCheckoutProviders } from "./pages/perfil/providers/PerfilCheckoutProviders"
import ScrollToTop from "./components/ui/ScrollToTop/ScrollToTop"

import "./App.css"
import LanguageProvider from "./context/LanguageProvider"

const App = () => {
  return (

    <PerfilCheckoutProviders>
      <ScrollToTop />
      <LanguageProvider>
      <div className="prueba">
        <CartHeader />
        <Main>
          <CartPanel />
          <AppRouter />
        </Main>
        <Footer />
      </div>
      </LanguageProvider>
    </PerfilCheckoutProviders>
  )
}

export default App
