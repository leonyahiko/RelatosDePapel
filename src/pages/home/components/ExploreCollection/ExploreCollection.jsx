import "./ExploreCollection.css"
import { PrimaryTitle,SecTitle } from "../../../../components/ui/Title/Title"
import { CardCollection } from "../../../../components/Cards/CardCollection/CardCollection"
//import accion from "../../../../assets/images/genero/accion.jpg"
//import aventura from "../../../../assets/images/genero/aventuras.jpg"
//import comedia from "../../../../assets/images/genero/comedia.jpg"
//import drama from "../../../../assets/images/genero/Thriller.jpg"


export const ExploreCollection = () => {
  return (
    <section className="explore-collection">
        <div className="explore-collection__container-title">
            <SecTitle text={"Busca por género"} acent />
            <PrimaryTitle text={"Explora Nuestra Colección"}/>
            <div className="explore-collection__container-generos">
                {/*<CardCollection img={accion} title={"Ficción"} url={"Catalogo"} />
                <CardCollection img={aventura} title={"Aventuras"} url={"Catalogo"} />
                <CardCollection img={comedia} title={"Comedia"} url={"Catalogo"} />
                <CardCollection img={drama} title={"Drama"} url={"Catalogo"} />*/}
                <CardCollection  />
            </div>
        </div>
    </section>
  )
}
