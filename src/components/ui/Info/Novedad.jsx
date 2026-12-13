import "./Novedad.css"

const ESTILOS_NOVEDAD = {
  ambiente: "ambiente",
  destacado: "destacado",
  discreto: "discreto",
}

export const Novedad = ({ icon, icon2, text, estilo = "discreto" }) => {
  const claseEstilo = ESTILOS_NOVEDAD[estilo] ?? ESTILOS_NOVEDAD.discreto

  return (
    <div className="container-novedad">
      <div className={`novedad ${claseEstilo}`}>
        {icon && <div className="icono">{icon}</div>}
        {text && <span className="novedad-texto">{text}</span>}
        {icon2 && <div className="icono2">{icon2}</div>}
      </div>
    </div>
  )
}
