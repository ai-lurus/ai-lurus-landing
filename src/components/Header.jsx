import React from 'react'
import './Header.css'

const Header = ({ onOpenChat }) => {
  return (
    <header className="header">
      <div className="header-container">
        <a href="#inicio" className="logo" aria-label="ai-lurus inicio">
          <div className="logo-text-container">
            <span className="logo-text">ai-lurus.</span>
            <span className="logo-tagline">CONFIANZA EN TECNOLOGIA</span>
          </div>
        </a>
        <nav className="nav" aria-label="Navegación principal">
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#servicios" className="nav-link">Catálogo</a>
          <a href="#sobre-nosotros" className="nav-link">Nosotros</a>
          <button className="nav-cta" onClick={onOpenChat}>
            Habla con IA
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
