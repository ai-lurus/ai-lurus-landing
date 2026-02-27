import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-column">
            <div className="footer-logo">
              <div className="logo-text-container">
                <span className="logo-text">ai-lurus.</span>
                <span className="logo-tagline">CONFIANZA EN TECNOLOGIA</span>
              </div>
            </div>
          </div>
          
          <div className="footer-column">
            <h3 className="footer-column-title">CONTACTO</h3>
            <a href="mailto:contacto@ai-lurus.com" className="footer-email">
              contacto@ai-lurus.com
            </a>
          </div>
        </div>
        <div className="footer-copyright">
          <p>Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

