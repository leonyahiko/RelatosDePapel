import "./Title.css"
/*Para titulos de pagina de letra grande */
export const PrimaryTitle = ({text, acent}) => {
  return (
    <h2 className={`primary-title ${acent ? "color-acent": "color-title" }`}> {text} </h2>
  )
}

export const SecTitle = ({text, acent}) => {
  return (
    <h3 className={`sec-title ${acent ? "color-acent": "color-title" } `}>★  {text}  ★</h3>
  )
}
