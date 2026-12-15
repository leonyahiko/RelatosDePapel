import "./LibroDelMes.css";
import { Novedad } from "../../../../components/ui/Info/Novedad";
import { Star } from "lucide-react";

export const LibroDelMes = (/*{
  mes,
  titulo = "La sombra del viento",
  autor = "Carlos Ruiz Zafón",
  sinopsis = "Un amanecer de 1945 en la Barcelona gótica, un librero lleva a su hijo al Cementerio de los Libros Olvidados y abre un misterio que marcará su vida.",
  portada,
  calificacion = "4.9",
  totalResenas = "840 reseñas",
  genero = "Ficción contemporánea",
  to = "/catalogo",
}*/) => {
  return (
    <article className="libro-mes" aria-label={`Libro del mes:`}>
      <div className="libro-mes__container">
        <Novedad estilo={"destacado"} text={"Libro del mes"} icon={<Star size={11} color="#5C4D1E" strokeWidth={3} />} ></Novedad>
      </div>
    </article>
  );
};