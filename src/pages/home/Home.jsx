import "./Home.css"
import Hero from "./components/Hero/Hero"
import {GridSection} from "../../components/ui/GridSection/GridSection"
import BenefitsBar from "./components/BenefitsBar/BenefitsBar"
import { ExploreCollection } from "./components/ExploreCollection/ExploreCollection"


const Home = () => {
  return (
    <section id="home" className="">
      <GridSection>{/* Contenedor con grilla para las secciones de home */}
        {/*Componente Hero */}
        <Hero/>
        <BenefitsBar />
        <ExploreCollection />
      </GridSection>
    </section>
  )
}

export default Home