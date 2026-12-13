import "./Stars.css"
import { useState } from "react";

export const StarRating = ({ totalStars = 5, value = 0, onChange }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="star-rating" onMouseLeave={() => setHover(0)}>
      {Array.from({ length: totalStars }, (_, index) => {
        const starValue = index + 1;
        const isActive = starValue <= (hover || value);

        return (
          <button key={starValue} type="button" className={`star-btn ${isActive ? "active" : ""}`} onClick={() => onChange && onChange(starValue)}
            onMouseEnter={() => setHover(starValue)} aria-label={`Calificar con ${starValue} ${starValue === 1 ? "estrella" : "estrellas"}`}>
            ★
          </button>
        );
      })}
    </div>
  );
};

/** Componente para mostrar una calificación en estrellas 
 
Para usarlo compañeros, importe el componente y pásale las props necesarias:
<StarRating totalStars={5} value={4.9} onChange={(value) => console.log(`Calificación seleccionada: ${value}`)} />
*/