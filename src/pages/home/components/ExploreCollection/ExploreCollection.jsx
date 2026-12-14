import "./ExploreCollection.css"
import { PrimaryTitle,SecTitle } from "../../../../components/ui/Title/Title"
import CardCollection from "../../../../components/Cards/CardCollection/CardCollection"
import accion from "../../../../assets/images/genero/accion.jpg"
import aventura from "../../../../assets/images/genero/aventuras.jpg"
import comedia from "../../../../assets/images/genero/comedia.jpg"
import thriller from "../../../../assets/images/genero/Thriller.jpg"
import { LinkButton } from "../../../../components/ui/Button/LinkButton"


export const ExploreCollection = () => {
  return (
    <section className="explore-collection">
      <div className="explore-collection__container-title">
        <SecTitle text={"Busca por género"} acent />
        <PrimaryTitle text={"Explora Nuestra Colección"}/>
      </div>
      <div className="explore-collection__container-generos">
        <CardCollection text={"Acción"} link={"/catalogo"} image={accion} />
        <CardCollection text={"Aventuras"} link={"/catalogo"} image={aventura} />
        <CardCollection text={"Comedia"} link={"/catalogo"} image={comedia} />
        <CardCollection text={"Thriller"} link={"/catalogo"} image={thriller} />
      </div>
      <div className="explore-collection__verMas">
        <LinkButton variant={"secondary"} fullWidth={false} >Ver más</LinkButton>
      </div>
        
    </section>
  )
}
