import React from 'react'
import './NuestraEsencia.css'

const NuestraEsencia = () => {
  return (
    <section className="nuestra-esencia">
      <div className="esencia-container">
        <div className="esencia-content">
          <div className="esencia-text">
            <h2 className="esencia-title">Nuestra Esencia</h2>
            <p className="esencia-paragraph">
              En AI-LURUS, nuestra misión es democratizar el acceso a soluciones de inteligencia artificial de vanguardia, permitiendo a las empresas de todos los tamaños optimizar procesos, innovar y alcanzar su máximo potencial.
            </p>
            <p className="esencia-paragraph">
              Nuestra visión es ser líderes en la creación de un futuro donde la tecnología y la humanidad colaboran para resolver los problemas más complejos.
            </p>
          </div>
          <div className="esencia-image">
            <div className="image-placeholder">
              <svg width="100%" height="100%" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="600" height="400" fill="#f5f5f5"/>
                <circle cx="150" cy="150" r="40" fill="#4A9EFF" opacity="0.3"/>
                <circle cx="450" cy="150" r="40" fill="#4A9EFF" opacity="0.3"/>
                <circle cx="300" cy="250" r="40" fill="#4A9EFF" opacity="0.3"/>
                <rect x="100" y="100" width="200" height="150" rx="8" fill="#1e3a5f" opacity="0.1"/>
                <rect x="300" y="100" width="200" height="150" rx="8" fill="#1e3a5f" opacity="0.1"/>
                <line x1="150" y1="150" x2="300" y2="250" stroke="#4A9EFF" strokeWidth="2" opacity="0.5"/>
                <line x1="450" y1="150" x2="300" y2="250" stroke="#4A9EFF" strokeWidth="2" opacity="0.5"/>
                <line x1="150" y1="150" x2="450" y2="150" stroke="#4A9EFF" strokeWidth="2" opacity="0.5"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NuestraEsencia

