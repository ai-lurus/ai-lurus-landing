import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-text-container">
            <span className="logo-text">ai-lurus.</span>
            <span className="logo-tagline">CONFIANZA EN TECNOLOGIA</span>
          </div>
        </div>
        <nav className="nav">
          <a href="#inicio" className="nav-link">Inicio</a>
          <a href="#servicios" className="nav-link">Servicios</a>
          <a href="#sobre-nosotros" className="nav-link">Sobre Nosotros</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

