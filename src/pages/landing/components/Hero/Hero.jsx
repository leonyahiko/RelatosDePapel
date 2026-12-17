import "./Hero.css";
import { useEffect, useState } from "react";
import { Novedad } from "../../../../components/ui/Info/Novedad.jsx"
import { Sparkles, Star } from "lucide-react";
import { LinkButton } from "../../../../components/ui/Button/LinkButton.jsx";
import libros from "../../../../assets/images/imageLibrosPpal.png";
import user1 from "../../../../assets/images/users/user1.webp";
import user2 from "../../../../assets/images/users/user2.avif";
import user3 from "../../../../assets/images/users/user3.jpg";
import { useScrollReveal } from '../../../../hooks/useScrollReveal';


const Hero = () => {
  const { elementRef, isVisible } = useScrollReveal();
  //Define un useState para revisar que sea la versión movil
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false,
  );

  //UseEffect para que cuando llegue a 768px los botones pasen a ubicación por filas (row)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };

    handleResize();
    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  const users = [user1, user2, user3];
  const viewUsers = (
    <div className="style-users">
      {users.map((n, i) => (
        <img key={i} src={n} className="size-users" alt="" />
      ))}
    </div>
  );
  const stars = <div className="colorStar">★★★★★</div>;

  return (
    <section id="hero" ref={elementRef} className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
      {/*---- Contenedor de botones e información del Hero ----*/}
      <div className="hero__content-hero">
        <Novedad
          text={"Nueva Temporada"}
          estilo="ambiente"
          icon={<Sparkles size={11} />}
        />
        <h2>Descubre tu proxima gran lectura</h2>
        <p className="description">
          Una selección curada de literatura contemporanea, ensayos y clasicos
          inolvidables para mentes curiosas.
        </p>

        {/*Contenedor de botones */}
        <div className="container-buttons">
          <LinkButton variant={"primary"} fullWidth={isMobile} link={"catalogo"}>
            Explorar catálogo
          </LinkButton>
          <LinkButton variant={"secondary"} fullWidth={isMobile} link={"novedades"}>
            Ver novedades
          </LinkButton>
        </div>

        {/*Pequeña vista para indicar la cantidad de usuarios activos*/}
        <div className="hero__container-novedad">
          <Novedad
            text={"Mas de 50.000 usuarios activos"}
            icon={viewUsers}
            icon2={stars}
          />
        </div>
      </div>

      {/*---- Contenedor de botones e información del Hero ----*/}

      <div className="hero__content-image">
        <img src={libros} alt="" />
        <div className="resena-hero">
          <Novedad
            text={"4.9 (1.2k reseñas)"}
            estilo="destacado"
            icon={<Star size={12} color="#5C4D1E" strokeWidth={3} />}
          />
        </div>
        <div className="resena-hero2">
          <Novedad text={"Destacado de la semana"} estilo="destacado" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
