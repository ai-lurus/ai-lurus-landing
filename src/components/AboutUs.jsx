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
              En AI-LURUS, creemos que cada empresa enfrenta desafíos únicos que requieren soluciones tecnológicas específicas. No creemos en soluciones universales. Hemos decidido resolver un problema real: la mayoría de las empresas no saben por dónde empezar con la transformación digital, y los proveedores les venden tecnología que no necesitan.
            </p>
          </div>
          <div className="about-section">
            <h3 className="section-title">Nuestra Misión</h3>
            <p className="section-text">
              Nuestra misión es simple: implementar exactamente la tecnología que tu empresa necesita. Esto puede ser una aplicación personalizada, una plataforma SaaS, automatización con IA/ML, integración de hardware, o una combinación de todo. Lo que importa es que funcione para tu negocio.
            </p>
          </div>
          <div className="about-section">
            <h3 className="section-title">Qué Nos Hace Diferentes</h3>
            <ul className="section-list">
              <li className="list-item">
                <strong>No vendemos por vender:</strong> Analizamos primero, recomendamos después
              </li>
              <li className="list-item">
                <strong>Equipo técnico real:</strong> Tenemos programadores expertos en IA, no solo consultores
              </li>
              <li className="list-item">
                <strong>Implementación completa:</strong> Software + hardware + integración + soporte
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs

