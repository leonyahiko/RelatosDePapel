import "./ExploreCollection.css"
import { PrimaryTitle,SecTitle } from "../../../../components/ui/Title/Title"
import CardCollection from "../../../../components/Cards/CardCollection/CardCollection"
import accion from "../../../../assets/images/genero/accion.jpg"
import anime from "../../../../assets/images/genero/anime.jpg"
import conocimiento from "../../../../assets/images/genero/conocimiento.jpg"
import thriller from "../../../../assets/images/genero/Thriller.jpg"
import { LinkButton } from "../../../../components/ui/Button/LinkButton"


export const ExploreCollection = () => {
  return (
    <section className="explore-collection">
      <div className="explore-collection__container-title">
        <SecTitle text={"Colección por género"} acent />
        <PrimaryTitle text={"Explora Nuestra Colección"}/>
      </div>
      <div className="explore-collection__container-generos">
        <CardCollection text={"Acción"} link={"/catalogo"} image={accion} />
        <CardCollection text={"Thriller"} link={"/catalogo"} image={thriller} />
        <CardCollection text={"Conocimiento"} link={"/catalogo"} image={conocimiento} />
        <CardCollection text={"Infantiles"} link={"/catalogo"} image={anime} />
      </div>
      <div className="explore-collection__verMas">
        <LinkButton variant={"secondary"} fullWidth={false} >Ver todos</LinkButton>
      </div>
        
    </section>
  )
}
