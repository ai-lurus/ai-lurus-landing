import React from 'react'
import './CallToAction.css'

const CallToAction = ({ onOpenChat }) => {
  return (
    <section className="call-to-action">
      <div className="cta-container">
        <h2 className="cta-title">¿Listo para dar el siguiente paso?</h2>
        <p className="cta-subtitle">
          Cuéntale a nuestra IA qué necesita tu empresa y te ayuda a encontrar el camino correcto.
        </p>
        <div className="cta-buttons">
          <button className="cta-btn-primary" onClick={onOpenChat}>
            Consulta con IA ahora
          </button>
          <a href="mailto:contacto@ai-lurus.com" className="cta-btn-secondary">
            Escríbenos directo
          </a>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
