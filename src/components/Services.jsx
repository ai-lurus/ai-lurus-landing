import React from 'react'
import './Services.css'

const services = [
  {
    id: 1,
    title: 'Consultoría',
    description: 'Nuestros servicios de consultoría te ayudan a navegar el complejo panorama de TI con facilidad.',
    icon: 'lightbulb',
    services: [
      'Estrategias de TI personalizadas',
      'Asesoramiento experto de veteranos de la industria',
      'Análisis integral de negocio'
    ]
  },
  {
    id: 2,
    title: 'Desarrollo de Software',
    description: 'Ofrecemos servicios de desarrollo de software de extremo a extremo para dar vida a tus ideas.',
    icon: 'code',
    services: [
      'Desarrollo de aplicaciones personalizadas',
      'Metodologías ágiles',
      'Soluciones escalables para cualquier tamaño de negocio'
    ]
  },
  {
    id: 3,
    title: 'Automatización de Procesos',
    description: 'Optimizamos tus operaciones mediante soluciones de automatización inteligente adaptadas a las necesidades de tu negocio.',
    icon: 'shield',
    services: [
      'Automatización y optimización de flujos de trabajo',
      'Integración de sistemas y herramientas existentes',
      'Monitoreo y mejora continua'
    ]
  },
  {
    id: 4,
    title: 'Implementación de Hardware',
    description: 'Aseguramos que tu negocio tenga la infraestructura física adecuada para respaldar tus operaciones.',
    icon: 'headset',
    services: [
      'Instalación y configuración de equipos necesarios',
      'Integración con sistemas existentes',
      'Mantenimiento continuo y soporte técnico'
    ]
  }
]

const Icon = ({ type }) => {
  const icons = {
    lightbulb: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2V4M12 20V22M4 12H2M6.31412 6.31412L4.8999 4.8999M17.6859 6.31412L19.1001 4.8999M6.31412 17.69L4.8999 19.1042M17.6859 17.69L19.1001 19.1042M22 12H20M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 9V13M12 13L10 15M12 13L14 15" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    code: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 6L4 12L8 18M16 6L20 12L16 18" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    shield: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12L11 14L15 10" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    headset: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 18V12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12V18" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H18C17.4696 21 16.9609 20.7893 16.5858 20.4142C16.2107 20.0391 16 19.5304 16 19V15C16 14.4696 16.2107 13.9609 16.5858 13.5858C16.9609 13.2107 17.4696 13 18 13H21V19Z" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H6C6.53043 21 7.03914 20.7893 7.41421 20.4142C7.78929 20.0391 8 19.5304 8 19V15C8 14.4696 7.78929 13.9609 7.41421 13.5858C7.03914 13.2107 6.53043 13 6 13H3V19Z" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  
  return icons[type] || icons.lightbulb
}

const Services = () => {
  return (
    <section className="services" id="servicios">
      <div className="services-container">
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                <Icon type={service.icon} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-list">
                {service.services.map((item, index) => (
                  <li key={index} className="service-item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

