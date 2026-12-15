import "./Landing.css";
import Hero from "./components/Hero/Hero";
import { GridSection } from "../../components/ui/GridSection/GridSection";
import BenefitsBar from "./components/BenefitsBar/BenefitsBar";
import { ExploreCollection } from "./components/ExploreCollection/ExploreCollection";
import { LibroDelMes } from "./components/libroDelMes/LibroDelMes";
import drama from "../../assets/images/genero/drama.jpg";

const Landing = () => {
  return (
    <section id="landing" className="">
      <GridSection>
        {/* Contenedor con grilla para las secciones de landing */}
        {/*Componente Hero */}
        <Hero />
        <BenefitsBar />
        <ExploreCollection />
        <LibroDelMes
          mes="Diciembre"
          titulo="Pedro Páramo"
          autor="Juan Rulfo"
          genero="Realismo mágico"
          calificacion="4.9"
          totalResenas="2.1k reseñas"
          portada={drama}
          sinopsis="Juan Preciado viaja a Comala en busca de su padre y descubre un pueblo habitado por ecos y memorias."
          to="/libros/pedro-paramo"
        />
      </GridSection>
    </section>
  );
};

export default Landing;
