import "./ExploreCollection.css"
import { PrimaryTitle,SecTitle } from "../../../../components/ui/Title/Title"

export const ExploreCollection = () => {
  return (
    <section className="explore-collection">
        <div className="explore-collection__container-title">
            <SecTitle text={"Busca por género"} acent />
            <PrimaryTitle text={"Explora Nuestra Colección"}/>
        </div>
    </section>
  )
}
