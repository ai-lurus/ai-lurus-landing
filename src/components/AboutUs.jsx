import React from 'react'
import './AboutUs.css'

const AboutUs = () => {
  return (
    <section className="about-us" id="sobre-nosotros">
      <div className="about-container">
        <h2 className="about-title">Sobre Nosotros</h2>
        <div className="about-content">
          <div className="about-section">
            <h3 className="section-title">Quiénes Somos</h3>
            <p className="section-text">
              Cada empresa tiene desafíos únicos. No creemos en soluciones genéricas: primero entendemos tu negocio y luego recomendamos exactamente lo que necesitas.
            </p>
          </div>
          <div className="about-section">
            <h3 className="section-title">Nuestra Misión</h3>
            <p className="section-text">
              Implementar la tecnología correcta para tu empresa — ni más, ni menos. Lo que importa es que funcione para tu operación.
            </p>
          </div>
          <div className="about-section">
            <h3 className="section-title">Qué Nos Hace Diferentes</h3>
            <ul className="section-list">
              <li className="list-item">
                <strong>Analizamos primero, recomendamos después:</strong> No vendemos tecnología por vender
              </li>
              <li className="list-item">
                <strong>Equipo técnico real:</strong> Programadores con experiencia en IA, no solo consultores
              </li>
              <li className="list-item">
                <strong>Acompañamiento completo:</strong> Desde el diseño hasta la implementación y el soporte
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
