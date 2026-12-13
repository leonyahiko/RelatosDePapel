/* Contenedor que tiene el estilo para crear un icono y una descripción de arriba a abajo */
import "./LogoDescription.css"
export const LogoDescriptionLeft = ({children, title, details, fondo}) => {
  const FONDO = { ambiente:"fondo-ambiente", destacado:"fondo-destacado" };
  return (
    <div className="LogoDescriptionLeft__container">
        {/*Aquí va a contener el icono */}
        <div className={`LogoDescriptionLeft__container-icono ${FONDO[fondo]} `}>
            {children}
        </div>
        {/*Aquí va a contener el titulo y la descripción */}
        <div className="LogoDescriptionLeft__container-description">
            <h3 className={`container-description__title`}>{title}</h3>
            <p className="container-description__details">{details}</p>
        </div>
    </div>
  )
}
