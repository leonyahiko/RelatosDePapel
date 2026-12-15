import Header from "./components/layout/header/Header"
import AppRouter from "./routes/AppRouter"
import Main from "./components/layout/main/Main"
import Footer from "./components/layout/footer/Footer"
import { PerfilCheckoutProviders } from "./pages/perfil/providers/PerfilCheckoutProviders"

import "./App.css"

const App = () => {
  return (

    <PerfilCheckoutProviders>
      <div className="prueba">
        <Header />
        <Main>
          <AppRouter />
        </Main>
        <Footer />
      </div>
    </PerfilCheckoutProviders>
  )
}

export default App