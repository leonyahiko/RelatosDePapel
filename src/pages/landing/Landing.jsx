import "./Landing.css";
import Hero from "./components/Hero/Hero";
import { GridSection } from "../../components/ui/GridSection/GridSection";
import BenefitsBar from "./components/BenefitsBar/BenefitsBar";
import { ExploreCollection } from "./components/ExploreCollection/ExploreCollection";
import { BookOfTheMonth } from "./components/libroDelMes/BookOfTheMonth";
import { Comunidad } from "./components/Comunidad/Comunidad";
import PopularBooks from "./components/PopularBooks/PopularBooks";
import AboutUs from "./components/AboutUs/AboutUs";
//import Login from "../auth/Login/Login";

const Landing = () => {
  return (
    <section id="landing" className="">
      <GridSection>
        {/* Contenedor con grilla para las secciones de landing */}
        {/*Componente Hero */}
        <Hero />
        <BenefitsBar />
        <ExploreCollection />
        <BookOfTheMonth/>
        <Comunidad />
        <PopularBooks />
        <AboutUs/>
      </GridSection>
    </section>
  );
};

export default Landing;
