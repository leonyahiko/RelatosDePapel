/*Barra de beneficios, donde se indica al usuario la seguridad de las transacciones y la rapidez del envio */
import "./BenefitsBar.css";
import { LogoDescriptionLeft } from "../../../../components/ui/LogoDescription/LogoDescription";
import { useScrollReveal } from '../../../../hooks/useScrollReveal';
import { ShieldCheck,PlaneTakeoff, Headset, HeartHandshake } from "lucide-react";
const BenefitsBar = () => {
  const { elementRef, isVisible } = useScrollReveal();
  return (
    <section ref={elementRef} className={`section-beneficios reveal ${isVisible ? 'reveal--visible' : ''}`}>
      <section className="container-beneficios">
        <LogoDescriptionLeft title={"Compra segura"} details={"Protección en todas tus compras."} fondo={"ambiente"}><ShieldCheck size={25} color="var(--bg-acent1)" strokeWidth={2} /></LogoDescriptionLeft>
        <LogoDescriptionLeft title={"Envío rapido"} details={"4 a 5 día hábiles con transportadora certificada."} fondo={"destacado"}><PlaneTakeoff size={25} color="var(--bg-acent2)" strokeWidth={2} /></LogoDescriptionLeft>
        <LogoDescriptionLeft title={"Soporte 24/7"} details={"En caso de novedades con tu compra."} fondo={"ambiente"}><Headset size={25} color="var(--bg-acent1)" strokeWidth={2} /></LogoDescriptionLeft>
        <LogoDescriptionLeft title={"Devolución"} details={"Hasta 10 días despues de recibir."} fondo={"destacado"}><HeartHandshake size={25} color="var(--bg-acent2)" strokeWidth={2} /></LogoDescriptionLeft>
      </section>
    </section>
  )
}
export default BenefitsBar;

