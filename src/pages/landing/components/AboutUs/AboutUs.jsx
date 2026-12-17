import { Link } from 'react-router-dom';
import { BookOpen, Globe, HeartHandshake, Award, ArrowRight } from 'lucide-react';
import { useScrollReveal } from "../../../../hooks/useScrollReveal.js"

import './AboutUs.css';

export const AboutUs = () => {
    
  const { elementRef, isVisible } = useScrollReveal();
  const pillars = [
    {
      id: 1,
      icon: BookOpen,
      title: 'Curaduría Literaria',
      description:
        'Seleccionamos cada obra cuidando tanto los clásicos imprescindibles como las voces contemporáneas más relevantes.',
      variant: 'blue',
    },
    {
      id: 2,
      icon: Globe,
      title: 'Alcance Sin Fronteras',
      description:
        'Llevamos libros físicos a tu puerta y ofrecemos acceso inmediato en formato digital desde cualquier lugar.',
      variant: 'amber',
    },
    {
      id: 3,
      icon: HeartHandshake,
      title: 'Comunidad Lectora',
      description:
        'Fomentamos el intercambio de ideas mediante reseñas verificadas y espacios de encuentro entre lectores.',
      variant: 'blue',
    },
  ];

  const stats = [
    { id: 1, value: '+15 años', label: 'De tradición librera' },
    { id: 2, value: '+10.000', label: 'Títulos disponibles' },
    { id: 3, value: '+50.000', label: 'Lectores activos' },
  ];

  return (
    <section ref={elementRef} className={`about reveal ${isVisible ? 'reveal--visible' : ''}`} aria-labelledby="about-title">
      <div className="about__container">
        {/* Bloque Superior: Historia y Cifras */}
        <div className="about__main">
          <div className="about__story">
            <span className="about__eyebrow">
              <Award size={15} /> Nuestra Esencia
            </span>

            <h2 id="about-title" className="about__title">
              Preservamos el amor por los libros en la era digital
            </h2>

            <p className="about__text">
              En <strong>Relatos de Papel</strong> nacimos con la vocación de conectar a cada lector
              con historias capaces de transformar su mirada. Hoy damos un paso hacia el futuro
              extendiendo nuestra librería tradicional al entorno digital, manteniendo la calidez,
              el criterio editorial y el acompañamiento personalizado de siempre.
            </p>

            <p className="about__text">
              Ya sea que prefieras el aroma del papel impreso o la inmediatez de una edición
              digital, trabajamos para que tu experiencia de lectura sea sencilla, segura y
              enriquecedora.
            </p>

            <Link to="/catalogo" className="about__cta">
              Explorar nuestra librería <ArrowRight size={17} />
            </Link>
          </div>

          {/* Tarjeta lateral de métricas */}
          <div className="about__metrics-card">
            <div className="about__quote-box">
              <p className="about__quote">
                “Un libro abierto es un cerebro que habla; cerrado, un amigo que espera; olvidado,
                un alma que perdona.”
              </p>
              <span className="about__quote-author">— Proverbio literario</span>
            </div>

            <div className="about__stats-grid">
              {stats.map((stat) => (
                <div key={stat.id} className="about__stat-item">
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bloque Inferior: 3 Pilares */}
        <div className="about__pillars">
          {pillars.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <article key={pillar.id} className="about-pillar">
                <div
                  className={`about-pillar__icon ${
                    pillar.variant === 'amber'
                      ? 'about-pillar__icon--amber'
                      : 'about-pillar__icon--blue'
                  }`}
                >
                  <IconComponent size={22} strokeWidth={1.85} />
                </div>
                <h3 className="about-pillar__title">{pillar.title}</h3>
                <p className="about-pillar__desc">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;