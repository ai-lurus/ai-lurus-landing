import React, { useState, useEffect } from 'react'
import './Header.css'

const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
  </svg>
)

const MoonIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
)

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
)

const XIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

const Header = ({ theme, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}${mobileOpen ? ' nav--mobile-open' : ''}`} id="mainNav">
      <div className="container">
        <div className="nav__inner">
          <a href="#inicio" className="nav__logo" onClick={closeMenu}>
            ai-lurus<span className="nav__logo-dot">.</span>
          </a>

          <ul className="nav__links" id="navLinks" role="list">
            <li><a href="#inicio" onClick={closeMenu}>Inicio</a></li>
            <li><a href="#proceso" onClick={closeMenu}>Proceso</a></li>
            <li><a href="#nosotros" onClick={closeMenu}>Nosotros</a></li>
            <li><a href="#servicios" onClick={closeMenu}>Servicios</a></li>
            <li><a href="#integraciones" onClick={closeMenu}>Integraciones</a></li>
            <li><a href="#faq" onClick={closeMenu}>FAQ</a></li>
          </ul>

          <div className="nav__right">
            <button
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <a href="#contacto" className="btn btn-primary" onClick={closeMenu}>
              Agenda tu diagnóstico
            </a>
            <button
              className="nav__mobile-toggle"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Menú"
            >
              {mobileOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
