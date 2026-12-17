import "./ExploreCollection.css"
import { PrimaryTitle,SecTitle } from "../../../../components/ui/Title/Title"
import CardCollection from "../../../../components/Cards/CardCollection/CardCollection"
import accion from "../../../../assets/images/genero/accion.jpg"
import anime from "../../../../assets/images/genero/anime.jpg"
import conocimiento from "../../../../assets/images/genero/conocimiento.jpg"
import thriller from "../../../../assets/images/genero/Thriller.jpg"
import fantasia from "../../../../assets/images/genero/Aventuras.jpg"
import biografia from "../../../../assets/images/genero/ensayo.jpg"
import comedia from "../../../../assets/images/genero/comedia.jpg"
import drama from "../../../../assets/images/genero/drama.jpg"
import romance from "../../../../assets/images/genero/romance.jpg"
import arte from "../../../../assets/images/genero/arte.jpg"
import educacion from "../../../../assets/images/genero/educacion.jpg"
import historico from "../../../../assets/images/genero/experiencia.jpg"
import { LinkButton } from "../../../../components/ui/Button/LinkButton"
import { useScrollReveal } from '../../../../hooks/useScrollReveal';





export const ExploreCollection = () => {
  const { elementRef, isVisible } = useScrollReveal();
  return (
    <section ref={elementRef} className={`explore-collection reveal ${isVisible ? 'reveal--visible' : ''}`}>
      <div className="explore-collection__container-title">
        <SecTitle text={"Colección por género"} acent />
        <PrimaryTitle text={"Explora Nuestra Colección"}/>
      </div>
      <div className="explore-collection__container-generos">
        <CardCollection text={"Acción"} link={"/catalogo"} image={accion} />
        <CardCollection text={"Thriller"} link={"/catalogo"} image={thriller} />
        <CardCollection text={"Comedia"} link={"/catalogo"} image={comedia} />
        <CardCollection text={"Conocimiento"} link={"/catalogo"} image={conocimiento} />
        <CardCollection text={"Juvenil"} link={"/catalogo"} image={anime} />
        <CardCollection text={"Educación"} link={"/catalogo"} image={educacion} />
        <CardCollection text={"Fantasía"} link={"/catalogo"} image={fantasia} />
        <CardCollection text={"Biografias"} link={"/catalogo"} image={biografia} />
        <CardCollection text={"Drama"} link={"/catalogo"} image={drama} />
        <CardCollection text={"Artísticos"} link={"/catalogo"} image={arte} />
        <CardCollection text={"Romance"} link={"/catalogo"} image={romance} />
        <CardCollection text={"Historia"} link={"/catalogo"} image={historico} />
        
      </div>
      <div className="explore-collection__verMas">
        <LinkButton variant={"secondary"} fullWidth={false} link={"catalogo"}>Ver todos</LinkButton>
      </div>
        
    </section>
  )
}
