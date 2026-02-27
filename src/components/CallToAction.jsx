import React from 'react'
import './CallToAction.css'

const CallToAction = () => {
  return (
    <section className="call-to-action">
      <div className="cta-container">
        <h2 className="cta-title">¿Listo para transformar tu negocio?</h2>
        <p className="cta-subtitle">
          Hablemos de cómo la inteligencia artificial puede llevar tu empresa al siguiente nivel.
        </p>
        <button className="cta-button-large">Contáctanos</button>
      </div>
    </section>
  )
}

export default CallToAction

