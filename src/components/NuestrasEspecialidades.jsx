import React from 'react'
import './NuestrasEspecialidades.css'

const especialidades = [
  {
    id: 1,
    title: 'Inteligencia Artificial Ética',
    description: 'Desarrollamos soluciones de IA responsables, transparentes y justas, asegurando que la tecnología beneficie a la sociedad sin sesgos ni prejuicios.',
    icon: 'brain',
    hasSustainability: true
  },
  {
    id: 2,
    title: 'Análisis Predictivo',
    description: 'Utilizamos modelos avanzados para prever tendencias y comportamientos, permitiendo a nuestros clientes tomar decisiones proactivas y basadas en datos.',
    icon: 'chart'
  },
  {
    id: 3,
    title: 'Automatización de Procesos',
    description: 'Implementamos sistemas inteligentes que automatizan tareas repetitivas, optimizando la eficiencia operativa y liberando el potencial humano.',
    icon: 'robot'
  },
  {
    id: 4,
    title: 'Machine Learning',
    description: 'Creamos algoritmos que aprenden de los datos para mejorar su rendimiento con el tiempo, ofreciendo soluciones que evolucionan con tu negocio.',
    icon: 'learning'
  },
  {
    id: 5,
    title: 'Procesamiento de Lenguaje',
    description: 'Desarrollamos sistemas capaces de comprender y generar lenguaje humano, facilitando la interacción y el análisis de información no estructurada.',
    icon: 'language'
  },
  {
    id: 6,
    title: 'Visión por Computadora',
    description: 'Nuestra tecnología permite a las máquinas interpretar y comprender el mundo visual, abriendo nuevas posibilidades en análisis de imágenes y video.',
    icon: 'vision'
  }
]

const Icon = ({ type }) => {
  const icons = {
    brain: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8 2 6 4 6 8C6 10 7 11.5 8 12.5C7.5 13.5 7 14.5 7 16C7 18 8.5 19.5 10.5 19.5C11 19.5 11.5 19.3 12 19C12.5 19.3 13 19.5 13.5 19.5C15.5 19.5 17 18 17 16C17 14.5 16.5 13.5 16 12.5C17 11.5 18 10 18 8C18 4 16 2 12 2Z" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 10L10 11L15 6" stroke="#4A9EFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    chart: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3V21H21" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 16L11 12L15 8L21 14" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 14H15V8" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    robot: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="7" width="14" height="12" rx="2" stroke="#4A9EFF" strokeWidth="2"/>
        <circle cx="9" cy="11" r="1" fill="#4A9EFF"/>
        <circle cx="15" cy="11" r="1" fill="#4A9EFF"/>
        <path d="M9 15H15" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 7V3" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 3H16" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    learning: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="#4A9EFF" strokeWidth="2"/>
        <path d="M12 6V12L16 14" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="2" fill="#4A9EFF"/>
      </svg>
    ),
    language: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="#4A9EFF" strokeWidth="2"/>
        <path d="M2 12H22" stroke="#4A9EFF" strokeWidth="2"/>
        <path d="M12 2C14.5 5.5 15.5 8.5 15.5 12C15.5 15.5 14.5 18.5 12 22" stroke="#4A9EFF" strokeWidth="2"/>
        <path d="M12 2C9.5 5.5 8.5 8.5 8.5 12C8.5 15.5 9.5 18.5 12 22" stroke="#4A9EFF" strokeWidth="2"/>
      </svg>
    ),
    vision: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="#4A9EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" stroke="#4A9EFF" strokeWidth="2"/>
      </svg>
    )
  }
  
  return icons[type] || icons.brain
}

const NuestrasEspecialidades = () => {
  return (
    <section className="nuestras-especialidades">
      <div className="especialidades-container">
        <div className="especialidades-header">
          <h2 className="especialidades-title">Nuestras Especialidades</h2>
          <p className="especialidades-subtitle">
            Dominamos diversas áreas de la inteligencia artificial para ofrecer soluciones integrales y a la medida de tus necesidades.
          </p>
        </div>
        <div className="especialidades-grid">
          {especialidades.map((especialidad) => (
            <div key={especialidad.id} className="especialidad-card">
              {especialidad.hasSustainability && (
                <div className="sustainability-text">SUSTAINABILITY</div>
              )}
              <div className="card-icon-wrapper">
                <Icon type={especialidad.icon} />
              </div>
              <h3 className="card-title">{especialidad.title}</h3>
              <p className="card-description">{especialidad.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NuestrasEspecialidades

