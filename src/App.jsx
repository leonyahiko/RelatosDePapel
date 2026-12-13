import Header from "./components/layout/header/Header"
import AppRouter from "./routes/AppRouter"
import Main from "./components/layout/main/Main"
import "./App.css"

const App = () => {
  return (
    <div className="prueba">
        <Header></Header>
        <Main>
            <AppRouter />
        </Main> 

    </div>
  )
}

export default App