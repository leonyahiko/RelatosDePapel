import "./Button.css";
import { Link } from "react-router-dom";
export const LinkButton = ({children, variant, fullWidth, link}) => {
  const variants = {
        primary: "btnPpal",
        secondary: "btnSecond",
        acent: "btnAcent",
        fullAcent:"btnFullAcent"
    };
  return (
    <Link to={`${link}`} className={`${variants[variant]} button linkButton ${ fullWidth ? "fullWidth" : ""}`} >{children}</Link>
  )
}
